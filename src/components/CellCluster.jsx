import { useMemo } from 'react'

export default function CellCluster() {
  const { circles, lines } = useMemo(() => {
    const circles = Array.from({ length: 14 }, () => ({
      cx: 40 + Math.random() * 320,
      cy: 40 + Math.random() * 420,
      r: 18 + Math.random() * 46,
      op: 0.15 + Math.random() * 0.3,
    }))
    const lines = Array.from({ length: 40 }, () => {
      const x1 = Math.random() * 400
      const y1 = Math.random() * 500
      return {
        x1,
        y1,
        x2: x1 + (Math.random() - 0.5) * 60,
        y2: y1 + (Math.random() - 0.5) * 60,
      }
    })
    return { circles, lines }
  }, [])

  return (
    <svg viewBox="0 0 400 500" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="petriGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1B4F46" />
          <stop offset="100%" stopColor="#0B1210" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#petriGrad)" />
      <g stroke="#4CE0B3" fill="none" strokeWidth="1.1">
        {circles.map((c, i) => (
          <circle key={i} cx={c.cx} cy={c.cy} r={c.r} opacity={c.op.toFixed(2)} />
        ))}
        {lines.map((l, i) => (
          <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} opacity="0.12" />
        ))}
      </g>
    </svg>
  )
}
