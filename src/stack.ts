import {
  siClaude, siClerk, siCloudinary, siCss, siExpress, siFastapi, siGit, siGithub, siHtml5, siJavascript,
  siLangchain, siLanggraph, siMongodb, siNextdotjs, siNodedotjs, siPostgresql, siPython, siReact, siRender, siScikitlearn,
  siSocketdotio, siStripe, siTailwindcss, siTypescript, siVercel, type SimpleIcon,
} from 'simple-icons'
import {
  Bot, BrainCircuit, Cable, DatabaseZap, FileSearch, Image, PackageOpen, Sparkles, Waypoints, type LucideIcon,
} from 'lucide-react'

export type Tech = { name: string; logo?: SimpleIcon; icon?: LucideIcon }
const t = (name: string, mark: SimpleIcon | LucideIcon): Tech =>
  'path' in mark ? { name, logo: mark as SimpleIcon } : { name, icon: mark as LucideIcon }

export const stack: { group: string; keys: Tech[] }[] = [
  { group: 'Frontend', keys: [
    t('HTML5', siHtml5),
    t('CSS3', siCss),
    t('JavaScript', siJavascript),
    t('TypeScript', siTypescript),
    t('React.js', siReact),
    t('Next.js', siNextdotjs),
    t('Tailwind CSS', siTailwindcss),
    t('Zustand', PackageOpen),
  ] },
  { group: 'Backend', keys: [
    t('Python', siPython),
    t('Node.js', siNodedotjs),
    t('Express.js', siExpress),
    t('FastAPI', siFastapi),
    t('REST APIs', Waypoints),
    t('WebSockets', Cable),
    t('Socket.IO', siSocketdotio),
  ] },
  { group: 'Databases', keys: [
    t('MongoDB', siMongodb),
    t('PostgreSQL', siPostgresql),
    t('pgvector', DatabaseZap),
  ] },
  { group: 'AI', keys: [
    t('Generative AI', Sparkles),
    t('Agentic AI', Bot),
    t('LLMs', BrainCircuit),
    t('RAG', FileSearch),
    t('LangChain', siLangchain),
    t('LangGraph', siLanggraph),
    t('Scikit-learn', siScikitlearn),
  ] },
  { group: 'Deployment & tools', keys: [
    t('Vercel', siVercel),
    t('Render', siRender),
    t('Git', siGit),
    t('GitHub', siGithub),
    t('Claude', siClaude),
    t('Stripe', siStripe),
    t('Clerk', siClerk),
    t('Cloudinary', siCloudinary),
    t('ImageKit', Image),
  ] },
]
