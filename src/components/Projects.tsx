import { motion } from 'framer-motion'
import { projects } from '../data/portfolio'
import SectionHeading from './SectionHeading'

export default function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-28 mesh-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Projects"
          title="Personal Projects"
          subtitle="Built during my MERN stack learning journey"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card rounded-2xl overflow-hidden group hover:border-accent/30 transition-all hover:-translate-y-1"
            >
              <div
                className={`h-32 bg-gradient-to-br ${project.gradient} flex items-center justify-center text-5xl`}
              >
                {project.icon}
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold mb-2 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-xs bg-white/5 text-text-secondary rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
