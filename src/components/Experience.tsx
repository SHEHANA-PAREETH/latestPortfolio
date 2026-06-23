import { motion } from 'framer-motion'
import { HiOutlineBriefcase } from 'react-icons/hi'
import { experience } from '../data/portfolio'
import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Experience"
          title="Professional Journey"
          subtitle="Building impactful solutions at scale"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-2xl p-6 sm:p-8 mt-12 border-l-4 border-l-accent"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-8">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-accent/10 text-accent shrink-0">
                <HiOutlineBriefcase size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold">{experience.company}</h3>
                <p className="text-accent font-medium">MERN Stack Developer</p>
              </div>
            </div>
            <span className="text-sm text-text-muted font-mono bg-white/5 px-3 py-1.5 rounded-lg self-start">
              {experience.period}
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {experience.highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="p-5 rounded-xl bg-white/[0.02] border border-border hover:border-accent/20 transition-colors"
              >
                <h4 className="font-semibold text-text-primary mb-2">{item.title}</h4>
                <p className="text-sm text-text-muted leading-relaxed mb-3">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-xs text-accent bg-accent/10 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-border">
            <h4 className="text-sm font-semibold text-text-secondary mb-4 uppercase tracking-wider">
              Additional Achievements
            </h4>
            <ul className="grid sm:grid-cols-2 gap-3">
              {experience.additionalAchievements.map((achievement) => (
                <li
                  key={achievement}
                  className="flex items-start gap-2 text-sm text-text-muted"
                >
                  <span className="text-accent mt-1 shrink-0">▸</span>
                  {achievement}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
