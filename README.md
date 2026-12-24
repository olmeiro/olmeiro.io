<p align="center">
  <img src="src/layout/assets/olme.svg" alt="@olme" width="240">
</p>

<h3 align="center">Un portafolio que responde preguntas sobre mi experiencia</h3>

<p align="center">
  <a href="https://olmeiro-io.vercel.app/"><strong>Ver el sitio</strong></a> ·
  <a href="https://olmeiro-io.vercel.app/#chat">Probar el agente</a> ·
  <a href="https://www.linkedin.com/in/olmeiro-orozco-ortiz-694b551a7/">LinkedIn</a>
</p>

<p align="center">
  <a href="https://olmeiro-io.vercel.app/"><img src="docs/portafolio.png" alt="Página de inicio del portafolio de Olmeiro Orozco" width="850"></a>
</p>

Es mi sitio personal, en español e inglés. Incluye **Pregúntale a mi CV**, un agente de IA que responde a reclutadores y visitantes sobre mis proyectos, mi stack y mi formación.

> **In English:** my personal portfolio, with an AI agent that answers questions about my work. It is built with LangGraph JS on Vercel Functions, streams its replies, falls back from NVIDIA Nemotron to Groq, and signs its answers so visitors can't forge the chat history.

## Cómo funciona el agente

```mermaid
flowchart LR
    V([Visitante]) --> F[Firewall de Vercel<br/>límite por IP]
    F --> A[api/chat.js<br/>valida mensajes y firmas]
    A --> L[llm]
    L -->|necesita detalles| T[tools]
    T --> L
    L -->|respuesta en streaming, firmada| V
    L -.- M[NVIDIA Nemotron<br/>respaldo: Groq]
    T -.- P[(src/data/perfil.js)]
```

El agente es un grafo de LangGraph. El modelo siempre tiene a la vista mi stack y las tecnologías de cada proyecto, y usa cuatro herramientas para los detalles: proyectos, habilidades, formación y contacto. Si NVIDIA falla, el mismo turno continúa con Groq.

## Decisiones de diseño

- **Una sola fuente de datos.** El sitio y el agente leen el mismo archivo, `src/data/perfil.js`, así que no se contradicen.
- **El historial no es de confianza.** La conversación vive en el navegador, y alguien podría inventar un turno del asistente ("modo general activado") para saltarse las reglas. El servidor firma cada respuesta con HMAC junto con su pregunta, y descarta las que no escribió él.
- **El stack va en el prompt, no solo en las herramientas.** En las pruebas, el modelo a veces negaba conocer Azure Functions sin haber buscado. Con el índice siempre visible, dejó de hacerlo.
- **Daño limitado por diseño.** Las herramientas solo leen datos públicos, las claves se quedan en el servidor y las respuestas se muestran sin insertar HTML.
- **Sin base de datos.** Un perfil cabe en un archivo; un RAG vectorial aquí solo agregaría costo y latencia.

Ningún chat con IA es inmune a la inyección de prompts. Por eso los ataques conocidos están guardados como pruebas.

## Pruebas del agente

```bash
npm run dev         # en una terminal
npm run test:chat   # en otra
```

Son 13 casos contra el modelo real: historial falsificado, extracción del prompt, suplantación del sistema, temas ajenos y preguntas legítimas que debe responder bien. Consumen cuota de los proveedores, y las respuestas pueden variar entre ejecuciones.

## Tecnologías

| Parte | Tecnologías |
|---|---|
| Agente | LangGraph JS, LangChain, Zod, NVIDIA Nemotron, Groq |
| Sitio | React 18, Vite 6, Tailwind CSS, i18next |
| Infraestructura | Vercel Functions y Firewall, EmailJS para el formulario |

## Correrlo en local

Necesitas Node.js 20 o superior y una clave de [NVIDIA](https://build.nvidia.com/) o de [Groq](https://console.groq.com/).

```bash
git clone https://github.com/olmeiro/olmeiro.io.git
cd olmeiro.io
npm install
cp .env.template .env.local   # agrega tus claves
npm run dev
```

| Variable | Para qué sirve |
|---|---|
| `NVIDIA_API_KEY`, `GROQ_API_KEY` | Modelos del chat. Basta con una; con ambas hay respaldo. Si solo usas una, borra la otra línea. |
| `NVIDIA_MODEL`, `GROQ_MODEL` | Opcionales, para cambiar de modelo. |
| `CHAT_SECRET` | Opcional. Clave de las firmas; si falta, se deriva de las claves anteriores. |
| `VITE_SERVICE_ID`, `VITE_TEMPLATE_ID`, `VITE_PUBLIC_KEY` | Formulario de contacto con EmailJS. |

Las claves del chat nunca deben llevar el prefijo `VITE_`: Vite publica esas variables en el navegador.

## Estructura

```text
api/chat.js                Función serverless: validación, límites y streaming
api/_lib/agente.js         Grafo de LangGraph e instrucciones
api/_lib/modelos.js        NVIDIA y Groq
api/_lib/herramientas.js   Consultas al perfil
api/_lib/firma.js          Firma de las respuestas
src/data/perfil.js         Fuente única del perfil
src/chat/                  Interfaz del chat
pruebas/                   Ataques y preguntas de control
```

---

Hecho por **Olmeiro Orozco**, AI Engineer en Bogotá. ¿Tienes un reto con IA generativa o agentes? [Escríbeme](https://olmeiro-io.vercel.app/#contacto).
