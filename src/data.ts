export const me = {
  email: 'bilal.rasheed2005@gmail.com',
  phone: '+92 336 2537551',
  phoneHref: 'tel:+923362537551',
  github: 'https://github.com/M-Bilal-Rasheed',
  linkedin: 'https://linkedin.com/in/bilal-rasheed-b33372324',
  resume: '/Bilal-Rasheed-Resume.pdf',
}

/**
 * Drop pictures into src/photos and they appear on the site:
 *  - portrait.png / portrait.webp (background removed) becomes the 3D figure
 *  - every other image is shown in the photo section
 */
const files = import.meta.glob<string>('./photos/*.{png,jpg,jpeg,webp,avif}', {
  eager: true, query: '?url', import: 'default',
})
const isPortrait = (path: string) => /\/portrait\.\w+$/.test(path)
export const portrait = Object.entries(files).find(([p]) => isPortrait(p))?.[1] ?? null
export const gallery = Object.entries(files).filter(([p]) => !isPortrait(p)).map(([, url]) => url)

export const timeline = [
  {
    when: '2026', span: 'Oct 2026 to present', title: 'Full Stack Developer Intern', place: 'LedgerGeeks, Karachi',
    points: [
      'Build and improve full stack web apps that are responsive and made to scale.',
      'Add generative AI and LLM features that automate work inside those apps.',
      'Write REST APIs, connect databases and wire them to dynamic front ends.',
      'Test, debug and tune performance so releases stay reliable.',
    ],
  },
  {
    when: '2024', span: 'Aug 2024 to Aug 2028', title: 'BS Computer Science', place: 'NED University of Engineering & Technology, Karachi',
    points: ['CGPA 3.57 out of 4.00.'],
  },
  {
    when: '2022', span: '2022 to 2024', title: 'Higher Secondary School Certificate', place: 'Govt Dehli College, Karachi',
    points: ['Finished with an A+ grade.'],
  },
]

export type ProjectId = 'webchat' | 'messageme' | 'forever'
export const projects: {
  id: ProjectId; name: string; kind: string; url: string; tags: string[]; points: string[]
}[] = [
  {
    id: 'webchat', name: 'WebChat', kind: 'AI website support assistant',
    url: 'https://web-chat-snowy-theta.vercel.app',
    tags: ['FastAPI', 'PostgreSQL + pgvector', 'LangChain', 'Vanilla JS', 'Vercel'],
    points: [
      'Answers visitors from the owner’s own pages and documents, with a source link on every reply (RAG with pgvector and fastembed).',
      'Hands the chat to a person live over WebSockets, with a polling fallback.',
      'Ships an embeddable widget, chat links with QR codes, and a dashboard for conversations, analytics and team roles.',
      'Redesigned and rebranded end to end, then deployed as one serverless app backed by 640+ automated tests.',
    ],
  },
  {
    id: 'messageme', name: 'MessageMe', kind: 'Real-time chat application',
    url: 'https://message-me-brown.vercel.app',
    tags: ['React 19', 'Tailwind', 'Zustand', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'Clerk'],
    points: [
      'One-to-one messaging in real time, with online presence and media sharing through ImageKit.',
      'Clerk sign-in, synced to MongoDB by signed webhooks, with token checks on every API.',
      'Light and dark themes, 13 wallpapers and keystroke sounds.',
      'Front end on Vercel, API and WebSocket server on Render, with cross-origin auth between them.',
    ],
  },
  {
    id: 'forever', name: 'Forever', kind: 'Full stack clothing store',
    url: 'https://e-commerce-website-frontend-nine.vercel.app/',
    tags: ['React', 'Tailwind', 'Node.js', 'Express', 'MongoDB', 'Stripe', 'Cloudinary'],
    points: [
      'A MERN store for men’s, women’s and kids’ clothing.',
      'Category and type filters, price sorting and a live shopping cart.',
      'Secure Stripe payments, order management APIs and product image uploads to Cloudinary.',
    ],
  },
]

export const wins = [
  { title: '1st place, AgentHack 2026', text: 'Won the hackathon with Team Teen Haseen.' },
  { title: 'Winner, IEEE Hackathon', text: 'Won the hackathon with Team BuildandDebug.' },
]
