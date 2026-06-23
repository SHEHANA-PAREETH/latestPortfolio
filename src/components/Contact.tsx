import { motion } from 'framer-motion'
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from 'react-icons/hi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { personalInfo } from '../data/portfolio'
import SectionHeading from './SectionHeading'

const contactMethods = [
  {
    icon: HiOutlineMail,
    label: 'Email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
  {
    icon: HiOutlinePhone,
    label: 'Phone',
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone.replace(/\s/g, '')}`,
  },
  {
    icon: HiOutlineLocationMarker,
    label: 'Location',
    value: personalInfo.location,
    href: null,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28 mesh-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Contact"
          title="Let's Work Together"
          subtitle="Open to full-time roles, freelance projects, and collaborations"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-2xl p-8 sm:p-12 mt-12 text-center max-w-3xl mx-auto"
        >
          <p className="text-text-secondary text-lg mb-8 leading-relaxed">
            I'm currently based in Dubai and open to exciting opportunities. Whether you
            have a project in mind or just want to connect, I'd love to hear from you.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            {contactMethods.map((method) => (
              <div key={method.label} className="p-4 rounded-xl bg-white/[0.02]">
                <method.icon className="mx-auto text-accent mb-2" size={22} />
                <p className="text-xs text-text-muted mb-1">{method.label}</p>
                {method.href ? (
                  <a
                    href={method.href}
                    className="text-sm text-text-primary hover:text-accent transition-colors"
                  >
                    {method.value}
                  </a>
                ) : (
                  <p className="text-sm text-text-primary">{method.value}</p>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={`mailto:${personalInfo.email}`}
              className="px-8 py-3 bg-accent text-surface font-semibold rounded-xl hover:bg-accent/90 transition-all hover:shadow-lg hover:shadow-accent/25"
            >
              Send Email
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 glass-card font-semibold rounded-xl hover:border-accent/50 transition-all flex items-center gap-2"
            >
              <FaLinkedin />
              LinkedIn
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 glass-card font-semibold rounded-xl hover:border-accent/50 transition-all flex items-center gap-2"
            >
              <FaGithub />
              GitHub
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
