// Types
export interface Skill {
  name: string;
  variant: "hot" | "core" | "default";
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
}

export interface Experience {
  id: number;
  title: string;
  company: string;
  location: string;
  period: string;
  current: boolean;
  description: string;
  tech: string[];
  variant: "current" | "recent" | "past";
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  github: string;
  demo?: string;
  emoji: string;
  gradient: string;
  features: string[];
}

export interface Education {
  id: number;
  institution: string;
  degree: string;
  period: string;
  description: string;
  icon: string;
  featured?: boolean;
}

export interface Achievement {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
}

export interface Volunteer {
  id: number;
  title: string;
  emoji: string;
  description: string;
  tag: string;
  tagColor: string;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: string;
  username: string;
}

// Data
export const personalInfo = {
  name: "Kyomonik",
  role: "AI Engineer",
  background: "Fullstack Developer",
  company: "Tech Asia Singapore",
  location: "Singapore",
  workMode: "Work From Office (WFO)",
  email: "hello@kyomonik.dev",
  github: "https://github.com/kyomonik-beep",
  linkedin: "https://linkedin.com/in/kyomonik",
  twitter: "https://twitter.com/kyomonik",
};

export const stats = [
  { label: "Years Exp", value: "6+" },
  { label: "Projects", value: "17+" },
  { label: "Tech Stack", value: "30+" },
  { label: "Coffee", value: "∞" },
];

export const badges = [
  "AI Engineer",
  "Fullstack Dev",
  "Singapore WFO",
  "NUS Graduate",
];

export const aboutText = `I'm a passionate technologist who bridges the gap between cutting-edge AI research and practical product development. Currently based in Singapore, I specialize in building intelligent systems that leverage Large Language Models, RAG architectures, and modern fullstack technologies.

My journey started as a fullstack developer, giving me a solid foundation in building scalable web applications from the ground up. Today, I combine that expertise with AI engineering to create products that are not just functional, but genuinely smart. Whether it's designing RAG pipelines that surface the right information at the right time, or fine-tuning open-source LLMs for specific use cases, I thrive on solving complex problems with elegant solutions.

Beyond the code, I believe in giving back to the community through mentoring, volunteering at tech workshops, and contributing to open-source projects. I'm always excited to connect with fellow builders, learners, and dreamers!`;

export const funFacts = [
  "🎓 NUS Information Technology",
  "🇸🇬 Based in Singapore",
  "🤖 AI Engineer at Tech Asia",
  "💻 Fullstack at Heart",
  "🗣️ English (C1+) & Indonesian",
  "☕ Powered by Kopi",
];

export const languages = [
  { name: "English", level: "C1+ Proficient", flag: "🇬🇧" },
  { name: "Indonesian", level: "Native", flag: "🇮🇩" },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "AI/ML",
    icon: "🤖",
    skills: [
      { name: "LangChain", variant: "hot" },
      { name: "LlamaIndex", variant: "hot" },
      { name: "OpenAI API", variant: "hot" },
      { name: "RAG Systems", variant: "hot" },
      { name: "HuggingFace", variant: "core" },
      { name: "PyTorch", variant: "core" },
      { name: "TensorFlow", variant: "core" },
      { name: "LLM Fine-tuning", variant: "hot" },
      { name: "Prompt Engineering", variant: "hot" },
      { name: "Pinecone", variant: "core" },
      { name: "Weaviate", variant: "core" },
      { name: "MLflow", variant: "default" },
    ],
  },
  {
    title: "Frontend",
    icon: "🎨",
    skills: [
      { name: "React", variant: "hot" },
      { name: "Next.js", variant: "hot" },
      { name: "Vue.js", variant: "core" },
      { name: "Nuxt.js", variant: "core" },
      { name: "TypeScript", variant: "hot" },
      { name: "Tailwind CSS", variant: "core" },
      { name: "Redux", variant: "default" },
      { name: "React Query", variant: "core" },
      { name: "GraphQL", variant: "core" },
    ],
  },
  {
    title: "Backend",
    icon: "⚙️",
    skills: [
      { name: "Node.js", variant: "hot" },
      { name: "FastAPI", variant: "hot" },
      { name: "Express.js", variant: "core" },
      { name: "Django", variant: "core" },
      { name: "NestJS", variant: "core" },
      { name: "REST APIs", variant: "hot" },
      { name: "gRPC", variant: "default" },
      { name: "WebSocket", variant: "core" },
      { name: "Microservices", variant: "core" },
    ],
  },
  {
    title: "Cloud/DevOps",
    icon: "☁️",
    skills: [
      { name: "AWS", variant: "hot" },
      { name: "GCP", variant: "core" },
      { name: "Docker", variant: "hot" },
      { name: "Kubernetes", variant: "core" },
      { name: "CI/CD", variant: "core" },
      { name: "Terraform", variant: "default" },
      { name: "GitHub Actions", variant: "core" },
    ],
  },
  {
    title: "Databases",
    icon: "🗄️",
    skills: [
      { name: "PostgreSQL", variant: "hot" },
      { name: "MongoDB", variant: "core" },
      { name: "Redis", variant: "core" },
      { name: "MySQL", variant: "default" },
      { name: "Supabase", variant: "core" },
      { name: "Firebase", variant: "default" },
      { name: "Prisma", variant: "core" },
    ],
  },
  {
    title: "Languages",
    icon: "📝",
    skills: [
      { name: "Python", variant: "hot" },
      { name: "TypeScript", variant: "hot" },
      { name: "JavaScript", variant: "hot" },
      { name: "Go", variant: "core" },
      { name: "Java", variant: "default" },
      { name: "SQL", variant: "core" },
    ],
  },
];

export const experiences: Experience[] = [
  {
    id: 1,
    title: "AI Engineer",
    company: "Tech Asia Singapore",
    location: "Singapore",
    period: "2023 - Present",
    current: true,
    description:
      "Building RAG pipelines, LLM fine-tuning workflows, and AI-powered automation systems. Leading the development of end-to-end intelligent product features that enhance user experience and drive business value.",
    tech: [
      "LangChain",
      "OpenAI",
      "FastAPI",
      "Python",
      "AWS",
      "Docker",
      "Pinecone",
    ],
    variant: "current",
  },
  {
    id: 2,
    title: "Senior Fullstack Developer",
    company: "Digital Solutions SG",
    location: "Singapore",
    period: "2021 - 2023",
    current: false,
    description:
      "Led SaaS product development from concept to deployment. Architected scalable backend services and built high-performance React frontends. Mentored junior engineers and established coding best practices.",
    tech: ["React", "Next.js", "Node.js", "PostgreSQL", "TypeScript", "GCP"],
    variant: "recent",
  },
  {
    id: 3,
    title: "Fullstack Developer",
    company: "StartupX Ventures",
    location: "Singapore",
    period: "2019 - 2021",
    current: false,
    description:
      "Early-stage startup where I wore many hats and shipped fast. Owned the full software development lifecycle from requirements gathering to production deployment.",
    tech: ["Vue.js", "Django", "MySQL", "Redis", "Docker"],
    variant: "past",
  },
];

export const projects: Project[] = [
  {
    id: 1,
    slug: "chatbot",
    title: "AI Chatbot",
    description:
      "A free, open-source chatbot template built with Next.js and the AI SDK. Features streaming responses, multi-model support, and persistent chat history.",
    longDescription:
      "A comprehensive AI chatbot application built with Next.js App Router and Vercel AI SDK. This template provides a production-ready foundation for building powerful chatbot applications with support for multiple AI model providers including OpenAI, Anthropic, Google, and xAI through the AI Gateway.",
    tech: [
      "Next.js",
      "AI SDK",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Auth.js",
    ],
    github: "https://github.com/kyomonik-beep/chatbot",
    demo: "https://chatbot-three-blue-75.vercel.app",
    emoji: "🤖",
    gradient: "from-rose-400 to-orange-300",
    features: [
      "Next.js App Router with React Server Components",
      "Unified AI SDK for multiple LLM providers",
      "Streaming responses for real-time chat",
      "Persistent chat history with Neon Postgres",
      "Secure authentication with Auth.js",
      "File storage with Vercel Blob",
    ],
  },
  {
    id: 2,
    slug: "nextjs-commerce",
    title: "Next.js Commerce",
    description:
      "A high-performance, server-rendered e-commerce application with Shopify integration, optimized for speed and SEO.",
    longDescription:
      "Production-ready e-commerce storefront built with Next.js 14 App Router. Features server-side rendering, React Server Components, and seamless Shopify integration. Optimized for performance with edge caching and image optimization.",
    tech: [
      "Next.js",
      "Shopify",
      "TypeScript",
      "Tailwind CSS",
      "React Server Components",
    ],
    github: "https://github.com/kyomonik-beep/nextjs-commerce",
    demo: "https://commerce-demo.vercel.app",
    emoji: "🛒",
    gradient: "from-green-400 to-emerald-300",
    features: [
      "Server-side rendering with React Server Components",
      "Shopify Storefront API integration",
      "Optimized for Core Web Vitals",
      "Dynamic product pages with SEO optimization",
      "Cart and checkout functionality",
      "Responsive design with Tailwind CSS",
    ],
  },
  {
    id: 3,
    slug: "dev-news",
    title: "Dev News",
    description:
      "A modern developer news aggregator that curates and displays the latest tech news from multiple sources in a clean, readable format.",
    longDescription:
      "A developer-focused news aggregation platform that pulls the latest technology news from various sources. Built with Next.js and TypeScript for a fast, type-safe development experience.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "MDX"],
    github: "https://github.com/kyomonik-beep/dev-news",
    demo: "https://dev-news-three-chi.vercel.app",
    emoji: "📰",
    gradient: "from-blue-400 to-cyan-300",
    features: [
      "Aggregates news from multiple tech sources",
      "Clean, distraction-free reading experience",
      "Category-based filtering",
      "Responsive design for all devices",
      "Fast page loads with static generation",
    ],
  },
  {
    id: 4,
    slug: "world-explorer",
    title: "World Explorer",
    description:
      "An interactive world exploration app that lets users discover information about countries, cities, and landmarks around the globe.",
    longDescription:
      "An interactive application for exploring world geography and information. Users can browse countries, view detailed statistics, and discover interesting facts about different regions of the world.",
    tech: ["Next.js", "TypeScript", "REST APIs", "Tailwind CSS"],
    github: "https://github.com/kyomonik-beep/world-explorer",
    demo: "https://world-explorer-two-lime.vercel.app/",
    emoji: "🌍",
    gradient: "from-teal-400 to-green-300",
    features: [
      "Browse countries by continent",
      "Detailed country information",
      "Search and filter functionality",
      "Interactive maps integration",
      "Responsive card-based layout",
    ],
  },
  {
    id: 5,
    slug: "recipe-world",
    title: "Recipe World",
    description:
      "A recipe discovery platform where users can browse, search, and save their favorite recipes from around the world.",
    longDescription:
      "A comprehensive recipe platform built with modern web technologies. Features a collection of recipes from various cuisines with detailed instructions, ingredients, and nutritional information.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma"],
    github: "https://github.com/kyomonik-beep/recipe-world",
    demo: "https://recipe-world-kyomonik.vercel.app/",
    emoji: "🍳",
    gradient: "from-orange-400 to-red-300",
    features: [
      "Browse recipes by cuisine type",
      "Search and filter recipes",
      "Save favorite recipes",
      "Detailed cooking instructions",
      "Ingredient shopping lists",
    ],
  },
  {
    id: 6,
    slug: "crypto-wallet-tracker",
    title: "Crypto Wallet Tracker",
    description:
      "A cryptocurrency portfolio tracker that monitors wallet balances, tracks prices, and displays portfolio performance.",
    longDescription:
      "A real-time cryptocurrency portfolio tracker that connects to blockchain wallets and exchanges. Monitor your holdings, track price changes, and analyze portfolio performance with beautiful charts.",
    tech: ["Next.js", "TypeScript", "Chart.js", "Tailwind CSS"],
    github: "https://github.com/kyomonik-beep/crypto-wallet-tracker",
    demo: "https://crypto-wallet-tracker-gamma.vercel.app/",
    emoji: "💰",
    gradient: "from-yellow-400 to-amber-300",
    features: [
      "Connect multiple wallet addresses",
      "Real-time price tracking",
      "Portfolio performance charts",
      "Transaction history",
      "Multi-chain support",
    ],
  },
  {
    id: 7,
    slug: "lyric-finder",
    title: "Lyric Finder",
    description:
      "A music lyrics search application that helps users find song lyrics quickly and easily.",
    longDescription:
      "A clean and simple lyrics search application. Search for any song to find its lyrics instantly. Features a minimal, distraction-free interface focused on readability.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    github: "https://github.com/kyomonik-beep/lyric-finder",
    demo: "https://lyric-finder-six.vercel.app/",
    emoji: "🎵",
    gradient: "from-purple-400 to-pink-300",
    features: [
      "Fast lyrics search",
      "Clean reading interface",
      "Save favorite lyrics",
      "Share lyrics with friends",
      "Dark mode support",
    ],
  },
  {
    id: 8,
    slug: "nft-gallery",
    title: "NFT Gallery",
    description:
      "A beautiful NFT gallery to display and showcase digital collectibles from various blockchain networks.",
    longDescription:
      "An elegant NFT gallery application that connects to wallet addresses to display digital collectibles. Features grid and list views, filtering options, and detailed NFT information.",
    tech: ["Next.js", "TypeScript", "Ethers.js", "Tailwind CSS"],
    github: "https://github.com/kyomonik-beep/nft-gallery",
    demo: "https://nft-gallery-kyomonik.vercel.app/",
    emoji: "🖼️",
    gradient: "from-indigo-400 to-violet-300",
    features: [
      "Connect Web3 wallets",
      "Display NFT collections",
      "Grid and list view modes",
      "NFT metadata display",
      "Multi-chain support",
    ],
  },
  {
    id: 9,
    slug: "app-directory",
    title: "App Directory",
    description:
      "A curated directory of applications and tools, organized by category for easy discovery.",
    longDescription:
      "A well-organized application directory that helps users discover new tools and applications. Features categories, search functionality, and detailed app information.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "MDX"],
    github: "https://github.com/kyomonik-beep/app-directory",
    emoji: "📱",
    gradient: "from-sky-400 to-blue-300",
    features: [
      "Browse apps by category",
      "Search functionality",
      "Detailed app information",
      "User reviews and ratings",
      "Submit new apps",
    ],
  },
  {
    id: 10,
    slug: "blog",
    title: "Blog Platform",
    description:
      "A modern blog platform with MDX support, syntax highlighting, and a beautiful reading experience.",
    longDescription:
      "A feature-rich blog platform built with Next.js and MDX. Supports syntax-highlighted code blocks, embedded components, and optimized SEO for content creators.",
    tech: ["Next.js", "TypeScript", "MDX", "Tailwind CSS"],
    github: "https://github.com/kyomonik-beep/blog",
    emoji: "📝",
    gradient: "from-slate-400 to-gray-300",
    features: [
      "MDX content support",
      "Syntax highlighting",
      "SEO optimized",
      "RSS feed generation",
      "Reading time estimates",
    ],
  },
  {
    id: 11,
    slug: "image-gallery",
    title: "Image Gallery",
    description:
      "A beautiful image gallery with masonry layout, lightbox view, and optimized image loading.",
    longDescription:
      "An elegant image gallery application with a responsive masonry layout. Features lazy loading, lightbox view, and optimized image delivery for a smooth user experience.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Cloudinary"],
    github: "https://github.com/kyomonik-beep/image-gallery",
    emoji: "📷",
    gradient: "from-rose-400 to-pink-300",
    features: [
      "Responsive masonry layout",
      "Lightbox image view",
      "Lazy loading optimization",
      "Album organization",
      "Fullscreen slideshow",
    ],
  },
  {
    id: 12,
    slug: "magic-portfolio",
    title: "Magic Portfolio",
    description:
      "A stunning portfolio template with animations and creative layouts to showcase your work.",
    longDescription:
      "A beautifully designed portfolio template with smooth animations and creative layouts. Perfect for developers, designers, and creatives to showcase their projects and skills.",
    tech: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS"],
    github: "https://github.com/kyomonik-beep/magic-portfolio",
    emoji: "✨",
    gradient: "from-fuchsia-400 to-purple-300",
    features: [
      "Smooth scroll animations",
      "Creative section layouts",
      "Project showcase",
      "Skills visualization",
      "Contact form integration",
    ],
  },
  {
    id: 13,
    slug: "nextjs-boilerplate",
    title: "Next.js Boilerplate",
    description:
      "A production-ready Next.js boilerplate with best practices, authentication, and database setup.",
    longDescription:
      "A comprehensive Next.js starter template with all the essentials for production applications. Includes authentication, database setup, testing, and CI/CD configuration.",
    tech: ["Next.js", "TypeScript", "Prisma", "NextAuth.js", "Tailwind CSS"],
    github: "https://github.com/kyomonik-beep/nextjs-boilerplate",
    emoji: "⚡",
    gradient: "from-cyan-400 to-teal-300",
    features: [
      "TypeScript configuration",
      "Authentication setup",
      "Database with Prisma",
      "Testing with Jest",
      "ESLint and Prettier",
    ],
  },
  {
    id: 14,
    slug: "documentation",
    title: "Documentation Site",
    description:
      "A clean and accessible documentation site template with search, navigation, and MDX support.",
    longDescription:
      "A documentation site template designed for developer-friendly documentation. Features full-text search, auto-generated navigation, and MDX for rich content.",
    tech: ["Next.js", "MDX", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/kyomonik-beep/documentation",
    emoji: "📚",
    gradient: "from-emerald-400 to-green-300",
    features: [
      "Full-text search",
      "Auto-generated navigation",
      "MDX content support",
      "Code block highlighting",
      "Version switching",
    ],
  },
  {
    id: 15,
    slug: "contentlayer",
    title: "Contentlayer Blog",
    description:
      "A blog powered by Contentlayer for type-safe content management with MDX support.",
    longDescription:
      "A blog platform using Contentlayer for content management. Provides type-safe content imports, MDX support, and optimized build performance for content-heavy sites.",
    tech: ["Next.js", "Contentlayer", "MDX", "TypeScript"],
    github: "https://github.com/kyomonik-beep/contentlayer",
    emoji: "📄",
    gradient: "from-amber-400 to-orange-300",
    features: [
      "Type-safe content",
      "MDX support",
      "Fast build times",
      "Automatic type generation",
      "Content validation",
    ],
  },
];

export const education: Education[] = [
  {
    id: 1,
    institution: "National University of Singapore",
    degree: "B.Sc. Information Technology",
    period: "2017 - 2021",
    description:
      "Top-ranked university in Asia. Dean's List recipient. Specialized in software engineering and artificial intelligence.",
    icon: "🎓",
    featured: true,
  },
  {
    id: 2,
    institution: "Professional Certifications",
    degree: "AI/ML Specializations",
    period: "2021 - 2023",
    description:
      "Deep Learning Specialization (deeplearning.ai), AWS Machine Learning Specialty, GCP Professional ML Engineer.",
    icon: "📜",
    featured: false,
  },
];

export const achievements: Achievement[] = [
  {
    id: 1,
    icon: "🥇",
    title: "Hackathon Champion",
    description: "1st place at regional AI hackathon",
  },
  {
    id: 2,
    icon: "🎖️",
    title: "Dean's List",
    description: "NUS Information Technology",
  },
  {
    id: 3,
    icon: "🚀",
    title: "0→1 SaaS Launch",
    description: "Led product to 1,000+ users",
  },
  {
    id: 4,
    icon: "📈",
    title: "10x Optimization",
    description: "8s → 800ms inference time",
  },
  {
    id: 5,
    icon: "🌟",
    title: "Open Source",
    description: "17+ repositories on GitHub",
  },
  {
    id: 6,
    icon: "🗣️",
    title: "Tech Speaker",
    description: "LLM & RAG design talks",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "Kyomonik's ability to translate complex AI concepts into production-ready systems is remarkable. They led our RAG implementation from research to deployment in just 8 weeks, and it's been running flawlessly ever since.",
    name: "David Chen",
    role: "CTO",
    company: "Tech Asia Singapore",
    initials: "DC",
  },
  {
    id: 2,
    quote:
      "Working with Kyomonik was an absolute pleasure. Their fullstack expertise combined with AI knowledge made them invaluable to our team. They have this rare ability to see the big picture while sweating the details.",
    name: "Sarah Tan",
    role: "Senior Engineer",
    company: "Digital Solutions SG",
    initials: "ST",
  },
  {
    id: 3,
    quote:
      "Kyomonik delivered our AI-powered analytics platform ahead of schedule and exceeded all expectations. Their communication was excellent, and they proactively suggested improvements we hadn't even considered.",
    name: "Michael Wong",
    role: "Product Director",
    company: "StartupX Ventures",
    initials: "MW",
  },
];

export const volunteer: Volunteer[] = [
  {
    id: 1,
    title: "AI Literacy Workshop Facilitator",
    emoji: "📚",
    description:
      "Conducting free coding and AI workshops for underprivileged youth in Singapore.",
    tag: "Education",
    tagColor: "bg-blue text-white",
  },
  {
    id: 2,
    title: "Tech For Good Developer",
    emoji: "💚",
    description:
      "Building web tools and applications for local NGOs pro bono to support their digital transformation.",
    tag: "Social Impact",
    tagColor: "bg-accent text-white",
  },
  {
    id: 3,
    title: "NUS Student Mentor",
    emoji: "🎓",
    description:
      "Mentoring IT freshmen on career development, coursework, and navigating the tech industry.",
    tag: "Mentorship",
    tagColor: "bg-yellow text-fg",
  },
  {
    id: 4,
    title: "Hackathon Judge & Organizer",
    emoji: "🏆",
    description:
      "Evaluating projects and organizing university hackathons to foster innovation among students.",
    tag: "Community",
    tagColor: "bg-muted text-fg",
  },
];

export const socialLinks: SocialLink[] = [
  {
    name: "Email",
    href: "mailto:hello@kyomonik.dev",
    icon: "📧",
    username: "hello@kyomonik.dev",
  },
  {
    name: "GitHub",
    href: "https://github.com/kyomonik-beep",
    icon: "💻",
    username: "@kyomonik-beep",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/kyomonik",
    icon: "💼",
    username: "Kyomonik",
  },
  {
    name: "Twitter",
    href: "https://twitter.com/kyomonik",
    icon: "🐦",
    username: "@kyomonik",
  },
];

// Helper function to get project by slug
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

// Get featured projects (first 6)
export function getFeaturedProjects(): Project[] {
  return projects.slice(0, 6);
}
