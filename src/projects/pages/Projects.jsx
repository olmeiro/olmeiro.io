import { useTranslation } from 'react-i18next'

import { Layout } from '../../layout/Layout'
import { projects } from '../data'
import ProjectCard from '../components/ProjectCard'

const grupos = ['professional', 'personal']

export const Projects = () => {
  const { t } = useTranslation()
  return (
    <Layout>
      <div className="p-4 dark:bg-slate-800">
        <h2 className="text-4xl md:text-5xl text-center pt-4 font-advent font-extrabold leading-snug dark:text-slate-100">
          {t('projects.title')}
        </h2>
        <p className="text-center text-sm text-gray-500 dark:text-slate-300 mb-6">{t('projects.subtitle')}</p>
        {grupos.map((grupo) => (
          <section key={grupo} className="mb-10">
            <h3 className="text-2xl font-advent font-bold mb-4 dark:text-slate-100">
              {t(`projects.${grupo}`)}
            </h3>
            <div className="grid gap-6 place-items-stretch justify-items-center sm:grid-cols-2 lg:grid-cols-3">
              {projects.filter((p) => p.type === grupo).map((project) => (
                <ProjectCard key={project.title.es} project={project} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </Layout>
  )
}

export default Projects
