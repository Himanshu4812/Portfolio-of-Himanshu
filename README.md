# Himanshu Kumar — Full Stack Developer Portfolio

A modern, futuristic portfolio showcasing my work as a MERN Full Stack Developer. Built with React, TypeScript and Vite, featuring a cyberpunk-inspired design, smooth Framer Motion animations and a terminal-style contact form.

Live: [portfolioofhimanshu.vercel.app](https://portfolioofhimanshu.vercel.app/)

## Features

- **Futuristic UI**: Cyberpunk theme with neon accents, grid patterns and terminal aesthetics
- **Responsive**: Mobile navigation and layouts tuned for every breakpoint
- **Motion**: Framer Motion transitions, scroll reveals and micro-interactions
- **Accessible**: Keyboard skip link, focus-visible styles, ARIA labels, reduced-motion support
- **Contact form**: EmailJS-powered with honeypot spam protection and best-effort auto-reply
- **Performance**: Route-level lazy loading, local optimized project thumbnails, Vite production build
- **Type-safe**: Strict TypeScript throughout

## Tech Stack

### Frontend
- **React 19** — modern React with concurrent features
- **TypeScript** — type-safe JavaScript
- **Vite 6** — build tool and dev server
- **Tailwind CSS 3** — utility-first styling
- **Framer Motion** — animation library
- **Lucide React** — icon toolkit
- **react-simple-typewriter** — hero typewriter effect

### Services & Tooling
- **EmailJS** — client-side contact form delivery
- **ESLint** — linting
- **PostCSS** — CSS processing
- **Vercel** — deployment platform

## Project Structure

```
portfolio/
├── public/
│   ├── projects/             # Optimized project thumbnails
│   ├── favicon.svg
│   ├── og.png                # Open Graph share image (1200x630)
│   ├── resume.pdf
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── Hero.tsx          # Landing section with typewriter effect
│   │   ├── About.tsx         # Personal information section
│   │   ├── Experience.tsx    # Work experience timeline
│   │   ├── Projects.tsx      # Featured projects showcase
│   │   ├── TechStack.tsx     # Technology skills display
│   │   ├── Contact.tsx       # Contact form with EmailJS
│   │   ├── Navbar.tsx        # Responsive navigation
│   │   ├── Footer.tsx        # Footer with social links
│   │   ├── CustomCursor.tsx  # Interactive cursor animation
│   │   └── EasterEgg.tsx     # Hidden interactive feature
│   ├── App.tsx               # Main application component
│   ├── main.tsx              # Application entry point
│   ├── index.css             # Global styles and Tailwind imports
│   └── vite-env.d.ts         # Vite type definitions
├── index.html                # HTML template + SEO/Open Graph meta
├── package.json              # Dependencies and scripts
├── vite.config.ts            # Vite configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── postcss.config.js         # PostCSS configuration
├── tsconfig.json             # TypeScript configuration
├── tsconfig.strict.json      # Strict type-check config
├── eslint.config.js          # ESLint configuration
├── netlify.toml              # Optional Netlify deploy config
├── .env.example              # Required environment variables
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Himanshu4812/Portfolio-of-Himanshu.git
   cd Portfolio-of-Himanshu
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**

   Copy `.env.example` to `.env` and add your EmailJS credentials:
   ```bash
   cp .env.example .env
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

   Open `http://localhost:5173`.

## Available Scripts

- `npm run dev` — start the dev server with hot reload
- `npm run build` — production build to `dist/`
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint
- `npm run tsc:strict` — run strict TypeScript checks

## Environment Variables

The contact form requires the following variables (see `.env.example`):

```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_contact_template_id
VITE_EMAILJS_AUTO_REPLY_TEMPLATE_ID=your_auto_reply_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Add the same variables in your hosting provider before deploying.

## Deployment

The site is deployed on **Vercel** at
[portfolioofhimanshu.vercel.app](https://portfolioofhimanshu.vercel.app/).

- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Node Version**: 18+

A `netlify.toml` is included if you prefer Netlify, but the canonical URL and SEO metadata target the Vercel deployment.

## License

This project is proprietary and shared for portfolio/demonstration purposes. Please do not reuse the design or content without permission.

## Contact

**Himanshu Kumar**
- **Email**: himanshu91090@gmail.com
- **LinkedIn**: https://www.linkedin.com/in/himanshu4812/
- **GitHub**: https://github.com/Himanshu4812
- **Portfolio**: https://portfolioofhimanshu.vercel.app/
