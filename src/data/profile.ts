/**
 * Todo el contenido del portfolio vive acá.
 * Editá este archivo para actualizar textos, proyectos, experiencia o skills
 * sin tocar los componentes.
 */

import type { IconKey } from '../components/ui/icons'

export interface SocialLink {
  label: string
  href: string
  icon: IconKey
}

export interface Project {
  title: string
  subtitle: string
  period: string
  /** Si es true, muestra el badge "En curso". */
  inProgress?: boolean
  description: string
  highlights: string[]
  stack: string[]
  /** Ruta relativa a /public (ej. '/projects/kartera.webp'). Opcional. */
  image?: { src: string; alt: string }
  repo?: string
  demo?: string
}

export interface Job {
  role: string
  company: string
  period: string
  current?: boolean
  summary: string
  tasks: string[]
}

export interface SkillGroup {
  category: string
  icon: IconKey
  items: { name: string; icon: IconKey }[]
}

export interface EducationItem {
  title: string
  institution: string
  detail?: string
  status?: string
}

export interface LanguageItem {
  name: string
  level: string
  /** 0–100, usado para la barra de nivel. */
  progress: number
  certifications: { name: string; status?: string }[]
}

export const profile = {
  name: 'Facundo Sagasti',
  title: 'Desarrollador de Software Jr. | QA / Tester TI',
  location: 'Montevideo, Uruguay',
  email: 'facusagasti28@gmail.com',
  cvUrl: '/cv-facundo-sagasti.pdf',
  siteUrl: 'https://facusagasti.github.io/',
  roles: ['Desarrollador de Software', 'QA / Tester TI', 'Java · Spring Boot · .NET'],

  socials: [
    { label: 'GitHub', href: 'https://github.com/FacuSagasti', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/facundosagasti', icon: 'linkedin' },
    { label: 'Email', href: 'mailto:facusagasti28@gmail.com', icon: 'mail' },
  ] satisfies SocialLink[],

  about:
    'Estudiante avanzado de Analista en Tecnologías de la Información en la Universidad ORT Uruguay, desarrollando el proyecto final de carrera. Me desempeño como Tester TI en el área de desarrollo, participando en todo el ciclo de calidad del software: pruebas funcionales y de APIs, automatización, revisión de código y validación de datos con SQL. Formación en backend con Java (Spring Boot) y C# (ASP.NET MVC, Web API REST, Entity Framework), y en frontend con JavaScript, React, HTML, CSS y Bootstrap. Potencio el desarrollo con IA: hooks, MCPs, skills, subagentes, agent teams, worktrees y plugins. Quiero seguir creciendo en el mundo del desarrollo de software, aportando una mirada orientada a la calidad, el detalle y el trabajo en equipo.',

  /** Datos que se muestran en la tarjeta tipo terminal de "Sobre mí". */
  quickFacts: [
    { key: 'ubicacion', value: 'Montevideo, Uruguay' },
    { key: 'rol', value: 'Tester TI' },
    { key: 'estudios', value: 'Analista en TI — ORT Uruguay' },
    { key: 'stack', value: 'Java · Spring Boot · C# · .NET · React' },
    { key: 'foco', value: 'Calidad · Eficiencia · Trabajo en equipo' },
  ],

  projects: [
    {
      title: 'Kartera',
      subtitle: 'Plataforma SaaS multi-tenant de automatización de cobranzas y flujo de caja',
      period: 'Oct. 2026 – Feb. 2027',
      inProgress: true,
      description:
        'Proyecto final de carrera (Universidad ORT Uruguay), en equipo con Santiago Verdias y Lorenzo Schinca, con una empresa uruguaya de seguridad privada como cliente real.',
      highlights: [
        'Gestión de clientes y contratos con vencimientos recurrentes automáticos',
        'Registro y conciliación de pagos con comprobantes y trazabilidad',
        'Notificaciones de cobro por WhatsApp Business API y email',
        'Calendario de obligaciones y proyección de flujo de caja, exportable a PDF y Excel',
        'Costo real de hora-hombre y simulador de cotizaciones',
        'Aislamiento de datos por empresa y autenticación JWT',
      ],
      stack: ['.NET (API REST)', 'React', 'MySQL', 'Microsoft Azure', 'GitFlow', 'Jira', 'Scrum'],
    },
  ] satisfies Project[],

  experience: [
    {
      role: 'Tester TI',
      company: 'ACCESA S.A.',
      period: 'Mayo 2026 – Actualidad',
      current: true,
      summary: 'Calidad de software en el área de desarrollo.',
      tasks: [
        'Casos de prueba funcionales, integración, regresión y UAT',
        'Pruebas de APIs REST con Postman',
        'Automatización E2E con Cypress y Playwright',
        'Revisión de código mediante auditores de backend y frontend',
        'Validación de datos con SQL',
        'Gestión de defectos en Jira',
      ],
    },
    {
      role: 'Agente de Contact Center (Área Móvil)',
      company: 'ACCESA S.A.',
      period: 'Marzo 2024 – Mayo 2026',
      summary: 'Soporte técnico y atención en el área móvil.',
      tasks: [
        'Resolución de incidencias técnicas',
        'Análisis de causa raíz',
        'Comunicación y trabajo bajo presión',
      ],
    },
  ] satisfies Job[],

  skills: [
    {
      category: 'Backend',
      icon: 'server',
      items: [
        { name: 'Java', icon: 'java' },
        { name: 'Spring Boot', icon: 'spring' },
        { name: 'C#', icon: 'csharp' },
        { name: 'ASP.NET MVC', icon: 'dotnet' },
        { name: 'ASP.NET Web API', icon: 'dotnet' },
        { name: 'Entity Framework', icon: 'layers' },
      ],
    },
    {
      category: 'Frontend',
      icon: 'code',
      items: [
        { name: 'JavaScript', icon: 'javascript' },
        { name: 'React', icon: 'react' },
        { name: 'HTML5', icon: 'html' },
        { name: 'CSS3', icon: 'css' },
        { name: 'Bootstrap', icon: 'bootstrap' },
      ],
    },
    {
      category: 'Bases de datos',
      icon: 'database',
      items: [
        { name: 'SQL Server', icon: 'database' },
        { name: 'MySQL', icon: 'mysql' },
        { name: 'T-SQL', icon: 'table' },
        { name: 'Modelado relacional', icon: 'workflow' },
      ],
    },
    {
      category: 'Testing y QA',
      icon: 'shield',
      items: [
        { name: 'Postman', icon: 'postman' },
        { name: 'Cypress', icon: 'cypress' },
        { name: 'Playwright', icon: 'theater' },
        { name: 'Pruebas funcionales', icon: 'flask' },
        { name: 'No funcionales', icon: 'cpu' },
        { name: 'Integración', icon: 'puzzle' },
        { name: 'Regresión', icon: 'testtube' },
        { name: 'UAT', icon: 'users' },
      ],
    },
    {
      category: 'Herramientas',
      icon: 'branch',
      items: [
        { name: 'Git', icon: 'git' },
        { name: 'GitHub', icon: 'github' },
        { name: 'Jira', icon: 'jira' },
        { name: 'Microsoft Azure', icon: 'cloud' },
      ],
    },
    {
      category: 'IA aplicada al desarrollo',
      icon: 'sparkles',
      items: [
        { name: 'Hooks', icon: 'webhook' },
        { name: 'MCPs', icon: 'plug' },
        { name: 'Skills', icon: 'sparkles' },
        { name: 'Subagentes', icon: 'bot' },
        { name: 'Agent teams', icon: 'users' },
        { name: 'Worktrees', icon: 'branch' },
        { name: 'Plugins', icon: 'puzzle' },
      ],
    },
  ] satisfies SkillGroup[],

  education: [
    {
      title: 'Analista en Tecnologías de la Información',
      institution: 'Universidad ORT Uruguay',
      detail: 'Plan 2019',
      status: 'En curso',
    },
    {
      title: 'Bachillerato Físico-Matemático',
      institution: 'Colegio Nacional José Pedro Varela',
    },
  ] satisfies EducationItem[],

  languages: [
    {
      name: 'Inglés',
      level: 'Avanzado',
      progress: 85,
      certifications: [
        { name: 'First Certificate (B2, Cambridge)' },
        { name: 'Proficiency (C2, Cambridge)', status: 'En curso' },
      ],
    },
  ] satisfies LanguageItem[],
}

export const navItems = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'skills', label: 'Skills' },
  { id: 'educacion', label: 'Educación' },
  { id: 'contacto', label: 'Contacto' },
] as const
