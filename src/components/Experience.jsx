import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Briefcase, GraduationCap, Award, ExternalLink } from 'lucide-react'

const certifications = [
  {
    name: 'Certification 1',
    issuer: 'Verified',
    link: 'https://drive.google.com/file/d/1eBdHIzuPSCGNAdcNsZ2fqce_Ft4l5Tjj/view?usp=drive_link',
  },
  {
    name: 'Certification 2',
    issuer: 'Verified',
    link: 'https://drive.google.com/file/d/10mZlB8V0ZvmsiUbiCkP33C3-SHAdMpGw/view?usp=drive_link',
  },
  {
    name: 'Certification 3',
    issuer: 'Verified',
    link: 'https://drive.google.com/file/d/1iQmF3rEs6SFxXFGJmSb6v87uvD-GDyUd/view?usp=drive_link',
  },
]

export default function Experience() {
  const { ref, inView } = useInView(0.1)

  return (
    <section id="experience" ref={ref} className="relative py-28 dot-bg">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="w-8 h-px bg-accent" />
          <span className="font-dm text-accent text-sm uppercase tracking-widest">Experience & Education</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-syne font-bold text-4xl md:text-5xl text-white mb-14"
        >
          My <span className="gradient-text">Journey</span>
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Experience Column */}
          <div>
            <div className="flex items-center gap-2 mb-7">
              <Briefcase size={16} className="text-accent" />
              <h3 className="font-syne font-semibold text-white text-lg">Work Experience</h3>
            </div>

            {/* DRDO Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative glass rounded-2xl p-6 border border-accent/15 glow-border"
            >
              {/* Accent top bar */}
              <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <h4 className="font-syne font-bold text-white text-base">Summer Intern</h4>
                  <p className="font-dm text-accent text-sm font-medium">
                    Defence Research & Development Organisation (DRDO)
                  </p>
                </div>
                <span className="shrink-0 px-2.5 py-1 rounded-lg bg-accent/10 border border-accent/20 font-dm text-xs text-accent">
                  Jul – Sep 2025
                </span>
              </div>

              <ul className="space-y-2.5 mt-4">
                {[
                  'Conducted low-level testing and validation of volatile and non-volatile memory modules (RAM, ROM, Flash, EEPROM) in embedded systems using C',
                  'Ensured data integrity and system reliability in mission-critical, defence-grade environments',
                  'Strengthened production-grade engineering mindset — writing reliable, verifiable code under strict safety constraints',
                ].map((point, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                    <span className="font-dm text-white/55 text-sm leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 pt-4 border-t border-white/5 flex flex-wrap gap-2">
                {['C', 'Embedded Systems', 'Memory Testing', 'System Reliability'].map((t) => (
                  <span key={t} className="px-2 py-0.5 rounded text-xs font-dm bg-white/5 text-white/40">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Education + Certs Column */}
          <div className="space-y-6">
            {/* Education */}
            <div>
              <div className="flex items-center gap-2 mb-7">
                <GraduationCap size={16} className="text-accent" />
                <h3 className="font-syne font-semibold text-white text-lg">Education</h3>
              </div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="glass rounded-2xl p-6 border border-white/8"
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <h4 className="font-syne font-bold text-white text-base">
                      B.Tech — Computer Science & Engineering
                    </h4>
                    <p className="font-dm text-white/50 text-sm">Graphic Era Hill University, Dehradun</p>
                  </div>
                  <span className="shrink-0 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 font-dm text-xs text-white/40">
                    2022 – 2026
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-4">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-dm text-xs text-white/30 uppercase tracking-wider">CGPA</span>
                    <span className="font-syne font-bold text-accent text-xl">7.00</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-dm text-xs text-white/30 uppercase tracking-wider">Specialisation</span>
                    <span className="font-dm text-sm text-white/70">Full Stack + DevOps</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-dm text-xs text-white/30 uppercase tracking-wider">Status</span>
                    <span className="font-dm text-sm text-green-400">Final Year</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Certifications */}
            <div>
              <div className="flex items-center gap-2 mb-5">
                <Award size={16} className="text-accent" />
                <h3 className="font-syne font-semibold text-white text-lg">Certifications</h3>
              </div>

              <div className="space-y-3">
                {certifications.map((cert, i) => (
                  <motion.a
                    key={i}
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 15 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.35 + i * 0.1 }}
                    className="flex items-center justify-between p-4 glass rounded-xl border border-white/8 hover:border-accent/25 hover:bg-accent/5 transition-all duration-200 group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
                        <Award size={14} className="text-accent" />
                      </div>
                      <div>
                        <p className="font-dm text-sm text-white/80 font-medium">{cert.name}</p>
                        <p className="font-dm text-xs text-white/30">{cert.issuer}</p>
                      </div>
                    </div>
                    <ExternalLink
                      size={14}
                      className="text-white/20 group-hover:text-accent transition-colors"
                    />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Resume CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-2xl glass border border-accent/15"
        >
          <div>
            <h4 className="font-syne font-bold text-white text-lg">Want the full picture?</h4>
            <p className="font-dm text-white/40 text-sm">Download my resume for complete details on experience, skills, and projects.</p>
          </div>
          <a
            href="https://drive.google.com/file/d/1yis_8cyZAyh1qRTredbXj7BxWo6w_ygh/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 flex items-center gap-2 px-6 py-3 rounded-xl bg-accent text-bg font-dm font-medium text-sm hover:shadow-[0_0_25px_rgba(0,212,255,0.35)] transition-all duration-300"
          >
            Download Resume ↗
          </a>
        </motion.div>
      </div>
    </section>
  )
}
