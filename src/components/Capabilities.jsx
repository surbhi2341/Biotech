import Reveal from './Reveal.jsx'

const items = [
  ['Generative sequence design', 'Diffusion and language models trained on curated proteomic data generate novel candidates with targeted function.', 'M20 6a14 14 0 0 1 0 28M11 12c3 4 3 12 0 16M29 12c-3 4-3 12 0 16', true],
  ['High-throughput screening', 'Robotic assay lines run 50,000+ live-cell tests per week, feeding results straight back into the model.', null, false],
  ['Structural prediction', 'Fold and stability modelling flags manufacturability risk before a single reagent is ordered.', 'M6 30 14 14l6 8 6-14 8 22', true],
  ['Delivery engineering', 'Lipid and viral-vector formulation work is run in parallel with sequence design, not after it.', 'M17 17l6 7M23 17l-6 7', true],
  ['Regulatory-grade data', 'Every experiment is logged to audit-ready standards from day one, cutting months from filing prep.', 'M8 32V8h10l6 8V8h8v24', true],
  ['Partner co-development', 'External research teams plug into our pipeline via API to run their own candidates through the platform.', 'M20 4v8M20 28v8M4 20h8M28 20h8', true],
]

export default function Capabilities() {
  return (
    <section id="capabilities" className="bg-paper text-ink py-36">
      <div className="container mx-auto max-w-[1240px] px-[5vw]">
        <div className="flex justify-between items-end gap-12 flex-wrap mb-16">
          <Reveal>
            <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] max-w-[32rem]">
              What the platform does
            </h2>
          </Reveal>
          <Reveal delay={0.05} className="max-w-[22rem] text-muted-dark text-base leading-relaxed">
            Four capabilities, one continuous system — shared across every program we run.
          </Reveal>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-ink/10 border border-ink/10">
          {items.map(([title, desc], i) => (
            <Reveal delay={i * 0.06} key={title} className="bg-paper p-9 min-h-[240px] flex flex-col justify-between hover:bg-[#EAE6D8] transition-colors">
              <div>
                <h3 className="font-display text-xl mt-4">{title}</h3>
                <p className="text-sm text-muted-dark mt-2.5 leading-relaxed">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
