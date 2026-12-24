import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FiMoon, FiSun, FiMenu, FiX } from 'react-icons/fi'
import olmeSVG from '../assets/olme.svg'

const secciones = ['chat', 'proyectos', 'trayectoria', 'stack', 'contacto']

export const NavBar = () => {
  const { t, i18n } = useTranslation()
  const [oscuro, setOscuro] = useState(() => document.documentElement.classList.contains('dark'))
  const [abierto, setAbierto] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', oscuro)
    localStorage.setItem('theme', oscuro ? 'dark' : 'light')
  }, [oscuro])

  const cambiarIdioma = () => {
    const lng = i18n.language === 'en' ? 'es' : 'en'
    i18n.changeLanguage(lng)
    localStorage.setItem('lng', lng)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-paper/80 backdrop-blur-md dark:border-white/10 dark:bg-ink-950/70">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#inicio" aria-label="@olme">
          <img src={olmeSVG} alt="@olme" className="h-8 w-auto dark:brightness-150" />
        </a>
        <ul className="hidden items-center gap-6 text-sm md:flex">
          {secciones.map((s) => (
            <li key={s}>
              <a href={`#${s}`} className="text-slate-600 transition hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-300">{t(`nav.${s}`)}</a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1">
          <button type="button" onClick={cambiarIdioma} className="rounded-md px-2 py-1.5 font-mono text-xs text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-white/10" aria-label={t('nav.idioma')}>
            {i18n.language === 'en' ? 'ES' : 'EN'}
          </button>
          <button type="button" onClick={() => setOscuro(!oscuro)} className="rounded-md p-2 text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-white/10" aria-label={t('nav.tema')}>
            {oscuro ? <FiSun /> : <FiMoon />}
          </button>
          <button type="button" onClick={() => setAbierto(!abierto)} className="rounded-md p-2 md:hidden" aria-label="Menú" aria-expanded={abierto}>
            {abierto ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>
      {abierto && (
        <ul className="border-t border-slate-200 px-4 py-2 md:hidden dark:border-white/10">
          {secciones.map((s) => (
            <li key={s}>
              <a href={`#${s}`} onClick={() => setAbierto(false)} className="block py-2 text-slate-700 dark:text-slate-200">{t(`nav.${s}`)}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
