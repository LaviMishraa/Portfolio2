import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowDown, Phone } from 'lucide-react'

const socials = [
  { icon: Github, href: 'https://github.com/LaviMishraa', label: 'GitHub' },
  { icon: Linkedin, href: 'https://surl.li/zvelwn', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:lavimishra9450@gmail.com', label: 'Email' },
  { icon: Phone, href: 'tel:+917992071203', label: 'Phone' },
]

const roles = ['Full Stack Developer', 'MERN Stack Engineer', 'Java Backend Dev', 'DevOps Enthusiast']

export default function Hero() {
  const roleRef = useRef(null)
  const roleIndex = useRef(0)
  const charIndex = useRef(0)
  const deleting = useRef(false)

  useEffect(() => {
    let timeout
    const type = () => {
      const current = roles[roleIndex.current]
      if (!roleRef.current) return

      if (!deleting.current) {
        roleRef.current.textContent = current.slice(0, charIndex.current + 1)
        charIndex.current++
        if (charIndex.current === current.length) {
          deleting.current = true
          timeout = setTimeout(type, 1800)
          return
        }
      } else {
        roleRef.current.textContent = current.slice(0, charIndex.current - 1)
        charIndex.current--
        if (charIndex.current === 0) {
          deleting.current = false
          roleIndex.current = (roleIndex.current + 1) % roles.length
        }
      }
      timeout = setTimeout(type, deleting.current ? 60 : 100)
    }
    timeout = setTimeout(type, 800)
    return () => clearTimeout(timeout)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden grid-bg">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.15) 0%, transparent 70%)' }}
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute -bottom-40 -right-40 w-[700px] h-[700px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)' }}
        />
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-accent/30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 4,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-20">
        <div className="flex flex-col items-start">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 mb-6"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/30 bg-accent/5 text-accent text-sm font-dm">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Available for opportunities
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-syne font-800 text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white leading-none mb-4"
          >
            Lavi
            <span className="gradient-text glow-text"> Mishra</span>
          </motion.h1>

          {/* Animated Role */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-syne text-xl sm:text-2xl md:text-3xl text-white/50 mb-6 h-10 flex items-center"
          >
            <span ref={roleRef} className="text-accent" />
            <span className="inline-block w-0.5 h-7 bg-accent ml-1 animate-pulse" />
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="font-dm text-white/60 text-lg max-w-xl leading-relaxed mb-8"
          >
            I build <span className="text-white">scalable, cloud-native web applications</span> that solve real problems — 
            from architecting full-stack systems to automating deployments with modern DevOps workflows.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <a
              href="#projects"
              className="group relative px-6 py-3 rounded-xl font-dm font-medium text-sm bg-accent text-bg overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,212,255,0.4)]"
            >
              <span className="relative z-10">View Projects</span>
            </a>
            <a
              href="https://drive.google.com/file/d/1yis_8cyZAyh1qRTredbXj7BxWo6w_ygh/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl font-dm font-medium text-sm border border-white/10 text-white/80 hover:border-accent/50 hover:text-accent transition-all duration-300"
            >
              Download Resume ↗
            </a>
          </motion.div>

          {/* Socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex items-center gap-4"
          >
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center text-white/50 hover:text-accent hover:border-accent/40 hover:bg-accent/5 transition-all duration-200"
              >
                <Icon size={17} />
              </a>
            ))}
            <span className="ml-2 font-dm text-white/30 text-sm">Dehradun, India</span>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-dm text-white/20 text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown size={16} className="text-white/20" />
          </motion.div>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="absolute right-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-6"
        >
          {[
            { value: '2+', label: 'Projects Deployed' },
            { value: 'DRDO', label: 'Internship' },
            { value: 'MERN', label: '+ Java Stack' },
          ].map(({ value, label }) => (
            <div key={label} className="text-right">
              <div className="font-syne font-bold text-2xl text-accent">{value}</div>
              <div className="font-dm text-xs text-white/30 uppercase tracking-wider">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
