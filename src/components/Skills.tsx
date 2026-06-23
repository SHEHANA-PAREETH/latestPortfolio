import { motion } from 'framer-motion'
import { skills } from '../data/portfolio'
import SectionHeading from './SectionHeading'

const skillCategories = [
  { title: 'Languages', items: skills.languages, color: 'text-cyan-400' },
  { title: 'Frontend', items: skills.frontend, color: 'text-blue-400' },
  { title: 'Backend', items: skills.backend, color: 'text-violet-400' },
  { title: 'Databases', items: skills.databases, color: 'text-emerald-400' },
  { title: 'Cloud & DevOps', items: skills.cloud, color: 'text-orange-400' },
  { title: 'Automation & AI', items: skills.automation, color: 'text-pink-400' },
  { title: 'Tools', items: skills.tools, color: 'text-amber-400' },
  { title: 'Working Knowledge', items: skills.workingKnowledge, color: 'text-slate-400' },
  { title: 'Core Concepts', items: skills.concepts, color: 'text-rose-400' },
]

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28 mesh-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Skills"
          title="Technical Expertise"
          subtitle="Technologies and tools I work with daily"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="glass-card rounded-xl p-5 hover:border-accent/30 transition-all group"
            >
              <h3 className={`text-sm font-semibold mb-3 ${category.color}`}>
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 text-xs bg-white/5 text-text-secondary rounded-md group-hover:bg-white/10 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
