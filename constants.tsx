export type Track = 'fullstack' | 'ai';

export const INFO = {
  name: 'Irum Shahzadi',
  email: 'irums.dev@gmail.com',
  github: 'https://github.com/irum-shah78',
  linkedin: 'https://www.linkedin.com/in/irum-shahzadi/',
  instagram: 'https://www.instagram.com/irum.codes',
  location: 'Lahore, Pakistan · Remote',
};

export const TRACKS: Record<Track, { label: string; headline: string; accent: string; summary: string; resume: string; skills: [string, string][] }> = {
  fullstack: {
    label: 'Full-Stack',
    headline: 'I build production web products,',
    accent: 'end to end.',
    summary: 'Full-stack engineer with 2+ years shipping React, Next.js, NestJS and FastAPI applications on AWS and GCP — with AI, payments and healthcare integrations along the way.',
    resume: '/assets/resume/Irum_Shahzadi_FullStack_Resume.pdf',
    skills: [
      ['Frontend', 'React, Next.js, TypeScript, Redux, Tailwind, Angular, React Native'],
      ['Backend', 'Node.js, NestJS, FastAPI, Express, Python, REST, OAuth 2.0'],
      ['Data', 'PostgreSQL, MongoDB, Firebase, Prisma'],
      ['Cloud', 'AWS (Lambda, SQS, Cognito), GCP, Vercel, CI/CD'],
      ['Integrations', 'Stripe, Square, Availity, Stedi, OpenAI, Sanity'],
    ],
  },
  ai: {
    label: 'AI & Automation',
    headline: 'I automate the busywork with',
    accent: 'AI workflows.',
    summary: 'AI automation and full-stack engineer building n8n workflows, LLM integrations and RAG systems that collect, summarize and report across Google, email and CRM tools.',
    resume: '/assets/resume/Irum_Shahzadi_AI_Automation_Resume.pdf',
    skills: [
      ['Automation', 'n8n, Webhooks, AI Agents, No-Code / Low-Code'],
      ['LLMs', 'OpenAI API, Gemini, RAG, Vector Databases, Knowledge-Base Retrieval'],
      ['Integrations', 'Gmail API, Google Sheets API, Stripe, REST APIs'],
      ['Backend', 'Python, FastAPI, Node.js, TypeScript, PostgreSQL'],
      ['Cloud', 'AWS, GCP, Serverless, Vercel'],
    ],
  },
};

export const EXPERIENCE = [
  { role: 'Software Engineer, Full Stack', company: 'Brackets', period: 'May 2026 — Present', points: [
    'Developed full-stack features with Next.js, NestJS and TypeScript, building responsive interfaces backed by well-structured APIs.',
    'Built cloud backend services on AWS, using Lambda and SQS for serverless, queue-based processing of background workloads.',
    'Implemented authentication with AWS Cognito and managed credentials securely through AWS Secrets Manager.',
    'Integrated healthcare APIs (Availity and Stedi) into the platform, working with HIPAA and FHIR standards.',
    'Managed content with Sanity CMS so non-technical teammates can update pages without a deployment.',
    'Collaborated with product and design teammates to scope, build and ship features.' ] },
  { role: 'Software Engineer, Full Stack', company: 'Databiqs', period: 'Sep 2024 — May 2026', points: [
    'Architected a production CRM platform end to end: React/TypeScript frontend with a FastAPI and PostgreSQL backend on GCP, cutting client onboarding time by ~40%.',
    'Shipped a Chrome extension that syncs real-time web data into the CRM through REST APIs, with zero critical post-launch bugs across client deployments.',
    'Built a streaming AI chatbot on the OpenAI API, plus a 3D avatar tool using React.js and Node.js.',
    'Integrated Stripe for subscription billing and checkout, covering plan management and payment flows.',
    'Designed REST APIs and relational data models for client-facing features, with a focus on performance and maintainability.',
    'Worked directly with clients and teammates to turn requirements into working, deployed features.' ] },
  { role: 'MERN Stack Developer', company: 'MAGMA3C', period: 'Jun 2024 — Oct 2024', points: [
    'Developed web applications with React.js, Node.js and Express, delivering responsive interfaces and RESTful API integrations.',
    'Implemented Google OAuth 2.0 full-stack authentication with secure token and session management.',
    'Optimized MobileMate.io with lazy loading, code splitting and image compression, improving Lighthouse core web vitals scores.',
    'Worked with MongoDB for data modeling and queries behind production features.' ] },
];

export const PROJECTS: { title: string; kind: string; year: string; text: string; tags: string[]; link?: string; image?: string; tracks: Track[] }[] = [
  { title: 'AI Workflow Automation System', kind: 'AI Automation', year: '2025', text: 'n8n system with OpenAI and Google APIs that automates data collection, summarization and competitive analysis — agents for Facebook Ads analysis, email summaries and LLM-based citation ranking.', tags: ['n8n', 'OpenAI', 'Gmail API', 'Sheets API'], image: '/assets/projects/ai-workflow-automation.jpg', tracks: ['ai'] },
  { title: 'North Harbor Culinary', kind: 'White-label SaaS', year: '2026', text: 'AI-driven restaurant operations intelligence platform: multi-tenant, role-based authorization, demand forecasting and a What-If Simulator.', tags: ['React 19', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Supabase'], link: 'https://app.northharborsolutions.com/login', image: '/assets/projects/north-harbor.webp', tracks: ['fullstack', 'ai'] },
  { title: 'MyPie.ai', kind: 'AI Learning Platform', year: '2025', text: 'Real-time conversational English fluency platform with a 3D avatar tutor rendered in WebGL, a stateful session layer and personalised AI interactions, deployed on GCP.', tags: ['Next.js', 'WebGL', '3D Avatar', 'OpenAI', 'FastAPI', 'Stripe', 'GCP'], link: 'https://mypie.ai/', image: '/assets/projects/mypie.png', tracks: ['fullstack', 'ai'] },
  { title: 'MobileMate.io', kind: 'Marketplace', year: '2024', text: 'Smartphone companion with specs database, side-by-side comparison, buy/sell marketplace and diagnostics. Live in production.', tags: ['React', 'Node.js', 'MongoDB', 'Google OAuth'], link: 'https://www.mobilemate.io/', image: '/assets/projects/mobilemate.png', tracks: ['fullstack', 'ai'] },
  { title: 'Tayraan', kind: 'Booking Platform', year: '2024', text: 'Flight and hotel booking app with multi-city search, member deals and multi-language support.', tags: ['Next.js', 'TypeScript', 'MongoDB'], link: 'https://tayraan.vercel.app/', image: '/assets/projects/tayraan.png', tracks: ['fullstack'] },
];

export type Cat = 'Full-Stack' | 'React' | 'Vanilla JS' | 'AI';
export const MORE: { title: string; text: string; tags: string[]; link?: string; image: string; cat: Cat; year?: string }[] = [
  { title: 'Task Ecosystem', text: 'Secure task manager with Google Auth, custom themes and profile management.', tags: ['Next.js', 'Redux', 'Prisma', 'MongoDB'], link: 'https://todo-app-irum.vercel.app/', image: 'task-mgmt.png', cat: 'Full-Stack' },
  { title: 'E-Commerce Store', text: 'Store with dynamic listings, cart, custom hooks and Cloudinary media.', tags: ['Next.js', 'Redux', 'Prisma', 'Cloudinary'], link: 'https://e-commerce-store-irum.vercel.app/', image: 'e-commerce.png', cat: 'Full-Stack' },
  { title: 'LinkedIn Carousel Generator', year: '2025', text: 'Submit an article in a Next.js form; n8n and OpenAI (GPT + DALL·E) generate and publish a carousel.', tags: ['Next.js', 'n8n', 'OpenAI', 'LinkedIn API'], image: 'linkedin-carousel-automation.png', cat: 'AI' },
  { title: 'Multi-Agent Workflow', year: '2025', text: 'n8n platform routing GPT, Gemini, Claude and Perplexity with Gmail and Sheets automation.', tags: ['n8n', 'Multi-LLM', 'Gmail API'], image: 'ai-workflow-automation.jpg', cat: 'AI' },
  { title: 'Patient Companion', text: 'Clean companion app for patients to manage their health.', tags: ['React', 'Vite', 'TypeScript'], link: 'https://patient-companion-eta.vercel.app/', image: 'patient-companion.png', cat: 'React' },
  { title: 'Care Closure', text: 'Login-based portal for managing care-related services.', tags: ['React', 'Tailwind'], link: 'https://care-closure-snowy.vercel.app/login', image: 'care-closure.png', cat: 'React' },
  { title: 'Fidget Admin', text: 'TypeScript admin panel for managing content.', tags: ['Next.js', 'TypeScript'], link: 'https://fidget-admin.vercel.app/', image: 'fidget-admin.png', cat: 'React' },
  { title: 'Creche Home', text: 'Business website for a childcare center.', tags: ['Next.js', 'TypeScript', 'Tailwind'], link: 'https://creche-home.vercel.app/', image: 'creche-home.png', cat: 'React' },
  { title: '3D Bolt Viewer', text: 'Interactive 3D product viewer built with Three.js.', tags: ['React', 'Three.js'], link: 'https://3-d-bolt.vercel.app/', image: '3d-bolt.png', cat: 'React' },
  { title: 'YouTube Clone', text: 'Responsive video interface with search and categories.', tags: ['React', 'Tailwind'], link: 'https://clone-reactjs.netlify.app/', image: 'youtube-clone.png', cat: 'React' },
  { title: 'Restaurant Landing', text: 'Responsive restaurant site with Swiper and ScrollReveal.', tags: ['HTML', 'CSS', 'JS'], link: 'https://irum-shah78.github.io/Restaurant-Landing-Page/', image: 'restaurant-landing.png', cat: 'Vanilla JS' },
  { title: 'Admin Dashboard', text: 'Collapsible sidebar, dark mode and activity metrics.', tags: ['HTML', 'CSS', 'Bootstrap'], link: 'https://irum-shah78.github.io/Admin-Dashboard/', image: 'admin-dashboard.png', cat: 'Vanilla JS' },
  { title: 'Image Search', text: 'Unsplash-powered photo search gallery.', tags: ['JS', 'Unsplash API'], link: 'https://irum-shah78.github.io/Image-Search-App/', image: 'image-search-app.png', cat: 'Vanilla JS' },
  { title: 'Chips Website', text: 'Vibrant landing page for a snack brand.', tags: ['HTML', 'CSS', 'JS'], link: 'https://chipswebsite.netlify.app/', image: 'chips-website.png', cat: 'Vanilla JS' },
];
export const ROLES = ['full-stack apps', 'AI workflows', 'clean APIs', 'things that ship'];
export const STACK = ['React', 'Next.js', 'TypeScript', 'NestJS', 'FastAPI', 'PostgreSQL', 'AWS', 'n8n', 'OpenAI', 'RAG', 'Stripe', 'GCP'];
