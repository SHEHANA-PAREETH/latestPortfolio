import { motion } from 'framer-motion'
import { personalInfo } from '../data/portfolio'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="About Me"
          title="Crafting Digital Solutions"
          subtitle="Passionate about building products that make a difference"
        />

        <div className="grid lg:grid-cols-5 gap-8 mt-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="glass-card rounded-2xl p-8 h-full flex flex-col justify-center">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent to-accent-secondary flex items-center justify-center text-3xl font-bold text-white mb-6">
                SP
              </div>
              <h3 className="text-xl font-bold mb-2">{personalInfo.name}</h3>
              <p className="text-accent font-medium mb-4">{personalInfo.title}</p>
              <p className="text-text-muted text-sm leading-relaxed">
                Based in {personalInfo.location}, I specialize in full-stack development
                with a focus on MERN stack technologies, AI integration, and workflow
                automation.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="glass-card rounded-2xl p-8 h-full">
              <p className="text-text-secondary leading-relaxed text-lg mb-6">
                {personalInfo.summary}
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  'Scalable Web Applications',
                  'AI-Powered Platforms',
                  'RESTful API Development',
                  'Workflow Automation',
                  'WordPress Plugin Development',
                  'Cloud Deployment & CI/CD',
                  'Agile Development Practices',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                    <span className="text-text-secondary text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
