import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="border-b border-white/10 bg-zinc-950/90 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold tracking-tight">
          Sample<span className="text-[#00c853]">Guard</span>
        </Link>

        <div className="flex items-center gap-6 text-sm text-zinc-400">
          <Link href="/" className="hover:text-white transition-colors">
            Creators
          </Link>
          <Link href="/samples" className="hover:text-white transition-colors">
            Samples
          </Link>
          <a
            href="mailto:hi@sampleguard.com"
            className="bg-[#00c853] text-black px-4 py-1.5 rounded-lg font-semibold
              hover:bg-[#00e676] transition-colors text-xs"
          >
            Get Early Access
          </a>
        </div>
      </div>
    </nav>
  )
}
