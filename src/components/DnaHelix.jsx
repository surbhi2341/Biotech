import { useEffect, useMemo, useRef } from 'react'

export default function DnaHelix() {
  const groupRef = useRef(null)
  const wrapRef = useRef(null)
  const rot = useRef(0)
  const targetRot = useRef(0)

  const { pathA, pathB, rungs, dotsA, dotsB } = useMemo(() => {
    const W = 420,
      H = 640,
      turns = 5,
      points = 90
    const a = []
    const b = []
    for (let i = 0; i <= points; i++) {
      const t = i / points
      const y = t * H
      const angle = t * Math.PI * 2 * turns
      a.push([W / 2 + Math.sin(angle) * 70, y])
      b.push([W / 2 + Math.sin(angle + Math.PI) * 70, y])
    }
    const rungCount = 34
    const rungs = []
    for (let i = 0; i < rungCount; i++) {
      const idx = Math.floor((i / (rungCount - 1)) * points)
      const [x1, y1] = a[idx]
      const [x2, y2] = b[idx]
      const op = 0.15 + 0.55 * Math.abs(Math.sin((idx / points) * Math.PI * turns))
      rungs.push({ x1, y1, x2, y2, op })
    }
    const dotsA = a.filter((_, i) => i % 6 === 0)
    const dotsB = b.filter((_, i) => i % 6 === 3)
    return { pathA: a, pathB: b, rungs, dotsA, dotsB }
  }, [])

  const toPath = (pts) =>
    pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')

  useEffect(() => {
    let raf
    const animate = () => {
      rot.current += (targetRot.current - rot.current) * 0.06
      if (groupRef.current) {
        groupRef.current.style.transform = `translate(210px,320px) rotate(${rot.current}deg) translate(-210px,-320px)`
      }
      raf = requestAnimationFrame(animate)
    }
    animate()

    const onMove = (e) => {
      const cx = window.innerWidth / 2
      targetRot.current = ((e.clientX - cx) / cx) * 8
    }
    const onScroll = () => {
      const sc = Math.min(window.scrollY / 800, 1)
      if (wrapRef.current) {
        wrapRef.current.style.transform = `translateY(${sc * 40}px)`
        wrapRef.current.style.opacity = String(1 - sc * 0.6)
      }
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('scroll', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <div ref={wrapRef} className="relative h-[420px] lg:h-[640px] flex items-center justify-center">
      <svg viewBox="0 0 420 640" className="w-full h-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="strandA" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4CE0B3" />
            <stop offset="100%" stopColor="#1B4F46" />
          </linearGradient>
          <linearGradient id="strandB" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E8A33D" />
            <stop offset="100%" stopColor="#8A5A22" />
          </linearGradient>
        </defs>
        <g ref={groupRef} style={{ transformOrigin: '210px 320px' }}>
          {rungs.map((r, i) => (
            <line
              key={i}
              x1={r.x1}
              y1={r.y1}
              x2={r.x2}
              y2={r.y2}
              stroke="#8A968F"
              strokeWidth="1"
              opacity={r.op.toFixed(2)}
            />
          ))}
          <path d={toPath(pathA)} fill="none" stroke="url(#strandA)" strokeWidth="3" strokeLinecap="round" />
          <path d={toPath(pathB)} fill="none" stroke="url(#strandB)" strokeWidth="3" strokeLinecap="round" />
          {dotsA.map((p, i) => (
            <circle key={`a${i}`} cx={p[0]} cy={p[1]} r="3" fill="#4CE0B3" />
          ))}
          {dotsB.map((p, i) => (
            <circle key={`b${i}`} cx={p[0]} cy={p[1]} r="3" fill="#E8A33D" />
          ))}
        </g>
      </svg>
    </div>
  )
}
