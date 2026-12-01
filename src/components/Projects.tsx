import { motion } from 'framer-motion';
import { ExternalLink, Github, SquareTerminal } from 'lucide-react';

type Project = {
  title: string;
  description: string;
  tech: string[];
  live: string;
  github?: string;
  image: string;
};

const projects: Project[] = [
  {
    title: 'Social Media Studio',
    description: 'AI-powered brand content studio and social auto-publisher for LinkedIn, Instagram, X, Facebook and YouTube, with AI captions, brand templates, and resilient scheduled publishing.',
    tech: ['Next.js 14', 'TypeScript', 'MongoDB', 'Tailwind CSS', 'pdf-lib', 'Vercel Blob'],
    live: 'https://shrameco-automation-studio.vercel.app',
    image: '/projects/social_media_automation_studio.webp'
  },
  {
    title: 'QuizMaster AI App',
    description: 'An intelligent AI-powered quiz platform for teachers and students with anti-cheating and performance analytics.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'OpenRouter API', 'Context API'],
    live: 'https://quizmaster-ai-app.vercel.app/',
    github: 'https://github.com/Himanshu4812/QuizMaster-AI',
    image: '/projects/quizmaster.jpg'
  },
  {
    title: 'FitTrack Pro',
    description: 'Premium AI fitness tracking web app. Includes workout tracking, body metrics visualization, and AI-driven fitness advice.',
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Recharts', 'Gemini API'],
    live: 'https://fitnesstracker-b1lz.onrender.com',
    github: 'https://github.com/Himanshu4812/FitnessTracker',
    image: '/projects/fittrack.jpg'
  },
  {
    title: 'Taste of China Restaurant',
    description: 'A Modern Restaurant website for "Taste of China", located in Bhubaneswar to improve digital presence and customer engagement.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    live: 'https://taste-of-china-restaurant.onrender.com/',
    github: 'https://github.com/Himanshu4812/Taste_of_China_Restaurant',
    image: '/projects/tasteofchina.jpg'
  },
  {
    title: 'Abloom — Hiranmayi',
    description: 'A premium, cinematic landing page for an exclusive nature-centric villa community near Nashik, with scroll-driven animations, an interactive master plan, and validated enquiry flows.',
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'GSAP', 'Framer Motion'],
    live: 'https://abloom.netlify.app/',
    image: '/projects/abloom.webp'
  },
  {
    title: 'Zinnia — Hiranmayi',
    description: 'A 17-acre eco-luxury villa estate showcase near Trimbakeshwar, Nashik, featuring immersive motion, an interactive master plan, gallery, amenities and WhatsApp enquiry integration.',
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'GSAP', 'MongoDB'],
    live: 'https://hiranmayi-zinnia.netlify.app/',
    image: '/projects/zinnia.webp'
  },
  {
    title: 'Genial Eco-Villas',
    description: 'A cinematic, editorial showcase for Genial (Hiranmayi), a 250-acre eco-luxury township in the Western Ghats, with scroll-driven motion, a MongoDB CMS with static fallbacks, and an interactive Leaflet map.',
    tech: ['Next.js 15', 'React 19', 'TypeScript 5', 'Tailwind CSS 3', 'MongoDB 7', 'GSAP 3'],
    live: 'https://genial-hiranmayi.netlify.app/',
    image: '/projects/genial.webp'
  },
  {
    title: 'BARTI KLMP Platform',
    description: 'An institutional-grade landing platform for the Knowledge & Library Management Platform (KLMP) built for BARTI, Government of Maharashtra, designed to digitize and democratize access to Ambedkarite literature and public knowledge archives.',
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'shadcn/ui', 'Framer Motion'],
    live: 'https://barti-klmp-landing-page.vercel.app',
    github: 'https://github.com/Himanshu4812/Barti-KLMP-Landing-Page',
    image: '/projects/barti.webp'
  },
  {
    title: 'WanderTrails India',
    description: "A modern, responsive travel website showcasing India's most breathtaking offbeat destinations, with destination discovery, regional filters, and an interactive itinerary planner.",
    tech: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Supabase'],
    live: 'https://wandertrails-web.vercel.app/',
    github: 'https://github.com/Himanshu4812/WanderTrails',
    image: '/projects/wandertrails.jpg'
  },
  {
    title: 'Developer Portfolio',
    description: 'This cyberpunk-inspired portfolio: a fully responsive React + TypeScript site with a terminal aesthetic, smooth Framer Motion animations, and an EmailJS-powered contact form.',
    tech: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'EmailJS'],
    live: 'https://portfolioofhimanshu.vercel.app/',
    github: 'https://github.com/Himanshu4812/Portfolio-of-Himanshu',
    image: '/projects/portfolio.svg'
  },
  {
    title: 'GrowEasy CSV Importer',
    description: 'An enterprise-grade AI CSV ingestion pipeline that maps arbitrary CSV files into the GrowEasy CRM schema, with streaming SSE processing, virtualized 100k+ row tables, multi-provider AI fallback, and 78 automated tests.',
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'OpenRouter AI', 'TanStack Virtual', 'Tailwind CSS'],
    live: 'https://grow-easy-csv-importer-assignment.vercel.app',
    github: 'https://github.com/Himanshu4812/grow-easy-csv-importer',
    image: '/projects/groweasy.png'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold font-mono text-white mb-12 flex items-center gap-4">
          <span className="text-neon-cyan">03.</span> Featured Projects
          <div className="h-[1px] bg-gray-800 flex-1"></div>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (index % 3) * 0.1 }}
              className="group relative bg-dark-card rounded-xl overflow-hidden border border-gray-800 hover:border-neon-cyan transition-colors duration-300 flex flex-col"
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-neon-cyan/20 mix-blend-overlay group-hover:opacity-0 transition-opacity z-10"></div>
                <img 
                  src={project.image} 
                  alt={`${project.title} preview`} 
                  width={800}
                  height={450}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-neon-cyan transition-colors">{project.title}</h3>
                  <SquareTerminal className="text-gray-500" size={20} />
                </div>
                <p className="text-gray-400 text-sm mb-6 flex-1">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t) => (
                    <span key={t} className="text-xs font-mono text-neon-green bg-neon-green/10 px-2 py-1 rounded">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 mt-auto">
                  {project.github && (
                    <a
                      href={project.github}
                      aria-label={`${project.title} source code on GitHub`}
                      className="text-gray-400 hover:text-white transition-colors"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Github size={20} aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={project.live}
                    aria-label={`${project.title} live demo`}
                    className="text-gray-400 hover:text-neon-cyan transition-colors"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ExternalLink size={20} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
