import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const categories = [
  {
    label: 'Frontend',
    color: '#00D4FF',
    skills: [
      { name: 'React.js', level: 85 },
      { name: 'JavaScript', level: 88 },
      { name: 'Next.js', level: 72 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'HTML / CSS', level: 92 },
    ],
  },
  {
    label: 'Backend & APIs',
    color: '#7C3AED',
    skills: [
      { name: 'Java (Spring Boot)', level: 82 },
      { name: 'Node.js', level: 80 },
      { name: 'REST APIs', level: 88 },
      { name: 'MongoDB', level: 78 },
      { name: 'MySQL', level: 75 },
    ],
  },
  {
    label: 'DevOps & Tools',
    color: '#10B981',
    skills: [
      { name: 'Docker', level: 75 },
      { name: 'CI/CD Pipelines', level: 72 },
      { name: 'Git & GitHub', level: 90 },
      { name: 'Linux', level: 70 },
      { name: 'Figma', level: 65 },
    ],
  },
]

const techBadges = [
  'React.js', 'Next.js', 'JavaScript', 'Java', 'Spring Boot', 'Node.js',
  'Express.js', 'MongoDB', 'MySQL', 'REST APIs', 'Docker', 'CI/CD',
  'Git', 'Linux', 'Tailwind CSS', 'HTML5', 'CSS3', 'Figma',
  'Vercel', 'Render', 'MERN Stack', 'DSA', 'System Design',
]

export default function Skills() {
  const { ref, inView } = useInView(0.1)
  const [activeCategory, setActiveCategory] = useState(0)

  return (
    <section id="skills" ref={ref} className="relative py-28 dot-bg">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="w-8 h-px bg-accent" />
          <span className="font-dm text-accent text-sm uppercase tracking-widest">Skills</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-syne font-bold text-4xl md:text-5xl text-white mb-12"
        >
          My Tech <span className="gradient-text">Arsenal</span>
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — Category tabs + bars */}
          <div>
            {/* Tab switcher */}
            <div className="flex gap-2 mb-8 flex-wrap">
              {categories.map(({ label, color }, i) => (
                <button
                  key={label}
                  onClick={() => setActiveCategory(i)}
                  className={`px-4 py-1.5 rounded-full font-dm text-sm transition-all duration-200 border ${
                    activeCategory === i
                      ? 'text-bg font-medium border-transparent'
                      : 'text-white/40 border-white/10 hover:border-white/20'
                  }`}
                  style={activeCategory === i ? { background: color, borderColor: color } : {}}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Skill bars */}
            <div className="space-y-5">
              {categories[activeCategory].skills.map(({ name, level }, i) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-dm text-sm text-white/80">{name}</span>
                    <span className="font-dm text-xs text-white/30">{level}%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${level}%` } : {}}
                      transition={{ duration: 0.8, delay: 0.3 + i * 0.08, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, ${categories[activeCategory].color}88, ${categories[activeCategory].color})` }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right — Badge cloud */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p className="font-dm text-white/30 text-sm uppercase tracking-widest mb-6">Full Tech Stack</p>
            <div className="flex flex-wrap gap-2.5">
              {techBadges.map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.4 + i * 0.03 }}
                  className="px-3 py-1.5 rounded-lg glass border border-white/8 font-dm text-sm text-white/60 hover:text-accent hover:border-accent/30 hover:bg-accent/5 transition-all duration-200 cursor-default"
                >
                  {tech}
                </motion.span>
              ))}
            </div>

            {/* Extra highlight */}
            <div className="mt-8 p-5 rounded-2xl glass border border-accent/10">
              <p className="font-syne font-semibold text-white text-sm mb-1">Currently Exploring</p>
              <p className="font-dm text-white/40 text-sm">
                Kubernetes, AWS ECS, TypeScript, System Design patterns, and microservices architecture.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
