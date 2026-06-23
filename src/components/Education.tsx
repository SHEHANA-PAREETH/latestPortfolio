import { motion } from 'framer-motion'
import { HiOutlineAcademicCap } from 'react-icons/hi'
import { education } from '../data/portfolio'
import SectionHeading from './SectionHeading'

export default function Education() {
  return (
    <section id="education" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Education"
          title="Academic Background"
          subtitle="Foundation in engineering and modern web development"
        />

        <div className="grid md:grid-cols-2 gap-6 mt-12">
          {education.map((item, index) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-2xl p-6 hover:border-accent/30 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-accent-secondary/10 text-accent-secondary shrink-0">
                  <HiOutlineAcademicCap size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">{item.degree}</h3>
                  <p className="text-text-secondary text-sm mb-2">{item.institution}</p>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-mono text-accent bg-accent/10 px-2 py-1 rounded">
                      {item.period}
                    </span>
                    <span className="text-xs text-text-muted">{item.details}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
