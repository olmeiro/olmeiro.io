// Proyectos del portafolio. Los profesionales describen al cliente por su sector (confidencialidad).
// Cada texto tiene versión en español (es) y en inglés (en).
export const projects = [
  {
    type: 'professional',
    year: '2026',
    title: {
      es: 'Asistente virtual multiagente en WhatsApp',
      en: 'Multi-agent virtual assistant on WhatsApp'
    },
    client: { es: 'Empresa de servicios públicos', en: 'Utility company' },
    description: {
      es: 'Modernización del asistente al público hacia un orquestador con siete agentes especializados para web y WhatsApp. En producción, atiende entre 400.000 y 1,2 millones de solicitudes al mes. Incluye RAG documental, transferencia a asesores, campañas y gestión de facturas.',
      en: 'Modernization of the customer assistant into an orchestrator with seven specialized agents for web and WhatsApp. In production, it handles 400,000 to 1.2 million requests a month. Includes document RAG, hand-off to human agents, campaigns and billing.'
    },
    tecnologies: ['LangGraph', 'FastAPI', 'Azure OpenAI', 'AI Search', 'AKS', 'Cosmos DB', 'OpenTelemetry']
  },
  {
    type: 'professional',
    year: '2026',
    title: {
      es: 'Plataforma de conocimiento empresarial con MCP',
      en: 'Enterprise knowledge platform with MCP'
    },
    client: { es: 'Aseguradora', en: 'Insurance company' },
    description: {
      es: 'Tres servidores MCP que permiten a agentes de IA consultar el conocimiento de distintos dominios del negocio, con búsqueda en Azure AI Search y exposición mediante un API gateway. Despliegues automatizados por ambiente y migración al SDK MCP 2.x.',
      en: 'Three MCP servers that let AI agents query knowledge from different business domains, with Azure AI Search retrieval and exposure through an API gateway. Automated per-environment deployments and migration to MCP SDK 2.x.'
    },
    tecnologies: ['MCP', 'Python', 'Starlette', 'AI Search', 'Container Apps', 'Apigee', 'Azure DevOps']
  },
  {
    type: 'professional',
    year: '2026',
    title: {
      es: 'Plataforma multiagente para seguros',
      en: 'Multi-agent platform for insurance'
    },
    client: { es: 'Aseguradora', en: 'Insurance company' },
    description: {
      es: 'Pruebas funcionales, de seguridad y de acceso del gateway MCP; diagnóstico de latencia entre el API gateway, el orquestador y los agentes, y análisis de causa raíz en la infraestructura como código.',
      en: 'Functional, security and access testing of the MCP gateway; latency diagnosis across the API gateway, orchestrator and agents, and root cause analysis of the infrastructure as code.'
    },
    tecnologies: ['LangGraph', 'A2A', 'MCP', 'FastAPI', 'Terraform', 'OpenTelemetry']
  },
  {
    type: 'professional',
    year: '2026',
    title: {
      es: 'Librería de extracción inteligente de documentos',
      en: 'Intelligent document extraction library'
    },
    client: { es: 'Empresa de servicios', en: 'Services company' },
    description: {
      es: 'Librería reutilizable para extraer información de contratos y otros documentos con IA, con módulos de trazabilidad, LLM y embeddings. Desarrollo guiado por especificaciones y pruebas automatizadas.',
      en: 'Reusable library to extract information from contracts and other documents with AI, with tracing, LLM and embeddings modules. Spec-driven development with automated tests.'
    },
    tecnologies: ['Databricks', 'Spark', 'Content Understanding', 'Document Intelligence', 'Azure OpenAI']
  },
  {
    type: 'professional',
    year: '2026',
    title: {
      es: 'Chatbot legal con RAG',
      en: 'Legal chatbot with RAG'
    },
    client: { es: 'Empresa de servicios públicos', en: 'Utility company' },
    description: {
      es: 'Asistente para el equipo legal sobre normativa interna, con índices que se actualizan automáticamente según la vigencia o derogación de cada documento. En producción en el chat interno.',
      en: 'Assistant for the legal team on internal regulations, with indexes that update automatically when a document comes into force or is repealed. In production in the internal chat.'
    },
    tecnologies: ['AI Search', 'Azure Functions', 'Azure OpenAI', 'Python']
  },
  {
    type: 'professional',
    year: '2025',
    title: {
      es: 'Orquestador de IA generativa',
      en: 'Generative AI orchestrator'
    },
    client: { es: 'Entidad financiera', en: 'Financial institution' },
    description: {
      es: 'Kernel de IA generativa que atiende usuarios en Microsoft Teams y en el contact center, y activa herramientas para consultar documentos legales y servicios financieros. Responsable de las APIs en Azure API Management.',
      en: 'Generative AI kernel that serves users on Microsoft Teams and the contact center, triggering tools to query legal documents and financial services. In charge of the APIs on Azure API Management.'
    },
    tecnologies: ['GPT-4o', 'API Management', 'AI Search', 'Python']
  },
  {
    type: 'professional',
    year: '2024',
    title: {
      es: 'Chatbot de historias clínicas',
      en: 'Clinical records chatbot'
    },
    client: { es: 'Empresa de salud', en: 'Healthcare company' },
    description: {
      es: 'Consultas en lenguaje natural sobre historias clínicas para generar resúmenes para médicos, integrado con bases de datos SQL on-premises.',
      en: 'Natural language queries over clinical records to generate summaries for doctors, integrated with on-premises SQL databases.'
    },
    tecnologies: ['FastAPI', 'Docker', 'Web Apps', 'Vue.js', 'SQL Server']
  },
  {
    type: 'professional',
    year: '2023',
    title: {
      es: 'Optimización de procesos de crédito',
      en: 'Credit process optimization'
    },
    client: { es: 'Caja de compensación', en: 'Social services fund' },
    description: {
      es: 'Refactorización de código Pandas a PySpark en Databricks para mejorar el rendimiento de los procesos de crédito.',
      en: 'Refactoring of Pandas code to PySpark on Databricks to improve the performance of credit processes.'
    },
    tecnologies: ['Databricks', 'PySpark', 'Python']
  },
  {
    type: 'personal',
    year: '2026',
    title: { es: 'harness-python', en: 'harness-python' },
    description: {
      es: 'Plantilla para proyectos Python trabajados con agentes de código: gate determinista, hooks, revisor independiente en CI y specs.',
      en: 'Template for Python projects built with coding agents: deterministic gate, hooks, independent CI reviewer and specs.'
    },
    tecnologies: ['Python', 'GitHub Actions', 'Pytest', 'Azure OpenAI'],
    repo: 'https://github.com/olmeiro/harness-python'
  },
  {
    type: 'personal',
    year: '2026',
    title: { es: 'Patrones de diseño para agentes', en: 'Design patterns for agents' },
    description: {
      es: 'Patrones GoF aplicados al agent loop de un agente LLM, cada uno con su versión en LangGraph.',
      en: 'GoF patterns applied to the agent loop of an LLM agent, each with a LangGraph version.'
    },
    tecnologies: ['Python', 'LangGraph', 'FastAPI'],
    repo: 'https://github.com/olmeiro/harness_patterns_codes'
  },
  {
    type: 'personal',
    year: '2026',
    title: { es: 'Agente de WhatsApp', en: 'WhatsApp agent' },
    description: {
      es: 'Prototipo de agente en LangGraph JS que responde mensajes de WhatsApp, pensado para correr en AWS Lambda.',
      en: 'Prototype LangGraph JS agent that replies to WhatsApp messages, designed to run on AWS Lambda.'
    },
    tecnologies: ['TypeScript', 'LangGraph JS', 'AWS Lambda'],
    repo: 'https://github.com/olmeiro/my-business-agents-messages'
  }
]
