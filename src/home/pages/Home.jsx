import { useTranslation } from 'react-i18next'
import { TiDeviceLaptop } from 'react-icons/ti'
import { MdOutlineMail, MdWorkOutline } from 'react-icons/md'
import { GrLocation } from 'react-icons/gr'
import {
  SiPython,
  SiOpenai,
  SiMicrosoftazure,
  SiFastapi,
  SiDocker,
  SiKubernetes,
  SiTerraform,
  SiDatabricks,
  SiAzuredevops,
  SiDotnet
} from 'react-icons/si'
import { TbAffiliate, TbPlugConnected } from 'react-icons/tb'
import { Link } from 'react-router-dom'

import profileImg from '../../../public/images/profile-photo.jpg'
import { Layout } from '../../layout/Layout'

const stack = [
  { name: 'Python', Icon: SiPython },
  { name: 'Azure OpenAI', Icon: SiOpenai },
  { name: 'LangGraph', Icon: TbAffiliate },
  { name: 'MCP', Icon: TbPlugConnected },
  { name: 'Azure', Icon: SiMicrosoftazure },
  { name: 'FastAPI', Icon: SiFastapi },
  { name: 'Databricks', Icon: SiDatabricks },
  { name: 'Docker', Icon: SiDocker },
  { name: 'Kubernetes', Icon: SiKubernetes },
  { name: 'Terraform', Icon: SiTerraform },
  { name: 'Azure DevOps', Icon: SiAzuredevops },
  { name: '.NET', Icon: SiDotnet }
]

const cv = {
  es: '/olmeiro_orozco_cv.pdf',
  en: '/olmeiro_orozco_cv_en.pdf'
}

export const Home = () => {
  const { t, i18n } = useTranslation()
  const lng = i18n.language === 'en' ? 'en' : 'es'
  const highlights = t('home.highlights', { returnObjects: true })
  return (
    <Layout>
      <section className="p-4 dark:bg-slate-800">
        <section className="w-full lg:w-2/3 lg:mx-auto flex flex-col justify-center items-center gap-6 md:flex-row md:p-6 border border-solid rounded-lg shadow-xl mb-6 dark:border-slate-600">
          <img
            src={profileImg}
            className="w-32 h-40 md:w-60 md:h-80 rounded-full bg-white object-cover"
            alt="Olmeiro Orozco"
          />
          <article className="flex-1">
            <h1 className="text-4xl md:text-5xl text-center mb-1 font-advent font-extrabold leading-snug dark:text-slate-100">
              Olmeiro Orozco Ortiz
            </h1>
            <p className="text-center text-lg font-dmsans font-semibold text-primary dark:text-slate-300 mb-4">
              {t('home.role')}
            </p>
            <div className="flex flex-col items-center gap-1 font-dmsans dark:text-slate-100">
              <p className="flex items-center gap-2"><MdWorkOutline /> {t('home.company')}</p>
              <p className="flex items-center gap-2"><GrLocation className="dark:bg-white rounded-full" /> Bogotá, Colombia</p>
              <a className="flex items-center gap-2 hover:underline" href="mailto:olmeiroorozco@gmail.com">
                <MdOutlineMail /> olmeiroorozco@gmail.com
              </a>
            </div>
            <h2 className="text-center text-2xl mt-6 mb-3 font-advent font-bold dark:text-slate-100">
              {t('home.stack')}
            </h2>
            <ul className="flex justify-center gap-2 flex-wrap">
              {stack.map(({ name, Icon }) => (
                <li key={name} className="flex items-center p-1 px-2 gap-1 border-solid border-2 border-b-gray-400 rounded-md dark:text-slate-100">
                  <Icon aria-hidden="true" />
                  <span className="font-dmsans text-sm">{name}</span>
                </li>
              ))}
            </ul>
          </article>
        </section>

        <section className="lg:w-2/3 lg:mx-auto">
          <h2 className="text-center text-2xl mb-4 font-advent font-bold dark:text-slate-100">
            {t('home.highlightsTitle')}
          </h2>
          <ul className="grid gap-4 md:grid-cols-3 mb-8">
            {highlights.map((h) => (
              <li key={h.value} className="p-4 rounded-lg bg-white dark:bg-slate-700 shadow text-center">
                <p className="text-4xl font-advent font-extrabold text-primary dark:text-slate-100">{h.value}</p>
                <p className="text-sm font-dmsans mt-1 dark:text-slate-200">{h.label}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="lg:w-1/2 lg:mx-auto">
          <article className="p-2">
            <p className="font-dmsans subpixel-antialiased leading-relaxed text-center md:text-left dark:text-slate-100">
              <TiDeviceLaptop className="inline mr-1" aria-hidden="true" />
              {t('home.paragraph1')}
            </p>
            <p className="mt-3 font-dmsans subpixel-antialiased leading-relaxed text-center md:text-left dark:text-slate-100">
              {t('home.paragraph2')}
            </p>
          </article>
          <div className="flex justify-center gap-4 mt-4">
            <a
              href={cv[lng]}
              target="_blank"
              rel="noreferrer"
              download
              className="px-6 text-center bg-slate-300 p-2 rounded-md font-advent font-bold hover:bg-black hover:text-white dark:hover:bg-slate-500"
            >
              {t('home.btnDownload')}
            </a>
            <Link
              to="/projects"
              className="px-6 text-center border-2 border-slate-300 p-2 rounded-md font-advent font-bold hover:bg-black hover:text-white dark:text-slate-100 dark:hover:bg-slate-500"
            >
              {t('home.btnProjects')}
            </Link>
          </div>
        </section>
      </section>
    </Layout>
  )
}
