import Reveal from './Reveal.jsx'
import DnaHelix from './DnaHelix.jsx'

export default function Hero() {
  return (
    <header className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      <div className="container mx-auto max-w-[1240px] px-[5vw] grid grid-cols-1 lg:grid-cols-[1.1fr_.9fr] gap-8 items-center">
        <div>
          <Reveal className="eyebrow text-cyan mb-6">Synthetic biology, engineered</Reveal>
          <Reveal delay={0.05}>
            <h1 className="font-display text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[1.05] tracking-tight">
              Life is a language.
              <br />
              We&apos;re writing <em className="not-italic italic text-cyan font-normal">its next chapter</em>.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted">
              NUCLEA designs programmable biological systems — from gene circuits to protein
              therapeutics — turning decades of genomic research into medicines that reach
              patients faster.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="flex items-center gap-6 mt-10 flex-wrap">
            <a
              href="#contact"
              className="bg-cyan text-ink font-medium text-sm px-7 py-4 rounded-sm inline-flex items-center gap-2 hover:-translate-y-0.5 hover:bg-[#63EABF] transition-all duration-300"
            >
              Start a collaboration →
            </a>
            <a
              href="#technology"
              className="font-mono text-sm inline-flex items-center gap-2 border-b border-paper/30 pb-0.5 hover:border-paper transition-colors"
            >
              See the platform ↓
            </a>
          </Reveal>
          <Reveal delay={0.2} className="flex gap-10 mt-16 pt-8 border-t border-paper/10 flex-wrap">
            {[
              ['240+', 'Active sequences in the pipeline'],
              ['18', 'Therapeutic programs in development'],
              ['99.7%', 'Assay prediction accuracy'],
            ].map(([num, label]) => (
              <div key={label}>
                <span className="font-mono text-2xl text-cyan block">{num}</span>
                <span className="text-xs text-muted mt-1 block max-w-[9rem]">{label}</span>
              </div>
            ))}
          </Reveal>
        </div>
        <DnaHelix />
      </div>
      <div className="absolute bottom-9 left-[5vw] hidden sm:flex items-center gap-3 font-mono text-xs tracking-wider text-muted uppercase">
        <span className="w-px h-10 bg-gradient-to-b from-cyan to-transparent animate-pulse" />
        Scroll to explore
      </div>
    </header>
  )
}
