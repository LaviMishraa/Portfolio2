import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Code2, Cloud, Layers, Zap } from 'lucide-react'

const traits = [
  { icon: Code2, title: 'Clean Code', desc: 'Maintainable, well-structured code that scales with the product.' },
  { icon: Cloud, title: 'Cloud-Native', desc: 'Containerized deployments with CI/CD pipelines built in from day one.' },
  { icon: Layers, title: 'Full Stack', desc: 'End-to-end ownership — from React UI to Java/Node.js APIs to databases.' },
  { icon: Zap, title: 'Performance First', desc: 'Optimized builds, fast load times, and production-ready architecture.' },
]

export default function About() {
  const { ref, inView } = useInView(0.15)

  return (
    <section id="about" ref={ref} className="relative py-28 overflow-hidden">
      {/* Subtle divider line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="w-8 h-px bg-accent" />
          <span className="font-dm text-accent text-sm uppercase tracking-widest">About Me</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — Text */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-syne font-bold text-4xl md:text-5xl text-white mb-6 leading-tight"
            >
              Beyond code —{' '}
              <span className="gradient-text">solving real problems</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4 font-dm text-white/60 text-base leading-relaxed"
            >
              <p>
                I'm a <span className="text-white">results-driven Full Stack Developer</span> specialising in the MERN stack and Java (Spring Boot), 
                with a strong focus on designing and deploying <span className="text-white">scalable, cloud-native web applications</span>.
              </p>
              <p>
                What sets me apart is thinking beyond just writing code — I architect solutions with 
                <span className="text-white"> deployment, scalability, and maintainability</span> in mind. 
                From designing REST APIs to containerising apps with Docker and automating CI/CD pipelines, 
                I bring a DevOps mindset to every project.
              </p>
              <p>
                I've had the privilege of validating my skills at <span className="text-white">DRDO</span>, 
                working on mission-critical embedded systems — an experience that deeply reinforced my commitment 
                to reliability and clean, production-grade engineering.
              </p>
              <p>
                Currently pursuing my <span className="text-white">B.Tech in Computer Science</span> at 
                Graphic Era Hill University (2022–2026), I've been building full-stack projects 
                since my 2nd year and continuously pushing toward industry-ready standards.
              </p>
            </motion.div>

            {/* Location + Email */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              {[
                { label: 'Location', value: 'Dehradun, India' },
                { label: 'Email', value: 'lavimishra9450@gmail.com' },
                { label: 'Available', value: 'Full-time / Internship' },
              ].map(({ label, value }) => (
                <div key={label} className="flex flex-col gap-0.5">
                  <span className="font-dm text-xs text-white/30 uppercase tracking-wider">{label}</span>
                  <span className="font-dm text-sm text-white/80">{value}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Trait Cards */}
          <div className="grid grid-cols-2 gap-4">
            {traits.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="glass rounded-2xl p-5 hover:border-accent/20 transition-all duration-300 group cursor-default"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-3 group-hover:bg-accent/20 transition-all duration-300">
                  <Icon size={18} className="text-accent" />
                </div>
                <h3 className="font-syne font-semibold text-white text-sm mb-1.5">{title}</h3>
                <p className="font-dm text-white/40 text-xs leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
