// Markdown mínimo para las respuestas del agente: párrafos, viñetas, **negrita** y enlaces.
// Construye elementos de React (sin innerHTML), así que el texto del modelo no puede inyectar HTML.
const ENLACE = /\[([^\]]+)\]\(((?:https?:\/\/|\/|mailto:)[^)\s]+)\)|(https?:\/\/[^\s)]+)|(\*\*[^*]+\*\*)/g

function enLinea (texto, clave) {
  const partes = []
  let ultimo = 0
  for (const m of texto.matchAll(ENLACE)) {
    if (m.index > ultimo) partes.push(texto.slice(ultimo, m.index))
    if (m[4]) partes.push(<strong key={`${clave}-${m.index}`}>{m[4].slice(2, -2)}</strong>)
    else {
      const href = m[2] ?? m[3]
      partes.push(
        <a key={`${clave}-${m.index}`} href={href} target={href.startsWith('/') ? undefined : '_blank'} rel="noreferrer" className="text-brand-600 underline underline-offset-2 dark:text-brand-300">
          {m[1] ?? m[3]}
        </a>
      )
    }
    ultimo = m.index + m[0].length
  }
  if (ultimo < texto.length) partes.push(texto.slice(ultimo))
  return partes
}

export const TextoMarkdown = ({ texto }) => {
  const bloques = []
  let lista = null
  texto.split('\n').forEach((linea, i) => {
    const vineta = linea.match(/^\s*(?:[-*•]|\d+\.)\s+(.*)/)
    if (vineta) {
      if (!lista) { lista = []; bloques.push(lista) }
      lista.push(<li key={i}>{enLinea(vineta[1], i)}</li>)
    } else {
      lista = null
      const limpia = linea.replace(/^#+\s*/, '')
      if (limpia.trim()) bloques.push(<p key={i}>{enLinea(limpia, i)}</p>)
    }
  })
  return (
    <div className="space-y-2">
      {bloques.map((b, i) => (Array.isArray(b) ? <ul key={`l${i}`} className="list-disc space-y-1 pl-5">{b}</ul> : b))}
    </div>
  )
}
