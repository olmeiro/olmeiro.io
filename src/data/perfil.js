// Fuente única del perfil: la usan el sitio (React) y el agente del chat (api/chat.js).
// Es contenido público: los clientes se describen por su sector, nunca por su nombre.
// Cada texto visible tiene versión en español (es) e inglés (en).

export const persona = {
  nombre: 'Olmeiro Orozco Ortiz',
  rol: { es: 'AI Engineer', en: 'AI Engineer' },
  empresa: 'Dataknow',
  desde: 2023,
  ubicacion: 'Bogotá, Colombia',
  correo: 'olmeiroorozco@gmail.com',
  linkedin: 'https://www.linkedin.com/in/olmeiro-orozco-ortiz-694b551a7/',
  github: 'https://github.com/olmeiro',
  idiomas: { es: 'Español nativo, inglés B1 (conversacional)', en: 'Native Spanish, English B1 (conversational)' },
  resumen: {
    es: 'AI Engineer en Dataknow desde 2023. Diseña, despliega y opera soluciones de IA generativa en producción para seguros, servicios públicos, salud, banca y cajas de compensación. Construye sistemas multiagente con LangGraph, servidores MCP y arquitecturas RAG sobre Azure, con CI/CD, Terraform, pruebas automatizadas y observabilidad con OpenTelemetry. Economista y tecnólogo en Desarrollo de Software, con base en ingeniería de datos.',
    en: 'AI Engineer at Dataknow since 2023. Designs, deploys and runs generative AI solutions in production for insurance, utilities, healthcare, banking and social services. Builds multi-agent systems with LangGraph, MCP servers and RAG architectures on Azure, with CI/CD, Terraform, automated testing and OpenTelemetry observability. Economist and Software Development technologist, with a data engineering background.'
  }
}

export const resultados = [
  { valor: { es: '1,2 M', en: '1.2 M' }, texto: { es: 'solicitudes al mes atiende en WhatsApp un asistente multiagente en el que trabajo', en: 'monthly requests handled on WhatsApp by a multi-agent assistant I work on' } },
  { valor: { es: '3', en: '3' }, texto: { es: 'servidores MCP que dan a agentes de IA acceso al conocimiento de una aseguradora', en: "MCP servers giving AI agents access to an insurer's knowledge" } },
  { valor: { es: '14', en: '14' }, texto: { es: 'proyectos de IA y datos desde 2023, en Colombia, Perú y Ecuador', en: 'AI and data projects since 2023, in Colombia, Peru and Ecuador' } }
]

// destacado: true → aparece como tarjeta en el sitio. Todos los usa el agente.
export const proyectos = [
  {
    id: 'asistente-whatsapp', tipo: 'profesional', anio: 2026, destacado: true,
    titulo: { es: 'Asistente virtual multiagente en WhatsApp', en: 'Multi-agent virtual assistant on WhatsApp' },
    cliente: { es: 'Empresa de servicios públicos', en: 'Utility company' },
    descripcion: {
      es: 'Modernización del asistente al público (agua, energía, gas) hacia un orquestador con siete agentes especializados en LangGraph, para web y WhatsApp. En producción, atiende entre 400.000 y 1,2 millones de solicitudes al mes según los picos. Incluye RAG documental, encuestas de satisfacción, transferencia a asesores, campañas de WhatsApp, gestión de facturas, análisis de incidentes con telemetría y la transferencia de conocimiento al equipo receptor.',
      en: 'Modernization of the customer assistant (water, power, gas) into an orchestrator with seven specialized LangGraph agents, for web and WhatsApp. In production, it handles 400,000 to 1.2 million requests a month depending on peaks. Includes document RAG, satisfaction surveys, hand-off to human agents, WhatsApp campaigns, billing, incident analysis with telemetry and knowledge transfer to the receiving team.'
    },
    tecnologias: ['LangGraph', 'LangChain', 'FastAPI', 'Azure OpenAI', 'AI Search', 'Azure Functions', 'Cosmos DB', 'AKS', 'SonarQube', 'OpenTelemetry', 'KQL']
  },
  {
    id: 'mcp-conocimiento', tipo: 'profesional', anio: 2026, destacado: true,
    titulo: { es: 'Plataforma de conocimiento empresarial con MCP', en: 'Enterprise knowledge platform with MCP' },
    cliente: { es: 'Aseguradora', en: 'Insurance company' },
    descripcion: {
      es: 'Tres servidores MCP que permiten a agentes de IA consultar el conocimiento de distintos dominios del negocio, con búsqueda en Azure AI Search y exposición mediante un API gateway. Despliegues automatizados por ambiente y migración al SDK MCP 2.x para corregir vulnerabilidades en dependencias.',
      en: 'Three MCP servers that let AI agents query knowledge from different business domains, with Azure AI Search retrieval and exposure through an API gateway. Automated per-environment deployments and migration to MCP SDK 2.x to fix dependency vulnerabilities.'
    },
    tecnologias: ['MCP', 'Python', 'Starlette', 'Pydantic', 'AI Search', 'Azure OpenAI', 'Container Apps', 'Managed Identity', 'Apigee', 'Docker', 'Azure DevOps', 'Pytest']
  },
  {
    id: 'multiagente-seguros', tipo: 'profesional', anio: 2026, destacado: true,
    titulo: { es: 'Plataforma multiagente para seguros', en: 'Multi-agent platform for insurance' },
    cliente: { es: 'Aseguradora', en: 'Insurance company' },
    descripcion: {
      es: 'Pruebas funcionales, de seguridad y de acceso del gateway MCP con scripts y colecciones automatizadas; diagnóstico de latencia y tiempos de espera entre el API gateway, el orquestador y los agentes; análisis de causa raíz en la infraestructura como código y los despliegues.',
      en: 'Functional, security and access testing of the MCP gateway with automated scripts and collections; latency and timeout diagnosis across the API gateway, orchestrator and agents; root cause analysis of the infrastructure as code and deployments.'
    },
    tecnologias: ['LangGraph', 'LangChain', 'A2A', 'MCP', 'FastAPI', 'Container Apps', 'Cosmos DB', 'Apigee', 'Terraform', 'OpenTelemetry']
  },
  {
    id: 'extraccion-documentos', tipo: 'profesional', anio: 2026, destacado: true,
    titulo: { es: 'Librería de extracción inteligente de documentos', en: 'Intelligent document extraction library' },
    cliente: { es: 'Empresa de servicios', en: 'Services company' },
    descripcion: {
      es: 'Librería reutilizable para extraer información de contratos y otros documentos con IA, con módulos de trazabilidad, LLM, embeddings y extracción documental. Desarrollo guiado por especificaciones, con pruebas automatizadas y de integración.',
      en: 'Reusable library to extract information from contracts and other documents with AI, with tracing, LLM, embeddings and document extraction modules. Spec-driven development with automated and integration tests.'
    },
    tecnologias: ['Databricks', 'Spark', 'Unity Catalog', 'Content Understanding', 'Document Intelligence', 'Azure OpenAI', 'Key Vault', 'Pytest']
  },
  {
    id: 'chatbot-legal', tipo: 'profesional', anio: 2026, destacado: true,
    titulo: { es: 'Chatbot legal con RAG', en: 'Legal chatbot with RAG' },
    cliente: { es: 'Empresa de servicios públicos', en: 'Utility company' },
    descripcion: {
      es: 'Asistente para el equipo legal sobre normativa interna. Índices en Azure AI Search con documentos jerarquizados que se actualizan automáticamente con triggers de Azure Functions según su vigencia o derogación (ETL vectorial). En producción en el chat interno.',
      en: 'Assistant for the legal team on internal regulations. Azure AI Search indexes with hierarchical documents updated automatically by Azure Functions triggers when they come into force or are repealed (vector ETL). In production in the internal chat.'
    },
    tecnologias: ['AI Search', 'Azure Functions', 'Azure OpenAI', 'Python']
  },
  {
    id: 'template-mcp', tipo: 'profesional', anio: 2026, destacado: false,
    titulo: { es: 'Plantilla de servidor MCP', en: 'MCP server template' },
    cliente: { es: 'Caja de compensación', en: 'Social services fund' },
    descripcion: {
      es: 'Plantilla de servidor MCP con FastMCP para estandarizar las herramientas del equipo de desarrollo, integrada con las librerías internas de IA generativa y con lineamientos en Azure DevOps para crear nuevas herramientas.',
      en: "MCP server template with FastMCP to standardize the development team's tools, integrated with internal generative AI libraries and Azure DevOps guidelines for new tools."
    },
    tecnologias: ['MCP', 'FastMCP', 'Python', 'Azure DevOps']
  },
  {
    id: 'orquestador-financiero', tipo: 'profesional', anio: 2025, destacado: true,
    titulo: { es: 'Orquestador de IA generativa', en: 'Generative AI orchestrator' },
    cliente: { es: 'Entidad financiera', en: 'Financial institution' },
    descripcion: {
      es: 'Kernel de IA generativa que atiende usuarios en Microsoft Teams y en el contact center, identifica qué necesita el usuario y activa herramientas para consultar documentos legales y servicios financieros (seguros, préstamos y tarjetas). Responsable de las APIs en Azure API Management. Luego, un módulo para apoyar al equipo legal en la respuesta de tutelas, demandas y PQRS.',
      en: 'Generative AI kernel serving users on Microsoft Teams and the contact center, identifying what the user needs and triggering tools to query legal documents and financial services (insurance, loans and cards). In charge of the APIs on Azure API Management. Later, a module to help the legal team answer legal claims and complaints.'
    },
    tecnologias: ['GPT-4o', 'API Management', 'AI Search', 'Python']
  },
  {
    id: 'voicebot', tipo: 'profesional', anio: 2025, destacado: false,
    titulo: { es: 'VoiceBot (PoC con Microsoft)', en: 'VoiceBot (PoC with Microsoft)' },
    cliente: { es: 'Entidad financiera', en: 'Financial institution' },
    descripcion: {
      es: 'Extracción de extractos bancarios en PDF con modelos personalizados de Document Intelligence como insumo para IA generativa, integrada con el IVR y las APIs internas.',
      en: 'Bank statement extraction from PDF with custom Document Intelligence models as input for generative AI, integrated with the IVR and internal APIs.'
    },
    tecnologias: ['Document Intelligence', 'Azure OpenAI', 'C#', '.NET']
  },
  {
    id: 'recomendador', tipo: 'profesional', anio: 2025, destacado: false,
    titulo: { es: 'Modelo de recomendaciones', en: 'Recommendation model' },
    cliente: { es: 'Comercio electrónico (Perú)', en: 'E-commerce (Peru)' },
    descripcion: {
      es: 'Recomendador de productos para la tienda en línea con datos estructurados y no estructurados, IA generativa, procesamiento semántico y APIs personalizadas.',
      en: 'Product recommender for the online store using structured and unstructured data, generative AI, semantic processing and custom APIs.'
    },
    tecnologias: ['Azure OpenAI', 'Embeddings', 'Python']
  },
  {
    id: 'chatbot-salud-ecuador', tipo: 'profesional', anio: 2025, destacado: false,
    titulo: { es: 'Chatbot conversacional (PoC con Microsoft)', en: 'Conversational chatbot (PoC with Microsoft)' },
    cliente: { es: 'Aseguradora de salud (Ecuador)', en: 'Health insurer (Ecuador)' },
    descripcion: {
      es: 'Arquitectura y despliegue de un chatbot integrado a los canales digitales, con ambientes de desarrollo, pruebas y producción.',
      en: 'Architecture and deployment of a chatbot integrated with the digital channels, with development, testing and production environments.'
    },
    tecnologias: ['Semantic Kernel', 'AI Search', 'Document Intelligence', 'Cosmos DB']
  },
  {
    id: 'historias-clinicas', tipo: 'profesional', anio: 2024, destacado: true,
    titulo: { es: 'Chatbot de historias clínicas', en: 'Clinical records chatbot' },
    cliente: { es: 'Empresa de salud', en: 'Healthcare company' },
    descripcion: {
      es: 'Consultas en lenguaje natural sobre historias clínicas para generar resúmenes para médicos, integrado con bases de datos SQL on-premises. API en FastAPI dockerizada en Azure Web Apps, con front en Vue.js.',
      en: 'Natural language queries over clinical records to generate summaries for doctors, integrated with on-premises SQL databases. Dockerized FastAPI API on Azure Web Apps, with a Vue.js front end.'
    },
    tecnologias: ['FastAPI', 'Docker', 'Web Apps', 'Vue.js', 'SQL Server']
  },
  {
    id: 'copiloto-suscripcion', tipo: 'profesional', anio: 2024, destacado: false,
    titulo: { es: 'Copiloto de suscripción de seguros', en: 'Insurance underwriting copilot' },
    cliente: { es: 'Aseguradora', en: 'Insurance company' },
    descripcion: {
      es: 'Migración de un bot de Bot Framework Composer (.NET) a un chat con IA generativa en LangGraph, desplegado en Teams para asesores internos. Paso a producción con Azure DevOps Pipelines y Terraform.',
      en: 'Migration of a Bot Framework Composer (.NET) bot to a generative AI chat in LangGraph, deployed on Teams for internal advisors. Released to production with Azure DevOps Pipelines and Terraform.'
    },
    tecnologias: ['LangGraph', 'Python', 'Teams', 'Azure DevOps', 'Terraform']
  },
  {
    id: 'oferta-ideal', tipo: 'profesional', anio: 2023, destacado: false,
    titulo: { es: 'Ofertas de seguros personalizadas con RAG', en: 'Personalized insurance offers with RAG' },
    cliente: { es: 'Aseguradora', en: 'Insurance company' },
    descripcion: {
      es: 'Arquitectura RAG con Azure OpenAI para ofertas de seguros personalizadas según la clasificación de cada persona; Document Intelligence, Azure Functions con blob triggers, Managed Identities y Azure AI Search.',
      en: 'RAG architecture with Azure OpenAI for insurance offers personalized by customer segment; Document Intelligence, Azure Functions with blob triggers, Managed Identities and Azure AI Search.'
    },
    tecnologias: ['Azure OpenAI', 'Document Intelligence', 'Azure Functions', 'AI Search']
  },
  {
    id: 'procesos-credito', tipo: 'profesional', anio: 2023, destacado: true,
    titulo: { es: 'Optimización de procesos de crédito', en: 'Credit process optimization' },
    cliente: { es: 'Caja de compensación', en: 'Social services fund' },
    descripcion: {
      es: 'Refactorización de código Pandas a PySpark en Databricks para mejorar el rendimiento de los procesos de crédito.',
      en: 'Refactoring of Pandas code to PySpark on Databricks to improve the performance of credit processes.'
    },
    tecnologias: ['Databricks', 'PySpark', 'Python']
  },
  {
    id: 'harness-python', tipo: 'personal', anio: 2026, destacado: true,
    titulo: { es: 'harness-python', en: 'harness-python' },
    descripcion: {
      es: 'Plantilla para proyectos Python trabajados con agentes de código: gate determinista, hooks, revisor independiente en CI y specs.',
      en: 'Template for Python projects built with coding agents: deterministic gate, hooks, independent CI reviewer and specs.'
    },
    tecnologias: ['Python', 'GitHub Actions', 'Pytest', 'Azure OpenAI'],
    repo: 'https://github.com/olmeiro/harness-python'
  },
  {
    id: 'patrones-agentes', tipo: 'personal', anio: 2026, destacado: true,
    titulo: { es: 'Patrones de diseño para agentes', en: 'Design patterns for agents' },
    descripcion: {
      es: 'Patrones GoF aplicados al agent loop de un agente LLM, cada uno con su versión en LangGraph.',
      en: 'GoF patterns applied to the agent loop of an LLM agent, each with a LangGraph version.'
    },
    tecnologias: ['Python', 'LangGraph', 'FastAPI'],
    repo: 'https://github.com/olmeiro/harness_patterns_codes'
  },
  {
    id: 'agente-whatsapp', tipo: 'personal', anio: 2026, destacado: true,
    titulo: { es: 'Agente de WhatsApp', en: 'WhatsApp agent' },
    descripcion: {
      es: 'Prototipo de agente en LangGraph JS que responde mensajes de WhatsApp, con modelos de NVIDIA o Groq, pensado para AWS Lambda.',
      en: 'Prototype LangGraph JS agent that replies to WhatsApp messages, with NVIDIA or Groq models, designed for AWS Lambda.'
    },
    tecnologias: ['TypeScript', 'LangGraph JS', 'NVIDIA', 'Groq', 'AWS Lambda'],
    repo: 'https://github.com/olmeiro/my-business-agents-messages'
  }
]

export const habilidades = [
  { grupo: { es: 'IA generativa y agentes', en: 'Generative AI and agents' }, items: ['Azure OpenAI (GPT-4o)', 'LangGraph', 'LangChain', 'Microsoft Agent Framework', 'Semantic Kernel', 'MCP (FastMCP)', 'A2A', 'RAG', 'Embeddings'] },
  { grupo: { es: 'Azure', en: 'Azure' }, items: ['AI Search', 'Document Intelligence', 'Content Understanding', 'AI Foundry', 'Functions', 'Container Apps', 'AKS', 'Web Apps', 'API Management', 'Cosmos DB', 'Blob Storage', 'Key Vault', 'Managed Identity', 'Application Insights'] },
  { grupo: { es: 'Lenguajes y backend', en: 'Languages and backend' }, items: ['Python', 'FastAPI', 'Starlette', 'Pydantic', 'C# / .NET', 'TypeScript', 'SQL', 'KQL', 'Bash'] },
  { grupo: { es: 'Datos', en: 'Data' }, items: ['Databricks', 'Spark / PySpark', 'Unity Catalog', 'SQL Server', 'PostgreSQL', 'ETL'] },
  { grupo: { es: 'DevOps y calidad', en: 'DevOps and quality' }, items: ['Azure DevOps', 'GitHub Actions', 'Terraform', 'Docker', 'Kubernetes', 'Apigee', 'SonarQube', 'Pytest', 'Postman', 'OpenTelemetry'] }
]

export const certificaciones = [
  'Microsoft Certified: Azure AI Engineer Associate',
  'Microsoft Certified: Fabric Analytics Engineer Associate',
  'Microsoft Certified: Azure Fundamentals',
  'GitHub Foundations'
]

export const educacion = [
  { titulo: { es: 'Economista', en: 'Economist' }, institucion: 'Universidad Nacional de Colombia', anio: 2016 },
  { titulo: { es: 'Tecnólogo en Desarrollo de Software', en: 'Software Development Technologist' }, institucion: 'SENA', anio: 2020 }
]

// Devuelve el texto en el idioma pedido; si es un string, lo deja igual.
export const tr = (valor, lng) => (valor && typeof valor === 'object' && !Array.isArray(valor) ? valor[lng] ?? valor.es : valor)
