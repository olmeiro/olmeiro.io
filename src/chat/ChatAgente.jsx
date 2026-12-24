import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FiSend, FiRotateCcw } from 'react-icons/fi'
import { TextoMarkdown } from './TextoMarkdown'

const MAX_PREGUNTAS = 15

// Lee la respuesta NDJSON de /api/chat línea por línea a medida que llega.
async function * leerEventos (respuesta) {
  const lector = respuesta.body.getReader()
  const decodificador = new TextDecoder()
  let pendiente = ''
  while (true) {
    const { value, done } = await lector.read()
    if (done) break
    pendiente += decodificador.decode(value, { stream: true })
    const lineas = pendiente.split('\n')
    pendiente = lineas.pop()
    for (const linea of lineas) if (linea.trim()) yield JSON.parse(linea)
  }
  if (pendiente.trim()) yield JSON.parse(pendiente)
}

export const ChatAgente = () => {
  const { t, i18n } = useTranslation()
  const [mensajes, setMensajes] = useState([])
  const [texto, setTexto] = useState('')
  const [ocupado, setOcupado] = useState(false)
  const listaRef = useRef(null)
  const preguntas = mensajes.filter((m) => m.rol === 'user').length
  const agotado = preguntas >= MAX_PREGUNTAS

  useEffect(() => {
    const lista = listaRef.current
    if (lista) lista.scrollTop = lista.scrollHeight
  }, [mensajes])

  const actualizarUltimo = (cambio) =>
    setMensajes((prev) => [...prev.slice(0, -1), { ...prev.at(-1), ...cambio(prev.at(-1)) }])

  const preguntar = async (pregunta) => {
    const limpia = pregunta.trim()
    if (!limpia || ocupado || agotado) return
    const historial = [...mensajes.filter((m) => !m.error), { rol: 'user', texto: limpia }]
    setMensajes([...historial, { rol: 'assistant', texto: '', herramientas: [], cargando: true }])
    setTexto('')
    setOcupado(true)
    try {
      const respuesta = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          idioma: i18n.language === 'en' ? 'en' : 'es',
          mensajes: historial.map(({ rol, texto, firma }) => ({ rol, texto, firma }))
        })
      })
      if (!respuesta.body) throw new Error('sin cuerpo')
      for await (const evento of leerEventos(respuesta)) {
        if (evento.tipo === 'texto') actualizarUltimo((m) => ({ texto: m.texto + evento.texto }))
        else if (evento.tipo === 'herramienta') actualizarUltimo((m) => ({ herramientas: [...m.herramientas, evento.nombre] }))
        else if (evento.tipo === 'fin') actualizarUltimo(() => ({ proveedor: evento.proveedor, firma: evento.firma, cargando: false }))
        else if (evento.tipo === 'error') actualizarUltimo(() => ({ texto: t(`chat.errores.${evento.codigo}`), error: true, cargando: false }))
      }
    } catch {
      actualizarUltimo(() => ({ texto: t('chat.errores.red'), error: true, cargando: false }))
    } finally {
      actualizarUltimo((m) => ({ cargando: false, texto: m.texto || t('chat.errores.proveedores'), error: m.error || !m.texto }))
      setOcupado(false)
    }
  }

  const alEnviar = (e) => {
    e.preventDefault()
    preguntar(texto)
  }

  return (
    <div className="panel flex h-[34rem] flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-white/10">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
          <span className="font-mono text-sm">olme-agent</span>
        </div>
        {mensajes.length > 0 && (
          <button type="button" onClick={() => setMensajes([])} disabled={ocupado} className="flex items-center gap-1 text-xs text-slate-500 hover:text-brand-600 disabled:opacity-40 dark:hover:text-brand-300">
            <FiRotateCcw aria-hidden="true" /> {t('chat.reiniciar')}
          </button>
        )}
      </div>

      <div ref={listaRef} className="flex-1 space-y-4 overflow-y-auto p-4" aria-live="polite">
        <Burbuja rol="assistant"><p>{t('chat.bienvenida')}</p></Burbuja>
        {mensajes.length === 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {t('chat.sugerencias', { returnObjects: true }).map((s) => (
              <button key={s} type="button" onClick={() => preguntar(s)} className="rounded-full border border-brand-300/60 px-3 py-1 text-left text-sm text-brand-700 transition hover:bg-brand-50 dark:border-brand-300/30 dark:text-brand-200 dark:hover:bg-white/5">
                {s}
              </button>
            ))}
          </div>
        )}
        {mensajes.map((m, i) => (
          <Burbuja key={i} rol={m.rol} error={m.error}>
            {m.rol === 'assistant' && m.herramientas?.length > 0 && (
              <p className="mb-2 flex flex-wrap gap-1">
                {[...new Set(m.herramientas)].map((h) => (
                  <span key={h} className="chip">⚙ {t('chat.consultando')} {t(`chat.herramientas.${h}`, { defaultValue: h })}</span>
                ))}
              </p>
            )}
            {m.texto
              ? (m.rol === 'assistant' ? <TextoMarkdown texto={m.texto} /> : <p>{m.texto}</p>)
              : m.cargando && <p className="text-slate-500">{t('chat.pensando')}<Puntos /></p>}
            {m.proveedor && !m.cargando && (
              <p className="mt-2 font-mono text-[11px] text-slate-400">{t('chat.respondidoPor')}: {m.proveedor}</p>
            )}
          </Burbuja>
        ))}
        {agotado && <p className="text-center text-sm text-slate-500">{t('chat.limiteSesion')}</p>}
      </div>

      <form onSubmit={alEnviar} className="border-t border-slate-200 p-3 dark:border-white/10">
        <div className="flex gap-2">
          <label htmlFor="pregunta" className="sr-only">{t('chat.placeholder')}</label>
          <input
            id="pregunta"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            maxLength={600}
            disabled={ocupado || agotado}
            placeholder={t('chat.placeholder')}
            autoComplete="off"
            className="flex-1 rounded-lg border-slate-300 bg-white text-sm focus:border-brand-500 focus:ring-brand-500 dark:border-white/10 dark:bg-ink-900 dark:text-slate-100"
          />
          <button type="submit" disabled={ocupado || agotado || !texto.trim()} className="boton-primario disabled:opacity-40" aria-label={t('chat.enviar')}>
            <FiSend aria-hidden="true" />
          </button>
        </div>
        <p className="mt-2 text-[11px] text-slate-400">{t('chat.aviso')}</p>
      </form>
    </div>
  )
}

const Burbuja = ({ rol, error, children }) => (
  <div className={`flex animate-aparecer ${rol === 'user' ? 'justify-end' : 'justify-start'}`}>
    <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
      rol === 'user'
        ? 'rounded-br-sm bg-brand-600 text-white dark:bg-brand-400 dark:text-ink-950'
        : error
          ? 'rounded-bl-sm border border-amber-300/50 bg-amber-50 text-amber-900 dark:bg-amber-400/10 dark:text-amber-200'
          : 'rounded-bl-sm bg-slate-100 dark:bg-white/[0.06]'
    }`}>
      {children}
    </div>
  </div>
)

const Puntos = () => (
  <span aria-hidden="true">
    <span className="animate-parpadeo">.</span>
    <span className="animate-parpadeo [animation-delay:.2s]">.</span>
    <span className="animate-parpadeo [animation-delay:.4s]">.</span>
  </span>
)
