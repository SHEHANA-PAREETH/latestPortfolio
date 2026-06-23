import { motion } from 'framer-motion'
import { HiOutlineMail, HiOutlineLocationMarker } from 'react-icons/hi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { personalInfo, stats } from '../data/portfolio'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' as const },
  }),
}

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center mesh-bg">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-secondary/10 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm text-accent mb-6"
            >
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              Available for opportunities
            </motion.div>

            <motion.p
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-text-secondary text-lg mb-2"
            >
              Hello, I'm
            </motion.p>

            <motion.h1
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4"
            >
              <span className="gradient-text">{personalInfo.name}</span>
            </motion.h1>

            <motion.h2
              custom={3}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-xl sm:text-2xl text-text-secondary font-medium mb-6"
            >
              {personalInfo.title}
            </motion.h2>

            <motion.p
              custom={4}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-text-muted leading-relaxed max-w-xl mb-8"
            >
              Building scalable web applications, AI-powered platforms, and automation
              systems. Passionate about delivering high-performance, production-ready
              solutions.
            </motion.p>

            <motion.div
              custom={5}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex flex-wrap gap-4 mb-8"
            >
              <a
                href="#contact"
                className="px-6 py-3 bg-accent text-surface font-semibold rounded-xl hover:bg-accent/90 transition-all hover:shadow-lg hover:shadow-accent/25"
              >
                Get In Touch
              </a>
              <a
                href="#projects"
                className="px-6 py-3 glass-card text-text-primary font-semibold rounded-xl hover:border-accent/50 transition-all"
              >
                View Projects
              </a>
            </motion.div>

            <motion.div
              custom={6}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex flex-wrap items-center gap-4 text-sm text-text-muted"
            >
              <span className="flex items-center gap-1.5">
                <HiOutlineLocationMarker className="text-accent" />
                {personalInfo.location}
              </span>
              <span className="flex items-center gap-1.5">
                <HiOutlineMail className="text-accent" />
                {personalInfo.email}
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block"
          >
            <div className="relative">
              <div className="glass-card rounded-2xl p-8 border border-border">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="ml-2 text-xs text-text-muted font-mono">developer.ts</span>
                </div>
                <pre className="font-mono text-sm leading-relaxed">
                  <code>
                    <span className="text-accent-secondary">const</span>{' '}
                    <span className="text-accent">developer</span> = {'{'}
                    {'\n'}  name:{' '}
                    <span className="text-green-400">"{personalInfo.name}"</span>,
                    {'\n'}  role:{' '}
                    <span className="text-green-400">"MERN Stack Developer"</span>,
                    {'\n'}  location:{' '}
                    <span className="text-green-400">"Dubai, UAE"</span>,
                    {'\n'}  skills: [
                    {'\n'}    <span className="text-green-400">"React"</span>,{' '}
                    <span className="text-green-400">"Node.js"</span>,
                    {'\n'}    <span className="text-green-400">"MongoDB"</span>,{' '}
                    <span className="text-green-400">"FastAPI"</span>,
                    {'\n'}    <span className="text-green-400">"AI Integration"</span>
                    {'\n'}  ],
                    {'\n'}  available: <span className="text-accent">true</span>
                    {'\n'}
                    {'};'}
                  </code>
                </pre>
              </div>

              <div className="absolute -bottom-4 -right-4 flex gap-3">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 glass-card rounded-xl hover:border-accent/50 transition-all hover:-translate-y-1"
                  aria-label="GitHub"
                >
                  <FaGithub size={20} className="text-text-secondary" />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 glass-card rounded-xl hover:border-accent/50 transition-all hover:-translate-y-1"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin size={20} className="text-text-secondary" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-16"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card rounded-xl p-4 text-center hover:border-accent/30 transition-colors"
            >
              <div className="text-2xl sm:text-3xl font-bold gradient-text">{stat.value}</div>
              <div className="text-xs sm:text-sm text-text-muted mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
