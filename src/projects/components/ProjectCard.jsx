import PropTypes from 'prop-types'
import { FaGithub } from 'react-icons/fa'
import { FiExternalLink } from 'react-icons/fi'
import { MdDateRange, MdBusinessCenter } from 'react-icons/md'
import { useTranslation } from 'react-i18next'

const local = (value, lng) => (value && typeof value === 'object' ? value[lng] || value.es : value)

export const ProjectCard = ({ project }) => {
  const { t, i18n } = useTranslation()
  const lng = i18n.language === 'en' ? 'en' : 'es'
  const isPersonal = project.type === 'personal'
  return (
    <div className="bg-white dark:bg-slate-700 rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300 flex flex-col w-full max-w-sm h-full">
      <div className={`h-2 w-full ${isPersonal ? 'bg-slate-400' : 'bg-primary'}`} />
      <div className="p-4 flex flex-col flex-1">
        <div className="flex justify-between items-center mb-2 text-xs">
          <span className={`px-2 py-0.5 rounded-full font-semibold text-white ${isPersonal ? 'bg-slate-500' : 'bg-primary'}`}>
            {t(isPersonal ? 'projects.personal' : 'projects.professional')}
          </span>
          <span className="flex items-center gap-1 text-gray-500 dark:text-slate-300">
            <MdDateRange /> {project.year}
          </span>
        </div>
        <h3 className="text-xl font-advent font-bold mb-1 dark:text-slate-100">{local(project.title, lng)}</h3>
        {project.client && (
          <p className="flex items-center gap-1 text-xs text-gray-500 dark:text-slate-300">
            <MdBusinessCenter /> {local(project.client, lng)}
          </p>
        )}
        <p className="text-sm mt-2 flex-1 leading-relaxed dark:text-slate-100">{local(project.description, lng)}</p>
        <ul className="flex flex-wrap gap-2 mt-4" aria-label={t('projects.technologies')}>
          {project.tecnologies.map((tech) => (
            <li key={tech} className="text-xs px-2 py-1 border rounded dark:text-slate-100">
              {tech}
            </li>
          ))}
        </ul>
      </div>
      {(project.repo || project.demo) && (
        <div className="flex justify-around p-4 border-t border-gray-200 dark:border-slate-600">
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noreferrer" className="flex items-center gap-1 font-advent font-semibold hover:text-primary dark:text-slate-100">
              <FaGithub /> Repo
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="flex items-center gap-1 font-advent font-semibold hover:text-primary dark:text-slate-100">
              <FiExternalLink /> Demo
            </a>
          )}
        </div>
      )}
    </div>
  )
}

const textoLocal = PropTypes.oneOfType([PropTypes.string, PropTypes.shape({ es: PropTypes.string, en: PropTypes.string })])

ProjectCard.propTypes = {
  project: PropTypes.shape({
    type: PropTypes.oneOf(['professional', 'personal']),
    year: PropTypes.string,
    title: textoLocal,
    client: textoLocal,
    description: textoLocal,
    tecnologies: PropTypes.arrayOf(PropTypes.string),
    repo: PropTypes.string,
    demo: PropTypes.string
  })
}

export default ProjectCard
