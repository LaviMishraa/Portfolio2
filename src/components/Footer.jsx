import React from 'react'
import { Github, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative py-10 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-1 font-syne text-sm">
          <span className="text-white/40">Designed & built by</span>
          <span className="text-accent font-semibold ml-1">Lavi Mishra</span>
          <span className="text-white/20 ml-1">— {new Date().getFullYear()}</span>
        </div>

        <div className="flex items-center gap-4">
          {[
            { icon: Github, href: 'https://github.com/LaviMishraa', label: 'GitHub' },
            { icon: Linkedin, href: 'https://surl.li/zvelwn', label: 'LinkedIn' },
            { icon: Mail, href: 'mailto:lavimishra9450@gmail.com', label: 'Email' },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              className="text-white/30 hover:text-accent transition-colors duration-200"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
