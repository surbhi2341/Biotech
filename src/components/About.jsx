import Reveal from './Reveal.jsx'
import CellCluster from './CellCluster.jsx'

const principles = [
  ['/ 01', 'Model first', 'Every candidate is simulated at the molecular level before it touches a bench.'],
  ['/ 02', 'Wet-lab validated', 'Automated assay lines confirm predictions against living cell cultures.'],
  ['/ 03', 'Closed feedback loop', 'Results retrain the models that generated them — the platform compounds.'],
  ['/ 04', 'Built for scale', 'Cloud-orchestrated pipelines run thousands of variants in parallel.'],
]

export default function About() {
  return (
    <section id="about" className="bg-paper text-ink py-36">
      <div className="container mx-auto max-w-[1240px] px-[5vw] grid grid-cols-1 lg:grid-cols-[.85fr_1.15fr] gap-[5vw] items-start">
        <Reveal className="relative aspect-[4/5] border border-ink/10 rounded overflow-hidden">
          <CellCluster />
        </Reveal>
        <div>
          <Reveal className="eyebrow text-teal-light">01 — About Nuclea</Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display mt-4 text-[clamp(1.9rem,3vw,2.6rem)]">
              Biology, treated as a design problem
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed max-w-[34rem]">
              We believe the cell is the most sophisticated manufacturing system ever
              discovered — it just hasn&apos;t been given the right instructions yet. NUCLEA
              builds the computational and wet-lab tools to write those instructions precisely.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-4 text-base leading-relaxed max-w-[34rem] text-muted-dark">
              Founded by geneticists and machine-learning researchers, our lab compresses the
              loop between hypothesis and validated therapy — replacing years of trial-and-error
              with simulation, synthesis, and rapid iteration in living systems.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
            {principles.map(([num, title, desc], i) => (
              <Reveal delay={0.1 + i * 0.05} key={num} className="border-t border-ink/15 pt-4">
                <div className="font-mono text-xs text-teal-light">{num}</div>
                <h4 className="font-medium mt-2">{title}</h4>
                <p className="text-sm text-muted-dark mt-1.5 leading-snug">{desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
