import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal.jsx'

function CountUp({ target, decimals, suffix }) {
  const ref = useRef(null)
  const [val, setVal] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const dur = 1400
          let start = null
          const step = (ts) => {
            if (!start) start = ts
            const p = Math.min((ts - start) / dur, 1)
            const eased = 1 - Math.pow(1 - p, 3)
            setVal(target * eased)
            if (p < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
          io.unobserve(el)
        }
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [target])

  return (
    <div ref={ref} className="font-display text-[clamp(2.6rem,4.6vw,4rem)] flex items-baseline text-paper">
      {val.toFixed(decimals)}
      <span className="font-mono text-lg text-cyan ml-1">{suffix}</span>
    </div>
  )
}

const stats = [
  [6.4, 1, '×', 'Faster candidate turnaround vs. traditional wet-lab discovery'],
  [52, 0, 'k', 'Sequence variants screened every week across active programs'],
  [18, 0, '', 'Therapeutic programs currently in active development'],
  [99.7, 1, '%', 'Correlation between model prediction and assay result'],
]

export default function Impact() {
  return (
    <section id="impact" className="relative overflow-hidden bg-teal py-36">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(242,239,229,.15) 1px, transparent 0)',
          backgroundSize: '26px 26px',
        }}
      />
      <div className="relative container mx-auto max-w-[1240px] px-[5vw]">
        <div className="flex justify-between items-end gap-12 flex-wrap mb-16">
          <Reveal>
            <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] text-paper">
              Measured in outcomes
            </h2>
          </Reveal>
          <Reveal delay={0.05} className="max-w-[22rem] text-paper/65 text-base leading-relaxed">
            The platform&apos;s compounding advantage shows up in speed and precision — both
            keep improving with every cycle.
          </Reveal>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map(([target, decimals, suffix, label], i) => (
            <Reveal delay={i * 0.08} key={label}>
              <CountUp target={target} decimals={decimals} suffix={suffix} />
              <p className="mt-3 text-sm text-paper/65 max-w-[14rem] leading-relaxed">{label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
