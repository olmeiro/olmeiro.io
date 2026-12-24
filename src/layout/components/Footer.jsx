import { useTranslation } from 'react-i18next'
import { FaLinkedin, FaGithub } from 'react-icons/fa'
import { MdOutlineMail } from 'react-icons/md'
import { persona } from '../../data/perfil'

export const Footer = () => {
  const { t } = useTranslation()
  return (
    <footer className="border-t border-slate-200 dark:border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-slate-500 md:flex-row">
        <p>© {new Date().getFullYear()} {persona.nombre} · {t('footer.hecho')}</p>
        <div className="flex gap-4 text-lg">
          <a href={persona.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-brand-500"><FaLinkedin /></a>
          <a href={persona.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-brand-500"><FaGithub /></a>
          <a href={`mailto:${persona.correo}`} aria-label="Email" className="hover:text-brand-500"><MdOutlineMail /></a>
        </div>
      </div>
    </footer>
  )
}
