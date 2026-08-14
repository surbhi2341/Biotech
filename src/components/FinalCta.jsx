import Reveal from './Reveal.jsx'

export default function FinalCta() {
  return (
    <section id="contact" className="text-center py-44">
      <div className="container mx-auto max-w-[1240px] px-[5vw]">
        <Reveal className="eyebrow text-cyan justify-center">Let&apos;s build together</Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-[clamp(2.4rem,6vw,5rem)] max-w-[50rem] mx-auto mt-5">
            Have a molecule worth <em className="italic text-cyan font-normal">engineering</em>?
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-muted max-w-[30rem] mx-auto mt-6 text-lg">
            Whether you&apos;re a research team, a pharma partner, or an investor — the platform
            is built to plug in.
          </p>
        </Reveal>
        <Reveal delay={0.15} className="flex justify-center gap-6 mt-11 flex-wrap">
          <a
            href="#"
            className="bg-cyan text-ink font-medium text-sm px-7 py-4 rounded-sm inline-flex items-center gap-2 hover:-translate-y-0.5 hover:bg-[#63EABF] transition-all duration-300"
          >
            Book a platform walkthrough →
          </a>
          <a
            href="#"
            className="font-mono text-sm inline-flex items-center gap-2 border-b border-paper/30 pb-0.5 hover:border-paper transition-colors"
          >
            Read the technical whitepaper ↓
          </a>
        </Reveal>
      </div>
    </section>
  )
}
