'use client'

import { useRouter, usePathname } from 'next/navigation'

interface Props {
  categories: string[]
  current: string
}

export default function CategoryFilter({ categories, current }: Props) {
  const router = useRouter()
  const pathname = usePathname()

  function select(cat: string) {
    const params = new URLSearchParams()
    if (cat !== 'All') params.set('category', cat)
    const qs = params.toString()
    router.push(qs ? `${pathname}?${qs}` : pathname)
  }

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => select(cat)}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors
            ${cat === current
              ? 'bg-[#00c853] text-black'
              : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white'
            }`}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}
