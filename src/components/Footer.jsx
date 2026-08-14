export default function Footer() {
  return (
    <footer className="border-t border-paper/10 py-14">
      <div className="container mx-auto max-w-[1240px] px-[5vw]">
        <div className="flex justify-between flex-wrap gap-8">
          <div className="font-display text-lg font-medium flex items-center gap-2">
            <span className="w-[9px] h-[9px] rounded-full bg-cyan inline-block" />
            NUCLEA
          </div>
          <div className="flex gap-16 flex-wrap">
            <div>
              <h5 className="font-mono text-xs tracking-wider uppercase text-muted mb-4">Platform</h5>
              <a href="#technology" className="block text-sm opacity-75 hover:opacity-100 mb-2.5">Technology</a>
              <a href="#capabilities" className="block text-sm opacity-75 hover:opacity-100 mb-2.5">Capabilities</a>
              <a href="#impact" className="block text-sm opacity-75 hover:opacity-100 mb-2.5">Impact</a>
            </div>
            <div>
              <h5 className="font-mono text-xs tracking-wider uppercase text-muted mb-4">Company</h5>
              <a href="#about" className="block text-sm opacity-75 hover:opacity-100 mb-2.5">About</a>
              <a href="#" className="block text-sm opacity-75 hover:opacity-100 mb-2.5">Careers</a>
              <a href="#" className="block text-sm opacity-75 hover:opacity-100 mb-2.5">Press</a>
            </div>
            <div>
              <h5 className="font-mono text-xs tracking-wider uppercase text-muted mb-4">Connect</h5>
              <a href="#contact" className="block text-sm opacity-75 hover:opacity-100 mb-2.5">Partner with us</a>
              <a href="#" className="block text-sm opacity-75 hover:opacity-100 mb-2.5">Contact</a>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-paper/10 flex justify-between flex-wrap gap-4 text-xs text-muted">
          <span>© 2026 Nuclea Biosciences. All rights reserved.</span>
          <span>Engineered for research, not medical use.</span>
        </div>
      </div>
    </footer>
  )
}
