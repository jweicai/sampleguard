'use client'

export default function MockBanner() {
  return (
    <div className="bg-amber-500/10 border border-amber-500/30 text-amber-400 text-sm
      text-center py-2 px-4 font-medium">
      ⚠️ Simulated data — set <code className="font-mono bg-amber-500/10 px-1 rounded">FASTMOSS_API_KEY</code> to use live FastMoss data
    </div>
  )
}
