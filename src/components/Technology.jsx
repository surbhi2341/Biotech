import Reveal from './Reveal.jsx'

const stages = [
  ['SEQ.01', 'Sequence design', 'Generative models propose novel protein and gene-circuit sequences, scored against thousands of predicted binding and expression targets.', 'In silico'],
  ['SEQ.02', 'Synthesis & assembly', 'Automated DNA synthesis and cloning turns digital designs into physical constructs within 72 hours of approval.', 'Wet lab'],
  ['SEQ.03', 'Cell-based screening', 'High-throughput assays measure expression, stability, and function across thousands of live cell variants in parallel.', 'Automated'],
  ['SEQ.04', 'Candidate validation', 'Top performers move through toxicity, efficacy, and manufacturability review before entering formal development.', 'Pre-clinical'],
]

export default function Technology() {
  return (
    <section id="technology" className="py-36">
      <div className="container mx-auto max-w-[1240px] px-[5vw]">
        <div className="flex justify-between items-end gap-12 flex-wrap mb-16">
          <Reveal>
            <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] max-w-[32rem]">
              The research pipeline, end to end
            </h2>
          </Reveal>
          <Reveal delay={0.05} className="max-w-[22rem] text-muted text-base leading-relaxed">
            Four connected stages take a genetic hypothesis from simulation to a validated,
            manufacturable therapeutic candidate.
          </Reveal>
        </div>
        <div className="border-t border-paper/10">
          {stages.map(([seq, title, desc, tag], i) => (
            <Reveal delay={i * 0.08} key={seq}>
              <div className="grid grid-cols-1 sm:grid-cols-[.4fr_1fr] lg:grid-cols-[.5fr_3fr_3fr_2fr] gap-3 lg:gap-8 items-center py-9 border-b border-paper/10 hover:bg-cyan/5 transition-colors px-2">
                <div className="font-mono text-sm text-muted">{seq}</div>
                <h3 className="font-display text-2xl font-medium sm:col-start-2 lg:col-start-2">{title}</h3>
                <p className="text-muted text-sm leading-relaxed max-w-[28rem] sm:col-start-2 lg:col-start-3">
                  {desc}
                </p>
                <div className="font-mono text-xs tracking-wider uppercase text-cyan border border-cyan/35 px-3 py-1.5 rounded-sm justify-self-start lg:justify-self-end whitespace-nowrap sm:col-start-2 lg:col-start-4">
                  {tag}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
