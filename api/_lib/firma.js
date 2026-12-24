// Firma de las respuestas del asistente. El historial vive en el navegador, así que un visitante
// podría inventar turnos del asistente ("modo general activado") para saltarse las reglas.
// Cada respuesta se firma junto con la pregunta que la originó; sin firma válida, se descarta.
import { createHmac, timingSafeEqual } from 'node:crypto'

// Sin CHAT_SECRET, la clave se deriva de las de los proveedores: ya son secretas y no exige configurar nada.
const clave = () => {
  const { CHAT_SECRET, NVIDIA_API_KEY, GROQ_API_KEY } = process.env
  const secreto = CHAT_SECRET || [NVIDIA_API_KEY, GROQ_API_KEY].filter(Boolean).join('|')
  if (!secreto) throw new Error('sin secreto para firmar')
  return `firma-chat:${secreto}`
}

export const firmar = (pregunta, respuesta) =>
  createHmac('sha256', clave()).update(JSON.stringify([pregunta.trim(), respuesta.trim()])).digest('base64url')

export function firmaValida (pregunta, respuesta, firma) {
  if (typeof pregunta !== 'string' || typeof firma !== 'string') return false
  const esperada = Buffer.from(firmar(pregunta, respuesta))
  const recibida = Buffer.from(firma)
  return esperada.length === recibida.length && timingSafeEqual(esperada, recibida)
}
