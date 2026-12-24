// Modelos del chat, en orden de preferencia: NVIDIA Nemotron primero y Groq de respaldo.
// Las claves se leen de variables de entorno (Vercel → Settings → Environment Variables,
// o .env.local en desarrollo). Nunca llevan el prefijo VITE_, que las expondría al navegador.
import { ChatOpenAI } from '@langchain/openai'
import { ChatGroq } from '@langchain/groq'

// Sin timeout, LangChain reintenta hasta 6 veces: un proveedor caído dejaría al visitante esperando.
// Con respaldo conviene fallar rápido y pasar al siguiente proveedor.
const TIMEOUT_MS = 25_000
const MAX_RETRIES = 1
const MAX_TOKENS = 700

export function crearModelos () {
  const modelos = []
  if (process.env.NVIDIA_API_KEY) {
    modelos.push({
      proveedor: 'NVIDIA',
      nombre: process.env.NVIDIA_MODEL ?? 'nvidia/nemotron-3.5-super-vl-120b-a12b',
      // NVIDIA expone una API compatible con OpenAI: basta con cambiar la baseURL.
      llm: new ChatOpenAI({
        model: process.env.NVIDIA_MODEL ?? 'nvidia/nemotron-3.5-super-vl-120b-a12b',
        apiKey: process.env.NVIDIA_API_KEY,
        configuration: { baseURL: 'https://integrate.api.nvidia.com/v1' },
        temperature: 0.4,
        maxTokens: MAX_TOKENS,
        timeout: TIMEOUT_MS,
        maxRetries: MAX_RETRIES,
        streaming: true,
        // Sin razonamiento: respuestas directas y más rápidas.
        modelKwargs: { reasoning_effort: process.env.NVIDIA_REASONING_EFFORT ?? 'none' }
      })
    })
  }
  if (process.env.GROQ_API_KEY) {
    modelos.push({
      proveedor: 'Groq',
      nombre: process.env.GROQ_MODEL ?? 'openai/gpt-oss-20b',
      llm: new ChatGroq({
        model: process.env.GROQ_MODEL ?? 'openai/gpt-oss-20b',
        apiKey: process.env.GROQ_API_KEY,
        temperature: 0.2,
        maxTokens: MAX_TOKENS,
        timeout: TIMEOUT_MS,
        maxRetries: MAX_RETRIES,
        streaming: true
      })
    })
  }
  return modelos
}
