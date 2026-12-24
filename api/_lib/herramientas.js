// Herramientas del agente: consultan el perfil público (src/data/perfil.js).
// Devuelven JSON compacto; el modelo redacta la respuesta a partir de él.
import { tool } from '@langchain/core/tools'
import { z } from 'zod'
import { persona, proyectos, habilidades, certificaciones, educacion, tr } from '../../src/data/perfil.js'

const sinTildes = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

const resumenProyecto = (p, lng) => ({
  titulo: tr(p.titulo, lng),
  tipo: p.tipo,
  anio: p.anio,
  cliente: p.cliente ? tr(p.cliente, lng) : undefined,
  descripcion: tr(p.descripcion, lng),
  tecnologias: p.tecnologias,
  repo: p.repo
})

export const crearHerramientas = (lng) => [
  tool(
    async ({ consulta, tecnologia, anio }) => {
      let lista = proyectos
      let nota
      if (anio) lista = lista.filter((p) => p.anio === anio)
      if (tecnologia) {
        const t = sinTildes(tecnologia)
        const conTecnologia = lista.filter((p) => p.tecnologias.some((x) => sinTildes(x).includes(t)))
        // Si el nombre no coincide exactamente, se busca como texto libre.
        if (conTecnologia.length) lista = conTecnologia
        else consulta = [consulta, tecnologia].filter(Boolean).join(' ')
      }
      if (consulta) {
        const palabras = sinTildes(consulta).split(/\W+/).filter((w) => w.length > 2)
        const puntaje = (p) => {
          const texto = sinTildes([tr(p.titulo, 'es'), tr(p.titulo, 'en'), tr(p.descripcion, 'es'), tr(p.descripcion, 'en'), tr(p.cliente ?? '', 'es'), tr(p.cliente ?? '', 'en'), p.tecnologias.join(' ')].join(' '))
          return palabras.filter((w) => texto.includes(w)).length
        }
        const conPuntaje = lista.map((p) => [p, puntaje(p)]).filter(([, s]) => s > 0).sort((a, b) => b[1] - a[1])
        if (conPuntaje.length) lista = conPuntaje.map(([p]) => p)
        else nota = 'Ningún proyecto coincide con la búsqueda; esta es la lista general.'
      }
      return JSON.stringify({ nota, total: lista.length, proyectos: lista.slice(0, 6).map((p) => resumenProyecto(p, lng)) })
    },
    {
      name: 'buscar_proyectos',
      description: 'Busca proyectos de Olmeiro por tema, tecnología o año. Úsala para cualquier pregunta sobre experiencia, proyectos, sectores o logros.',
      schema: z.object({
        consulta: z.string().optional().describe('Tema o palabras clave, por ejemplo "MCP", "seguros", "producción", "RAG"'),
        tecnologia: z.string().optional().describe('Una tecnología concreta, por ejemplo "LangGraph" o "Databricks"'),
        anio: z.number().int().optional().describe('Año del proyecto, entre 2023 y 2026')
      })
    }
  ),
  tool(
    async () => JSON.stringify(habilidades.map((h) => ({ grupo: tr(h.grupo, lng), items: h.items }))),
    {
      name: 'ver_habilidades',
      description: 'Lista las habilidades técnicas de Olmeiro agrupadas por categoría.',
      schema: z.object({})
    }
  ),
  tool(
    async () => JSON.stringify({
      certificaciones,
      educacion: educacion.map((e) => ({ titulo: tr(e.titulo, lng), institucion: e.institucion, anio: e.anio })),
      idiomas: tr(persona.idiomas, lng)
    }),
    {
      name: 'ver_formacion',
      description: 'Devuelve las certificaciones, la educación y los idiomas de Olmeiro.',
      schema: z.object({})
    }
  ),
  tool(
    async () => JSON.stringify({
      correo: persona.correo,
      linkedin: persona.linkedin,
      github: persona.github,
      ubicacion: persona.ubicacion,
      hoja_de_vida: lng === 'en' ? '/olmeiro_orozco_cv_en.pdf' : '/olmeiro_orozco_cv.pdf'
    }),
    {
      name: 'ver_contacto',
      description: 'Devuelve cómo contactar a Olmeiro y el enlace para descargar su hoja de vida.',
      schema: z.object({})
    }
  )
]
