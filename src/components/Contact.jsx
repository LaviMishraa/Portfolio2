import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle } from 'lucide-react'

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'lavimishra9450@gmail.com', href: 'mailto:lavimishra9450@gmail.com' },
  { icon: Phone, label: 'Phone', value: '+91 7992071203', href: 'tel:+917992071203' },
  { icon: MapPin, label: 'Location', value: 'Dehradun, India', href: null },
]

const socials = [
  { icon: Github, href: 'https://github.com/LaviMishraa', label: 'GitHub' },
  { icon: Linkedin, href: 'https://surl.li/zvelwn', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:lavimishra9450@gmail.com', label: 'Email' },
]

export default function Contact() {
  const { ref, inView } = useInView(0.1)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    // Simulate send — replace with EmailJS or Formspree for production
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(false)
    setSent(true)
  }

  return (
    <section id="contact" ref={ref} className="relative py-28">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      {/* BG glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] opacity-10"
          style={{ background: 'radial-gradient(ellipse, rgba(0,212,255,0.4) 0%, transparent 70%)' }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="w-8 h-px bg-accent" />
          <span className="font-dm text-accent text-sm uppercase tracking-widest">Contact</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-syne font-bold text-4xl md:text-5xl text-white mb-4"
        >
          Let's <span className="gradient-text">Work Together</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="font-dm text-white/40 text-base max-w-lg mb-14"
        >
          Whether it's a full-time role, internship, or an interesting project — I'm always open to meaningful conversations.
        </motion.p>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left — Contact info */}
          <div className="lg:col-span-2 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              {contactInfo.map(({ icon: Icon, label, value, href }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-10 h-10 rounded-xl glass border border-white/8 flex items-center justify-center shrink-0">
                    <Icon size={15} className="text-accent" />
                  </div>
                  <div>
                    <p className="font-dm text-xs text-white/30 uppercase tracking-wider">{label}</p>
                    {href ? (
                      <a href={href} className="font-dm text-sm text-white/80 hover:text-accent transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="font-dm text-sm text-white/80">{value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Socials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.45 }}
            >
              <p className="font-dm text-xs text-white/30 uppercase tracking-wider mb-4">Connect</p>
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-xl glass border border-white/8 flex items-center justify-center text-white/40 hover:text-accent hover:border-accent/30 transition-all duration-200"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="lg:col-span-3 glass rounded-2xl p-6 md:p-8 border border-white/8"
          >
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center gap-4 py-12 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                >
                  <CheckCircle size={48} className="text-accent" />
                </motion.div>
                <h3 className="font-syne font-bold text-white text-xl">Message Sent!</h3>
                <p className="font-dm text-white/40 text-sm max-w-xs">
                  Thanks for reaching out. I'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-2 font-dm text-sm text-accent hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-dm text-xs text-white/30 uppercase tracking-wider block mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter a name"
                      className="w-full bg-white/5 border border-white/8 rounded-xl px-4 py-3 font-dm text-sm text-white placeholder-white/20 focus:outline-none focus:border-accent/40 focus:bg-accent/5 transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label className="font-dm text-xs text-white/30 uppercase tracking-wider block mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="xyz@company.com"
                      className="w-full bg-white/5 border border-white/8 rounded-xl px-4 py-3 font-dm text-sm text-white placeholder-white/20 focus:outline-none focus:border-accent/40 focus:bg-accent/5 transition-all duration-200"
                    />
                  </div>
                </div>
                <div>
                  <label className="font-dm text-xs text-white/30 uppercase tracking-wider block mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Hi Lavi, I'd like to discuss a role / project..."
                    className="w-full bg-white/5 border border-white/8 rounded-xl px-4 py-3 font-dm text-sm text-white placeholder-white/20 focus:outline-none focus:border-accent/40 focus:bg-accent/5 transition-all duration-200 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-accent text-bg font-dm font-medium text-sm hover:shadow-[0_0_25px_rgba(0,212,255,0.35)] transition-all duration-300 disabled:opacity-60"
                >
                  {loading ? (
                    <span className="w-4 h-4 border-2 border-bg/40 border-t-bg rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send size={15} />
                      Send Message
                    </>
                  )}
                </button>
                <p className="font-dm text-xs text-white/20 text-center">
                  Or email directly at{' '}
                  <a href="mailto:lavimishra9450@gmail.com" className="text-accent/60 hover:text-accent">
                    lavimishra9450@gmail.com
                  </a>
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
