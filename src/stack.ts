import {
  siClaude, siClerk, siCloudinary, siCss, siExpress, siFastapi, siGit, siGithub, siHtml5, siJavascript,
  siLangchain, siLanggraph, siMongodb, siNextdotjs, siNodedotjs, siPostgresql, siPython, siReact, siRender, siScikitlearn,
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

export const stack: { group: string; keys: Tech[] }[] = [
  { group: 'Frontend', keys: [
    t('HTML5', 'Page structure', siHtml5, W, M, F),
    t('CSS3', 'Layout, themes and motion', siCss, W, M, F),
    t('JavaScript', 'The language behind every front end here', siJavascript, W, M, F),
    t('TypeScript', 'JavaScript with types that catch mistakes early', siTypescript),
    t('React.js', 'Component-based interfaces', siReact, M, F),
    t('Next.js', 'React with routing and server rendering', siNextdotjs),
    t('Tailwind CSS', 'Utility-first styling', siTailwindcss, M, F),
    t('Zustand', 'Small, fast React state', PackageOpen, M),
  ] },
  { group: 'Backend', keys: [
    t('Python', 'Back ends, AI pipelines and machine learning', siPython, W),
    t('Node.js', 'JavaScript on the server', siNodedotjs, M, F),
    t('Express.js', 'HTTP APIs on Node', siExpress, M, F),
    t('FastAPI', 'Typed Python APIs', siFastapi, W),
    t('REST APIs', 'The contract between front and back end', Waypoints, W, M, F),
    t('WebSockets', 'Live connections, used for human handoff', Cable, W, M),
    t('Socket.IO', 'Two-way real-time events', siSocketdotio, M),
  ] },
  { group: 'Databases', keys: [
    t('MongoDB', 'Document database', siMongodb, M, F),
    t('PostgreSQL', 'Relational database', siPostgresql, W),
    t('pgvector', 'Vector search inside Postgres', DatabaseZap, W),
  ] },
  { group: 'AI', keys: [
    t('Generative AI', 'Generative features inside web apps', Sparkles, W),
    t('Agentic AI', 'Agents that plan and act on their own', Bot),
    t('LLMs', 'Large language models', BrainCircuit, W),
    t('RAG', 'Answers grounded in your own documents', FileSearch, W),
    t('LangChain', 'Chains and agents around language models', siLangchain, W),
    t('LangGraph', 'Agent workflows built as graphs of steps', siLanggraph),
    t('Scikit-learn', 'Classic machine learning models', siScikitlearn),
  ] },
  { group: 'Deployment & tools', keys: [
    t('Vercel', 'Front end and serverless hosting', siVercel, W, M, F),
    t('Render', 'Hosting for long-running servers', siRender, M),
    t('Git', 'Version control', siGit, W, M, F),
    t('GitHub', 'Code hosting and collaboration', siGithub, W, M, F),
    t('Claude', 'Anthropic’s models and tools', siClaude),
    t('Stripe', 'Online payments', siStripe, F),
    t('Clerk', 'Sign-in and user accounts', siClerk, M),
    t('Cloudinary', 'Image hosting and transforms', siCloudinary, F),
    t('ImageKit', 'Media uploads and delivery', Image, M),
  ] },
]
