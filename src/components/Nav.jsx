import { useState } from 'react'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const links = [
    ['Innovation', '#about'],
    ['Technology', '#technology'],
    ['Capabilities', '#capabilities'],
    ['Impact', '#impact'],
  ]
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-[5vw] py-6 mix-blend-difference">
      <a href="#" className="font-display text-lg font-medium flex items-center gap-2">
        <span className="w-[9px] h-[9px] rounded-full bg-cyan inline-block" />
        NUCLEA
      </a>
      <div className="hidden md:flex gap-10 text-sm">
        {links.map(([label, href]) => (
          <a key={href} href={href} className="opacity-80 hover:opacity-100 transition-opacity">
            {label}
          </a>
        ))}
      </div>
      <a
        href="#contact"
        className="hidden md:inline-block font-mono text-xs tracking-wider uppercase border border-paper/35 px-4 py-2 rounded-sm hover:bg-paper hover:text-ink transition-all duration-300"
      >
        Partner with us
      </a>
      <button
        className="md:hidden text-2xl"
        aria-label="Toggle menu"
        onClick={() => setOpen((v) => !v)}
      >
        ☰
      </button>
      {open && (
        <div className="absolute top-full left-0 right-0 bg-ink flex flex-col p-6 gap-4 md:hidden">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="text-cyan">
            Partner with us
          </a>
        </div>
      )}
    </nav>
  )
}
