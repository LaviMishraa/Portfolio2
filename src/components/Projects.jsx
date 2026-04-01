import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { ExternalLink, Github, TrendingUp, Layers, Cloud } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'Expense Tracker',
    subtitle: 'MERN Stack Application',
    problem: 'Individuals struggling to manage finances and visualise spending patterns — leading to poor financial planning and overspending.',
    description: 'Built a full-stack personal finance dashboard that enables users to log, categorise, and visualise all their transactions in real time. Focused on making financial data actionable through clean, interactive charts.',
    tech: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Chart.js', 'Tailwind CSS'],
    impact: [
      'Visualised spending patterns with interactive charts for actionable financial insights',
      'Improved user decision-making through categorised expense analysis dashboard',
      'Enhanced data clarity with real-time balance and transaction overview',
    ],
    live: 'https://express-track.vercel.app/',
    github: 'https://github.com/LaviMishraa/express-track',
    icon: TrendingUp,
    color: '#00D4FF',
    tag: 'Full Stack',
  },
  {
    id: 2,
    title: 'Cloud-Native DevOps Pipeline',
    subtitle: 'Full-Stack + CI/CD Infrastructure',
    problem: 'Modern apps face deployment inconsistency, manual release overhead, and poor environment parity — causing slow, error-prone delivery cycles.',
    description: 'Architected and deployed a cloud-native full-stack application with Docker containerisation and automated CI/CD pipelines. Demonstrates production-grade DevOps practices including automated build, test, and deployment workflows.',
    tech: ['Node.js', 'Express', 'MongoDB', 'Docker', 'CI/CD', 'Render', 'Vercel'],
    impact: [
      'Automated application deployment via CI/CD pipelines — eliminated manual deployment overhead',
      'Ensured environment consistency across dev and production through containerisation',
      'Improved deployment reliability and scalability of the application infrastructure',
    ],
    live: 'https://cloud-devops-project.vercel.app/',
    github: 'https://github.com/LaviMishraa/cloud-devops-project',
    icon: Cloud,
    color: '#7C3AED',
    tag: 'DevOps',
  },
]

export default function Projects() {
  const { ref, inView } = useInView(0.1)
  const [hovered, setHovered] = useState(null)

  return (
    <section id="projects" ref={ref} className="relative py-28">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="w-8 h-px bg-accent" />
          <span className="font-dm text-accent text-sm uppercase tracking-widest">Projects</span>
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-syne font-bold text-4xl md:text-5xl text-white"
          >
            Things I've <span className="gradient-text">Built</span>
          </motion.h2>
          <motion.a
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            href="https://github.com/LaviMishraa"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-dm text-sm text-white/40 hover:text-accent transition-colors"
          >
            <Github size={15} /> View all on GitHub
          </motion.a>
        </div>

        <div className="space-y-6">
          {projects.map((project, i) => {
            const Icon = project.icon
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                onHoverStart={() => setHovered(project.id)}
                onHoverEnd={() => setHovered(null)}
                className="group glass rounded-2xl p-6 md:p-8 border border-white/5 hover:border-white/10 transition-all duration-300"
                style={{
                  boxShadow: hovered === project.id ? `0 0 40px ${project.color}12` : 'none',
                }}
              >
                <div className="grid md:grid-cols-5 gap-6 md:gap-8">
                  {/* Left info */}
                  <div className="md:col-span-3">
                    <div className="flex items-start gap-4 mb-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border"
                        style={{ background: `${project.color}15`, borderColor: `${project.color}30` }}
                      >
                        <Icon size={20} style={{ color: project.color }} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-0.5">
                          <span
                            className="px-2 py-0.5 rounded text-xs font-dm font-medium"
                            style={{ background: `${project.color}20`, color: project.color }}
                          >
                            {project.tag}
                          </span>
                        </div>
                        <h3 className="font-syne font-bold text-white text-xl">{project.title}</h3>
                        <p className="font-dm text-white/30 text-sm">{project.subtitle}</p>
                      </div>
                    </div>

                    <p className="font-dm text-white/50 text-sm leading-relaxed mb-4">
                      <span className="text-white/70 font-medium">Problem: </span>
                      {project.problem}
                    </p>

                    <p className="font-dm text-white/60 text-sm leading-relaxed mb-5">
                      {project.description}
                    </p>

                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-lg text-xs font-dm bg-white/5 text-white/50 border border-white/8"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right impact */}
                  <div className="md:col-span-2 flex flex-col justify-between">
                    <div>
                      <p className="font-dm text-xs text-white/30 uppercase tracking-widest mb-3">Impact</p>
                      <ul className="space-y-2.5">
                        {project.impact.map((point, j) => (
                          <li key={j} className="flex items-start gap-2.5">
                            <span
                              className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                              style={{ background: project.color }}
                            />
                            <span className="font-dm text-white/55 text-sm leading-relaxed">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Links */}
                    <div className="flex gap-3 mt-6">
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-dm transition-all duration-200 border"
                        style={{
                          background: `${project.color}15`,
                          borderColor: `${project.color}30`,
                          color: project.color,
                        }}
                      >
                        <ExternalLink size={14} />
                        Live Demo
                      </a>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-dm text-white/50 border border-white/10 hover:border-white/20 hover:text-white/80 transition-all duration-200"
                      >
                        <Github size={14} />
                        Code
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
