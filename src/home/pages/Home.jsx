import { useTranslation } from 'react-i18next'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FiDownload, FiMessageSquare, FiExternalLink } from 'react-icons/fi'
import { MdOutlineMail } from 'react-icons/md'

import profileImg from '../../../public/images/profile-photo.jpg'
import { Layout } from '../../layout/Layout'
import { ChatAgente } from '../../chat/ChatAgente'
import { ContactForm } from '../../contact/ContactForm'
import { persona, resultados, proyectos, habilidades, certificaciones, educacion, tr } from '../../data/perfil'

const cv = { es: '/olmeiro_orozco_cv.pdf', en: '/olmeiro_orozco_cv_en.pdf' }
const REPO = 'https://github.com/olmeiro/olmeiro.io/tree/main/api'

const Seccion = ({ id, etiqueta, titulo, subtitulo, children, className = '' }) => (
  <section id={id} className={`mx-auto max-w-6xl px-4 py-16 md:py-20 ${className}`}>
    {etiqueta && <p className="etiqueta mb-2">{etiqueta}</p>}
    {titulo && <h2 className="titulo-seccion">{titulo}</h2>}
    {subtitulo && <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-400">{subtitulo}</p>}
    <div className={titulo ? 'mt-10' : ''}>{children}</div>
  </section>
)

const TarjetaProyecto = ({ p, lng }) => (
  <article className="panel group flex h-full flex-col p-5 transition hover:-translate-y-0.5 hover:border-brand-400/60">
    <div className="mb-3 flex items-center justify-between font-mono text-xs text-slate-500">
      <span>{p.cliente ? tr(p.cliente, lng) : 'Open source'}</span>
      <span>{p.anio}</span>
    </div>
    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{tr(p.titulo, lng)}</h3>
    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{tr(p.descripcion, lng)}</p>
    <ul className="mt-4 flex flex-wrap gap-1.5">
      {p.tecnologias.slice(0, 6).map((tec) => <li key={tec} className="chip">{tec}</li>)}
    </ul>
    {p.repo && (
      <a href={p.repo} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:underline dark:text-brand-300">
        <FaGithub aria-hidden="true" /> {p.repo.replace('https://github.com/', '')}
      </a>
    )}
  </article>
)

// Diagrama del agente: START → llm ⇄ tools → END, con NVIDIA → Groq de respaldo.
const DiagramaAgente = () => (
  <svg viewBox="0 0 320 150" className="w-full" role="img" aria-label="START → llm ⇄ tools → END; NVIDIA Nemotron con respaldo Groq">
    <defs>
      <marker id="flecha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0 0L10 5L0 10z" className="fill-slate-400" />
      </marker>
    </defs>
    <g className="font-mono" fontSize="11">
      <rect x="4" y="52" width="54" height="26" rx="13" className="fill-transparent stroke-slate-400" />
      <text x="31" y="69" textAnchor="middle" className="fill-slate-500">START</text>
      <rect x="92" y="46" width="70" height="38" rx="8" className="fill-brand-600/20 stroke-brand-400" />
      <text x="127" y="69" textAnchor="middle" className="fill-brand-600 dark:fill-brand-200" fontWeight="600">llm</text>
      <rect x="200" y="46" width="70" height="38" rx="8" className="fill-emerald-500/10 stroke-emerald-500" />
      <text x="235" y="69" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-300" fontWeight="600">tools</text>
      <line x1="58" y1="65" x2="90" y2="65" className="stroke-slate-400" markerEnd="url(#flecha)" />
      <path d="M162 58 L198 58" className="stroke-slate-400" fill="none" markerEnd="url(#flecha)" />
      <path d="M198 72 L164 72" className="stroke-slate-400" fill="none" markerEnd="url(#flecha)" />
      <line x1="127" y1="84" x2="127" y2="112" className="stroke-slate-400" markerEnd="url(#flecha)" />
      <rect x="100" y="114" width="54" height="26" rx="13" className="fill-transparent stroke-slate-400" />
      <text x="127" y="131" textAnchor="middle" className="fill-slate-500">END</text>
      <text x="127" y="20" textAnchor="middle" className="fill-slate-500" fontSize="10">NVIDIA Nemotron → Groq</text>
      <line x1="127" y1="26" x2="127" y2="44" className="stroke-slate-400" strokeDasharray="3 3" />
      <text x="235" y="104" textAnchor="middle" className="fill-slate-500" fontSize="9">proyectos · stack</text>
      <text x="235" y="116" textAnchor="middle" className="fill-slate-500" fontSize="9">formación · contacto</text>
    </g>
  </svg>
)

export const Home = () => {
  const { t, i18n } = useTranslation()
  const lng = i18n.language === 'en' ? 'en' : 'es'
  const profesionales = proyectos.filter((p) => p.tipo === 'profesional' && p.destacado)
  const personales = proyectos.filter((p) => p.tipo === 'personal' && p.destacado)
  const porAnio = [2026, 2025, 2024, 2023].map((anio) => [anio, proyectos.filter((p) => p.tipo === 'profesional' && p.anio === anio)])

  return (
    <Layout>
      {/* Inicio */}
      <section id="inicio" className="fondo-grid relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-[1fr_auto] md:py-28">
          <div className="animate-aparecer">
            <p className="etiqueta mb-4">{t('hero.etiqueta')}</p>
            <h1 className="font-display text-5xl font-bold tracking-tight text-slate-900 md:text-7xl dark:text-white">
              Olmeiro Orozco
            </h1>
            <p className="mt-3 font-display text-2xl text-brand-600 md:text-3xl dark:text-brand-300">{t('hero.rol')}</p>
            <p className="mt-6 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-400">{t('hero.texto')}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#chat" className="boton-primario"><FiMessageSquare aria-hidden="true" /> {t('hero.preguntar')}</a>
              <a href={cv[lng]} download className="boton-secundario"><FiDownload aria-hidden="true" /> {t('hero.descargar')}</a>
              <div className="ml-1 flex gap-3 text-xl text-slate-500">
                <a href={persona.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-brand-500"><FaLinkedin /></a>
                <a href={persona.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-brand-500"><FaGithub /></a>
                <a href={`mailto:${persona.correo}`} aria-label="Email" className="hover:text-brand-500"><MdOutlineMail /></a>
              </div>
            </div>
          </div>
          <div className="relative mx-auto hidden md:block">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-brand-600 via-brand-300 to-emerald-400 opacity-70 blur" aria-hidden="true" />
            <img src={profileImg} alt={persona.nombre} className="relative h-64 w-64 rounded-full border-4 border-paper bg-white object-cover dark:border-ink-950" />
          </div>
        </div>
      </section>

      {/* Resultados */}
      <section aria-label={t('resultados.etiqueta')} className="mx-auto -mt-6 max-w-6xl px-4">
        <ul className="grid gap-4 md:grid-cols-3">
          {resultados.map((r) => (
            <li key={tr(r.valor, 'es')} className="panel p-5">
              <p className="font-display text-4xl font-bold text-brand-600 dark:text-brand-300">{tr(r.valor, lng)}</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{tr(r.texto, lng)}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Chat */}
      <Seccion id="chat" etiqueta={t('chat.etiqueta')} titulo={t('chat.titulo')} subtitulo={t('chat.subtitulo')}>
        <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
          <ChatAgente />
          <aside className="panel flex flex-col gap-4 p-5">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{t('comoFunciona.titulo')}</h3>
            <DiagramaAgente />
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{t('comoFunciona.texto')}</p>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{t('comoFunciona.modelos')}</p>
            <ul className="flex flex-wrap gap-1.5">
              {['LangGraph JS', 'NVIDIA Nemotron', 'Groq', 'Vercel Functions', 'Streaming'].map((x) => <li key={x} className="chip">{x}</li>)}
            </ul>
            <a href={REPO} target="_blank" rel="noreferrer" className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:underline dark:text-brand-300">
              <FiExternalLink aria-hidden="true" /> {t('comoFunciona.codigo')}
            </a>
          </aside>
        </div>
      </Seccion>

      {/* Proyectos */}
      <Seccion id="proyectos" etiqueta={t('proyectos.etiqueta')} titulo={t('proyectos.titulo')} subtitulo={t('proyectos.subtitulo')}>
        <h3 className="mb-4 font-mono text-sm text-slate-500">{t('proyectos.profesionales')}</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {profesionales.map((p) => <TarjetaProyecto key={p.id} p={p} lng={lng} />)}
        </div>
        <h3 className="mb-4 mt-12 font-mono text-sm text-slate-500">{t('proyectos.personales')}</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {personales.map((p) => <TarjetaProyecto key={p.id} p={p} lng={lng} />)}
        </div>
      </Seccion>

      {/* Trayectoria */}
      <Seccion id="trayectoria" etiqueta={t('trayectoria.etiqueta')} titulo={t('trayectoria.titulo')} subtitulo={t('trayectoria.periodo')}>
        <div className="grid gap-10 lg:grid-cols-[1fr_22rem]">
          <ol className="relative space-y-8 border-l border-slate-300 pl-6 dark:border-white/20">
            {porAnio.map(([anio, lista]) => (
              <li key={anio}>
                <span className="absolute -left-[5px] mt-1.5 h-2.5 w-2.5 rounded-full bg-brand-500" aria-hidden="true" />
                <p className="font-mono text-sm font-medium text-brand-600 dark:text-brand-300">{anio}</p>
                <ul className="mt-2 space-y-1.5">
                  {lista.map((p) => (
                    <li key={p.id} className="text-sm">
                      <span className="font-medium text-slate-900 dark:text-slate-100">{tr(p.titulo, lng)}</span>
                      <span className="text-slate-500"> · {tr(p.cliente, lng)}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <div className="panel h-fit p-5">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{t('trayectoria.formacion')}</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {educacion.map((e) => (
                <li key={e.institucion}>
                  <p className="font-medium text-slate-900 dark:text-slate-100">{tr(e.titulo, lng)}</p>
                  <p className="text-slate-500">{e.institucion} · {e.anio}</p>
                </li>
              ))}
            </ul>
            <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-sm dark:border-white/10">
              {certificaciones.map((c) => <li key={c} className="text-slate-700 dark:text-slate-300">✓ {c.replace('Microsoft Certified: ', '')}</li>)}
            </ul>
          </div>
        </div>
      </Seccion>

      {/* Stack */}
      <Seccion id="stack" etiqueta={t('stack.etiqueta')} titulo={t('stack.titulo')}>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {habilidades.map((h) => (
            <div key={tr(h.grupo, 'es')} className="panel p-5">
              <h3 className="font-display font-bold text-slate-900 dark:text-white">{tr(h.grupo, lng)}</h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {h.items.map((x) => <li key={x} className="chip">{x}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Seccion>

      {/* Contacto */}
      <Seccion id="contacto" etiqueta={t('contacto.etiqueta')} titulo={t('contacto.titulo')} subtitulo={t('contacto.texto')}>
        <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
          <ContactForm />
          <div className="panel flex flex-col gap-3 p-5 text-sm">
            <a href={`mailto:${persona.correo}`} className="flex items-center gap-2 hover:text-brand-500"><MdOutlineMail /> {persona.correo}</a>
            <a href={persona.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-brand-500"><FaLinkedin /> LinkedIn</a>
            <a href={persona.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-brand-500"><FaGithub /> github.com/olmeiro</a>
            <a href={cv[lng]} download className="boton-secundario mt-2 justify-center"><FiDownload aria-hidden="true" /> {t('hero.descargar')}</a>
          </div>
        </div>
      </Seccion>
    </Layout>
  )
}
