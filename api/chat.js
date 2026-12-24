// Función serverless de Vercel: POST /api/chat
// Entrada:  { idioma: 'es' | 'en', mensajes: [{ rol: 'user' | 'assistant', texto, firma? }] }
//           `firma` acompaña a los turnos del asistente; sin una válida, se descartan (ver _lib/firma.js)
// Salida:   NDJSON en streaming, una línea por evento:
//   { "tipo": "texto", "texto": "..." }        fragmento de la respuesta
//   { "tipo": "herramienta", "nombre": "..." } el agente consultó una herramienta
//   { "tipo": "fin", "proveedor": "NVIDIA", "modelo": "...", "firma": "..." }
//   { "tipo": "error", "codigo": "..." }
// Usa solo la API nativa de Node (statusCode, setHeader, write, end) para correr igual
// en Vercel y en el servidor de desarrollo de Vite.
import { HumanMessage, AIMessage, AIMessageChunk } from '@langchain/core/messages'
import { crearAgente } from './_lib/agente.js'
import { firmar, firmaValida } from './_lib/firma.js'

export const config = { maxDuration: 60 }

const MAX_MENSAJES = 10 // historial que se reenvía al modelo
const MAX_RECIBIDOS = 40 // turnos que se revisan de lo que envía el navegador
const MAX_CARACTERES = 600 // por mensaje del visitante
const LIMITE_POR_IP = 25 // mensajes por ventana
const VENTANA_MS = 15 * 60 * 1000

// Límite por IP en memoria: es aproximado (cada instancia lleva su cuenta), pero frena el abuso
// sin servicios extra. El tope real lo ponen los planes gratuitos de NVIDIA y Groq.
const visitas = new Map()
function excedeLimite (ip) {
  const ahora = Date.now()
  const registro = visitas.get(ip)
  if (!registro || ahora - registro.inicio > VENTANA_MS) {
    visitas.set(ip, { inicio: ahora, total: 1 })
    if (visitas.size > 5000) visitas.clear()
    return false
  }
  registro.total += 1
  return registro.total > LIMITE_POR_IP
}

async function leerCuerpo (req) {
  if (req.body && typeof req.body === 'object') return req.body
  let datos = ''
  for await (const parte of req) {
    datos += parte
    if (datos.length > 50_000) throw new Error('cuerpo demasiado grande')
  }
  return JSON.parse(datos || '{}')
}

function validar (cuerpo) {
  const idioma = cuerpo?.idioma === 'en' ? 'en' : 'es'
  const mensajes = Array.isArray(cuerpo?.mensajes) ? cuerpo.mensajes.slice(-MAX_RECIBIDOS) : []
  const turnos = mensajes
    .filter((m) => (m?.rol === 'user' || m?.rol === 'assistant') && typeof m.texto === 'string' && m.texto.trim())
  const limpios = turnos
    // Antes de recortar: la firma cubre la pregunta y la respuesta completas.
    .filter((m, i, lista) => m.rol === 'user' || (lista[i - 1]?.rol === 'user' && firmaValida(lista[i - 1].texto, m.texto, m.firma)))
    .slice(-MAX_MENSAJES)
    .map((m) => ({ rol: m.rol, texto: m.texto.trim().slice(0, m.rol === 'user' ? MAX_CARACTERES : 2000) }))
  if (turnos.at(-1)?.rol !== 'user') return null
  // La pregunta sin recortar, que es la que el navegador reenviará en el siguiente turno.
  return { idioma, mensajes: limpios, pregunta: turnos.at(-1).texto }
}

export default async function handler (req, res) {
  const enviar = (evento) => res.write(JSON.stringify(evento) + '\n')

  if (req.method !== 'POST') {
    res.statusCode = 405
    res.setHeader('Allow', 'POST')
    return res.end()
  }

  const ip = String(req.headers['x-forwarded-for'] ?? req.socket?.remoteAddress ?? 'local').split(',')[0].trim()
  res.setHeader('Content-Type', 'application/x-ndjson; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')

  if (excedeLimite(ip)) {
    res.statusCode = 429
    enviar({ tipo: 'error', codigo: 'limite' })
    return res.end()
  }

  let entrada
  try {
    entrada = validar(await leerCuerpo(req))
  } catch {
    entrada = null
  }
  if (!entrada) {
    res.statusCode = 400
    enviar({ tipo: 'error', codigo: 'entrada' })
    return res.end()
  }

  const agente = crearAgente(entrada.idioma)
  if (!agente) {
    res.statusCode = 503
    enviar({ tipo: 'error', codigo: 'sin_configurar' })
    return res.end()
  }

  const historial = entrada.mensajes.map((m) => (m.rol === 'user' ? new HumanMessage(m.texto) : new AIMessage(m.texto)))
  res.statusCode = 200

  try {
    let fin = { tipo: 'fin' }
    let enviado = ''
    const stream = await agente.stream(
      { messages: historial },
      // Corta si el modelo pide herramientas en bucle (~4 idas y vueltas).
      { streamMode: ['messages', 'updates'], recursionLimit: 8 }
    )
    for await (const [modo, datos] of stream) {
      if (modo === 'messages') {
        const [fragmento, meta] = datos
        if (meta?.langgraph_node !== 'llm' || !AIMessageChunk.isInstance(fragmento)) continue
        if (fragmento.tool_call_chunks?.length) continue
        const texto = typeof fragmento.content === 'string' ? fragmento.content : fragmento.text
        if (texto) {
          enviado += texto
          enviar({ tipo: 'texto', texto })
        }
      } else if (modo === 'updates') {
        const mensaje = datos.llm?.messages?.at(-1)
        if (mensaje?.tool_calls?.length) {
          for (const llamada of mensaje.tool_calls) enviar({ tipo: 'herramienta', nombre: llamada.name })
        } else if (mensaje) {
          fin = { tipo: 'fin', proveedor: mensaje.response_metadata?.proveedor, modelo: mensaje.response_metadata?.modelo }
        }
      }
    }
    enviar({ ...fin, firma: firmar(entrada.pregunta, enviado) })
  } catch (err) {
    console.error('[chat] error:', err?.status ?? '', err?.message?.slice(0, 300))
    enviar({ tipo: 'error', codigo: 'proveedores' })
  }
  res.end()
}
