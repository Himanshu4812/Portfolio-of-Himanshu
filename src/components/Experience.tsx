import { motion } from 'framer-motion';

type Role = {
  title: string;
  org: string;
  location?: string;
  period?: string;
  points: string[];
};

const roles: Role[] = [
  {
    title: 'AI Intern',
    org: 'Shrameco Pvt. Ltd.',
    location: 'Remote',
    period: 'May 2026 – Nov 2026',
    points: [
      'Owned the LinkedIn publishing module of Shrameco Auto Studio (Next.js 14, TypeScript, MongoDB), shipping text, image, article and PDF-document posts via LinkedIn’s Posts, Images and Documents APIs; debugged live failures including a 426 sunset-version error, a 422 schema error and S3 upload 400s, and added document-readiness polling before posting.',
      'Fixed scheduled posts not publishing when users went offline by moving scheduling server-side: schedules stored in MongoDB and a secured endpoint triggered every 5 minutes by cron-job.org publishes due posts and leaves the rest queued for the next cycle.',
      'Made scheduling reliable with atomic post claiming (fixed a duplicate-publish race), retry with 5/15/60-minute backoff, and SENT status only after LinkedIn confirms a post URL.',
      'Optimized MongoDB schedule retrieval, reducing query response time from ∼32s to under 0.5s by excluding multi-megabyte inline Base64 media from list queries and using Blob-backed media storage.',
      'Secured the OAuth flow with AES-256-GCM token encryption, refresh-token rotation with 401/403 retry handling and per-user rate limiting (10 posts/minute).',
      'Built a PDF and AI content pipeline using pdf-lib, magic-byte image detection to prevent crashes on mislabelled files, JSON schema validation with retries and deterministic fallbacks on a background job registry, with the renderer layer separated from the publishing transport.',
    ],
  },
  {
    title: 'Open Source Contributor',
    org: 'Code Social / Elite Coders',
    period: 'Dec 2025 – Feb 2026',
    points: [
      'Contributed 7+ merged pull requests across multiple projects, improving frontend performance and backend reliability',
      'Enhanced UI responsiveness and accessibility, improving user experience and consistency.',
      'Resolved TypeScript and build issues, improving development stability and reducing errors',
      'Collaborated via code reviews and issue tracking to ensure maintainable, production-ready code',
    ],
  },
  {
    title: 'Frontend Developer Intern',
    org: 'ApexPlanet Software Pvt Ltd',
    period: 'May 2025 – Jul 2025',
    points: [
      'Built Math Quiz App using OpenTDB API.',
      'Developed frontend UI and integrated RESTful APIs.',
      'Collaborated with the team to ensure responsive and clean design.',
    ],
  },
  {
    title: 'Full Stack Developer Intern',
    org: 'Unified Mentor Pvt Ltd',
    period: 'Apr 2025 – Jun 2025',
    points: [
      'Developed full-stack features using React, Node.js, and Express, improving application usability.',
      'Designed and integrated RESTful APIs following API-first architecture principles and third-party services, streamlining backend data flow',
      'Integrated backend with MongoDB for efficient data storage and retrieval',
      'Built scalable backend modules and gained experience in production-like environments',
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold font-mono text-white mb-12 flex items-center gap-4">
          <span className="text-neon-cyan">04.</span> Experience
          <div className="h-[1px] bg-gray-800 flex-1"></div>
        </h2>

        <div className="relative border-l border-gray-800 ml-3 md:ml-6 space-y-6">
          {roles.map((role, index) => (
            <motion.div
              key={role.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="ml-8 relative"
            >
              {/* Glowing Dot */}
              <span className="absolute -left-[41px] top-6 w-4 h-4 rounded-full bg-neon-green shadow-neon-green"></span>

              <div className="bg-dark-card p-6 rounded-lg border border-gray-800 hover:border-neon-green transition-colors group">
                <div className="flex flex-wrap justify-between items-start gap-x-4 gap-y-1 mb-1">
                  <h3 className="text-xl font-bold text-white">{role.title}</h3>
                  {role.period && (
                    <span className="font-mono text-xs text-gray-500 whitespace-nowrap mt-1">{role.period}</span>
                  )}
                </div>
                <h4 className="text-neon-cyan font-mono text-sm mb-4">
                  {role.org}
                  {role.location && <span className="text-gray-500"> · {role.location}</span>}
                </h4>
                <ul className="space-y-2 text-gray-400 text-sm">
                  {role.points.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="text-neon-green mt-1" aria-hidden="true">▹</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
