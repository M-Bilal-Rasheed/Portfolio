import {
  siClaude, siClerk, siCloudinary, siCss, siExpress, siFastapi, siGit, siGithub, siHtml5, siJavascript,
  siLangchain, siMongodb, siNextdotjs, siNodedotjs, siPostgresql, siPython, siReact, siRender, siScikitlearn,
  siSocketdotio, siStripe, siTailwindcss, siTypescript, siVercel, type SimpleIcon,
} from 'simple-icons'
import {
  Bot, BrainCircuit, Cable, DatabaseZap, FileSearch, Image, PackageOpen, Sparkles, Waypoints, type LucideIcon,
} from 'lucide-react'
import type { ProjectId } from './data'

export type Tech = { name: string; does: string; logo?: SimpleIcon; icon?: LucideIcon; used: ProjectId[] }
const W: ProjectId = 'webchat', M: ProjectId = 'messageme', F: ProjectId = 'forever'
const t = (name: string, does: string, mark: SimpleIcon | LucideIcon, ...used: ProjectId[]): Tech =>
  'path' in mark ? { name, does, logo: mark as SimpleIcon, used } : { name, does, icon: mark as LucideIcon, used }

export const stack: { group: string; short: string; keys: Tech[] }[] = [
  { group: 'Programming languages', short: 'Languages', keys: [
    t('JavaScript', 'The language behind every front end here', siJavascript, W, M, F),
    t('TypeScript', 'JavaScript with types that catch mistakes early', siTypescript),
    t('Python', 'Back ends, AI pipelines and machine learning', siPython, W),
    t('HTML5', 'Page structure', siHtml5, W, M, F),
    t('CSS3', 'Layout, themes and motion', siCss, W, M, F),
  ] },
  { group: 'Frameworks and libraries', short: 'Frameworks', keys: [
    t('React.js', 'Component-based interfaces', siReact, M, F),
    t('Next.js', 'React with routing and server rendering', siNextdotjs),
    t('Node.js', 'JavaScript on the server', siNodedotjs, M, F),
    t('Express.js', 'HTTP APIs on Node', siExpress, M, F),
    t('FastAPI', 'Typed Python APIs', siFastapi, W),
    t('LangChain', 'Chains and agents around language models', siLangchain, W),
    t('Socket.IO', 'Two-way real-time events', siSocketdotio, M),
    t('Zustand', 'Small, fast React state', PackageOpen, M),
    t('Tailwind CSS', 'Utility-first styling', siTailwindcss, M, F),
  ] },
  { group: 'Databases and cloud', short: 'Data & cloud', keys: [
    t('MongoDB', 'Document database', siMongodb, M, F),
    t('PostgreSQL', 'Relational database', siPostgresql, W),
    t('pgvector', 'Vector search inside Postgres', DatabaseZap, W),
    t('Cloudinary', 'Image hosting and transforms', siCloudinary, F),
    t('Vercel', 'Front end and serverless hosting', siVercel, W, M, F),
    t('Render', 'Hosting for long-running servers', siRender, M),
  ] },
  { group: 'AI and machine learning', short: 'AI & ML', keys: [
    t('Generative AI', 'Generative features inside web apps', Sparkles, W),
    t('Agentic AI', 'Agents that plan and act on their own', Bot),
    t('LLMs', 'Large language models', BrainCircuit, W),
    t('RAG', 'Answers grounded in your own documents', FileSearch, W),
    t('Scikit-learn', 'Classic machine learning models', siScikitlearn),
    t('Claude', 'Anthropic’s models and tools', siClaude),
  ] },
  { group: 'Tools and APIs', short: 'Tools & APIs', keys: [
    t('Git', 'Version control', siGit, W, M, F),
    t('GitHub', 'Code hosting and collaboration', siGithub, W, M, F),
    t('REST APIs', 'The contract between front and back end', Waypoints, W, M, F),
    t('WebSockets', 'Live connections, used for human handoff', Cable, W, M),
    t('Stripe', 'Online payments', siStripe, F),
    t('Clerk', 'Sign-in and user accounts', siClerk, M),
    t('ImageKit', 'Media uploads and delivery', Image, M),
  ] },
]
