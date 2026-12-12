import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Briefcase,
  Code2,
  Container,
  Database,
  GitBranch,
  Github,
  Linkedin,
  Rocket,
} from 'lucide-react';
import { Footer } from './Footer';

const profileImage = '/Av-DP.jpeg';

const focusAreas = [
  {
    id: 'java-spring',
    title: 'Java + Spring Boot',
    subtitle: 'Backend engineering and full-stack delivery',
    icon: Code2,
    accent: 'from-emerald-400 to-teal-500',
    description:
      'I completed Java Full Stack training at J-Spiders, Bhubaneswar, and applied that learning to a full-stack inventory management project.',
    details: [
      'Built Spring Boot REST APIs with Spring Data JPA and MySQL persistence.',
      'Worked across supplier and product management, stock updates, sales handling, and validation.',
      'Connected the backend with a React and TypeScript frontend.',
    ],
    tags: ['Java', 'Spring Boot', 'Spring Data JPA', 'REST APIs', 'MySQL', 'React'],
    link: 'https://github.com/AnjaliViswakarma-08/InventoryMS',
    linkLabel: 'Inventory Management System',
  },
  {
    id: 'aspnet',
    title: 'C# + ASP.NET',
    subtitle: 'BFSI workflow design and .NET training',
    icon: Database,
    accent: 'from-violet-400 to-indigo-500',
    description:
      'During TCS ILP training in Bangalore, I pursued the BFSI domain with a C# and ASP.NET technology stack.',
    details: [
      'Designed B-Loan Origination for banks and NBFCs to manage the end-to-end loan journey.',
      'Covered applications, document collection, KYC verification, review, approval or rejection, disbursement, and repayment.',
      'Focused on clear workflow stages and visibility throughout loan processing.',
    ],
    tags: ['C#', 'ASP.NET', 'SQL Server', 'BFSI', 'Loan Origination'],
    link: null,
    linkLabel: null,
  },
  {
    id: 'tools',
    title: 'Tools + Team Workflow',
    subtitle: 'Building, collaborating, and shipping',
    icon: GitBranch,
    accent: 'from-cyan-400 to-blue-500',
    description:
      'I use modern developer tools to move from an idea to a working application, collaborate through source control, and streamline day-to-day development.',
    details: [
      'Version control and collaboration with Git and GitHub.',
      'Development with Visual Studio Code and deployment workflows using Vercel and Netlify.',
      'AI-assisted development with GitHub Copilot, Claude, Codex, and Gemini.',
    ],
    tags: ['Git', 'GitHub', 'Vercel', 'Netlify', 'VS Code', 'Copilot', 'Claude', 'Codex', 'Gemini'],
    link: null,
    linkLabel: null,
  },
  {
    id: 'learning',
    title: 'Current + Upcoming Learning',
    subtitle: 'Growing toward production-ready systems',
    icon: Rocket,
    accent: 'from-amber-400 to-orange-500',
    description:
      'I am expanding my skills in distributed systems, containerization, automation, and cloud deployment to build and operate applications more reliably.',
    details: [
      'Caching with Redis and asynchronous messaging with RabbitMQ or Kafka.',
      'Docker containerization and GitHub Actions for CI/CD pipelines.',
      'Deployment practice on AWS EC2 and Azure Virtual Machines.',
    ],
    tags: ['Redis', 'RabbitMQ', 'Kafka', 'Docker', 'GitHub Actions', 'AWS EC2', 'Azure VMs'],
    link: null,
    linkLabel: null,
  },
];

const quickLinks = [
  {
    label: 'Portfolio',
    href: '/',
    icon: Briefcase,
    className: 'bg-white text-gray-950 hover:bg-emerald-100',
  },
  {
    label: 'Resume',
    href: 'https://resume.anjali.tech',
    icon: ArrowUpRight,
    className: 'border border-white/20 text-white hover:bg-white/10',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/anjaliviswakarma08/',
    icon: Linkedin,
    className: 'border border-white/20 text-white hover:bg-white/10',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/AnjaliViswakarma-08',
    icon: Github,
    className: 'border border-white/20 text-white hover:bg-white/10',
  },
];

export function PresentMe() {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <main className="relative min-h-screen overflow-hidden bg-[#080b12] text-white selection:bg-emerald-400/30">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={reduceMotion ? undefined : { x: [0, 30, 0], y: [0, -25, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl"
        />
        <motion.div
          animate={reduceMotion ? undefined : { x: [0, -25, 0], y: [0, 30, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-36 top-[30rem] h-[28rem] w-[28rem] rounded-full bg-blue-500/10 blur-3xl"
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-24 pt-6 sm:px-8">
        <header className="mb-10 flex items-center justify-between">
          <a href="/" className="text-sm font-bold tracking-[0.2em] text-white/80">
            ANJALI.V
          </a>
          <nav className="flex items-center gap-5 text-sm text-gray-300">
            <a href="#java-spring" className="hidden transition hover:text-emerald-300 sm:inline">
              Expertise
            </a>
            <a href="/knowme" className="transition hover:text-emerald-300">
              Raw JSON
            </a>
          </nav>
        </header>

        <motion.section
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-20"
          style={{ perspective: 1600 }}
        >
          <motion.div
            whileHover={reduceMotion ? undefined : { rotateX: 1.5, rotateY: -1.5, y: -4 }}
            transition={{ type: 'spring', stiffness: 160, damping: 20 }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative grid w-full overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] shadow-[0_35px_120px_-45px_rgba(16,185,129,0.3)] backdrop-blur-xl lg:grid-cols-[minmax(280px,0.8fr)_1.6fr]"
          >
            <div className="relative min-h-[340px] overflow-hidden sm:min-h-[420px]">
              <img
                src={profileImage}
                alt="Anjali Viswakarma"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080b12] via-[#080b12]/10 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#080b12]/10 lg:to-[#080b12]/40" />
              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/15 bg-black/35 px-3 py-1.5 text-xs font-medium text-white/90 backdrop-blur-md">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                Open to building what matters
              </div>
            </div>

            <div className="relative flex flex-col justify-center p-7 sm:p-10 lg:p-12">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-emerald-300">
                Software Development Engineer
              </p>
              <h1 className="mb-2 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
                Anjali <span className="text-emerald-300">Viswakarma</span>
              </h1>
              <p className="mb-5 text-lg font-semibold text-emerald-200 sm:text-xl">
                Assistant System Engineer at TCS
              </p>
              <p className="max-w-3xl text-base leading-7 text-gray-300 sm:text-lg">
                Focused on Java Spring Boot and C# ASP.NET development, with project
                experience across full-stack applications and BFSI workflows.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                {quickLinks.map((link) => {
                  const Icon = link.icon;
                  const isExternal = link.href.startsWith('http');
                  return (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      whileHover={reduceMotion ? undefined : { y: -3, scale: 1.03 }}
                      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                      className={`inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${link.className}`}
                    >
                      <Icon size={17} />
                      {link.label}
                      {isExternal && <ArrowUpRight size={14} className="opacity-60" />}
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </motion.section>

        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300">
              What I build · How I work · What I’m learning
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              A developer in <span className="text-white/50">four dimensions.</span>
            </h2>
          </div>
          <a
            href="#java-spring"
            className="inline-flex w-fit items-center gap-2 text-sm text-gray-300 transition hover:text-emerald-300"
          >
            Explore my work <ArrowDown size={16} />
          </a>
        </div>

        <div className="grid gap-5 lg:grid-cols-2" style={{ perspective: 1400 }}>
          {focusAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <motion.section
                key={area.id}
                id={area.id}
                initial={reduceMotion ? false : { opacity: 0, y: 32, rotateX: 4 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: (index % 2) * 0.08 }}
                whileHover={
                  reduceMotion ? undefined : { y: -7, rotateX: 1.2, rotateY: -0.8 }
                }
                style={{ transformStyle: 'preserve-3d' }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] p-6 shadow-[0_25px_70px_-45px_rgba(0,0,0,0.9)] backdrop-blur-lg transition-colors hover:border-white/20 sm:p-8"
              >
                <div
                  className={`pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full bg-gradient-to-br ${area.accent} opacity-[0.09] blur-2xl transition-opacity group-hover:opacity-20`}
                />
                <div className="relative" style={{ transform: 'translateZ(20px)' }}>
                  <div className="mb-7 flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className={`rounded-2xl bg-gradient-to-br ${area.accent} p-3 text-gray-950 shadow-lg`}>
                        <Icon size={23} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold sm:text-2xl">{area.title}</h3>
                      </div>
                    </div>
                  </div>

                  <p className="mb-4 text-sm font-medium text-emerald-200/90">
                    {area.subtitle}
                  </p>
                  <p className="mb-6 text-sm leading-7 text-gray-300">
                    {area.description}
                  </p>

                  <ul className="mb-7 space-y-3">
                    {area.details.map((detail) => (
                      <li key={detail} className="flex gap-3 text-sm leading-6 text-gray-300">
                        <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r ${area.accent}`} />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mb-6 flex flex-wrap gap-2">
                    {area.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {area.link && area.linkLabel && (
                    <a
                      href={area.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 transition hover:text-emerald-200"
                    >
                      {area.linkLabel} <ArrowUpRight size={15} />
                    </a>
                  )}
                  {index === 3 && (
                    <div className="mt-1 flex items-center gap-2 text-xs text-gray-500">
                      <Container size={15} />
                      Learning roadmap
                    </div>
                  )}
                  {index === 2 && (
                    <div className="mt-1 flex items-center gap-2 text-xs text-gray-500">
                      <GitBranch size={15} />
                      Developer toolkit
                    </div>
                  )}
                </div>
              </motion.section>
            );
          })}
        </div>

      </div>
      </main>
      <Footer isDark={true} className="!bg-[#080b12] !border-white/10" />
    </>
  );
}
