'use client'

import { useState } from 'react'
import type { SampleRecord, SampleStatus } from '@/types/sample'
import MockBanner from '@/components/MockBanner'

const MOCK_SAMPLES: SampleRecord[] = [
  { id: 's1', creatorId: 'c001', creatorUsername: 'makeupwithsara', creatorNickname: 'Sara Glam',
    scoreAtSend: 91, sentDate: '2024-11-10', status: 'posted', productName: 'Vitamin C Serum',
    sampleCost: 18, notes: 'Posted within 5 days. Great ROI.' },
  { id: 's2', creatorId: 'c002', creatorUsername: 'techunboxjake', creatorNickname: 'Jake Unboxes',
    scoreAtSend: 87, sentDate: '2024-11-15', status: 'posted', productName: 'Wireless Earbuds',
    sampleCost: 35, notes: 'Video got 42K views.' },
  { id: 's3', creatorId: 'c008', creatorUsername: 'beautywithkay', creatorNickname: 'Kay Beauty',
    scoreAtSend: 54, sentDate: '2024-11-18', status: 'ghost', productName: 'Foundation Brush Set',
    sampleCost: 22, notes: 'No response after 3 follow-ups.' },
  { id: 's4', creatorId: 'c006', creatorUsername: 'homedecorlex', creatorNickname: 'Lex Home Vibes',
    scoreAtSend: 46, sentDate: '2024-11-22', status: 'sent', productName: 'Candle Holder',
    sampleCost: 15, notes: 'Waiting for confirmation.' },
  { id: 's5', creatorId: 'c014', creatorUsername: 'lifestylevlogger', creatorNickname: 'Daily Lifestyle',
    scoreAtSend: 24, sentDate: '2024-10-30', status: 'ghost', productName: 'Protein Powder',
    sampleCost: 28, notes: 'Should have skipped — score was red.' },
]

const statusStyles: Record<SampleStatus, { label: string; classes: string }> = {
  pending: { label: 'Pending',  classes: 'text-zinc-400 bg-zinc-700/50' },
  sent:    { label: 'Sent',     classes: 'text-blue-400 bg-blue-500/10' },
  posted:  { label: '✓ Posted', classes: 'text-green-400 bg-green-500/10' },
  ghost:   { label: '× Ghost',  classes: 'text-red-400 bg-red-500/10' },
}

function StatusBadge({ status }: { status: SampleStatus }) {
  const s = statusStyles[status]
  return (
    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${s.classes}`}>
      {s.label}
    </span>
  )
}

function ScoreChip({ score }: { score: number }) {
  const color = score >= 70 ? 'text-green-400' : score >= 40 ? 'text-yellow-400' : 'text-red-400'
  return <span className={`font-bold tabular-nums ${color}`}>{score}</span>
}

export default function SamplesPage() {
  const [samples] = useState<SampleRecord[]>(MOCK_SAMPLES)

  const totalCost = samples.reduce((sum, s) => sum + s.sampleCost, 0)
  const postedCount = samples.filter((s) => s.status === 'posted').length
  const ghostCount = samples.filter((s) => s.status === 'ghost').length
  const ghostCost = samples
    .filter((s) => s.status === 'ghost')
    .reduce((sum, s) => sum + s.sampleCost, 0)

  return (
    <>
      <MockBanner />
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight">Sample Tracking</h1>
          <p className="text-zinc-400 text-sm mt-1">
            Track every sample you've sent and close the feedback loop.
          </p>
        </div>

        {/* Summary stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Sent', value: samples.length, unit: 'samples' },
            { label: 'Posted', value: postedCount, unit: `of ${samples.length}` },
            { label: 'Ghosted', value: ghostCount, unit: 'creators' },
            { label: 'Wasted Cost', value: `$${ghostCost}`, unit: 'on ghosts' },
          ].map(({ label, value, unit }) => (
            <div key={label} className="bg-zinc-900 border border-white/10 rounded-xl p-4">
              <div className="text-2xl font-black">{value}</div>
              <div className="text-xs text-zinc-500 mt-0.5">
                <span className="text-zinc-300 font-medium">{label}</span>
                {' '}{unit}
              </div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="bg-zinc-900 border border-white/10 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-zinc-500 text-xs">
                  <th className="text-left px-4 py-3 font-semibold">Creator</th>
                  <th className="text-left px-4 py-3 font-semibold">Product</th>
                  <th className="text-center px-4 py-3 font-semibold">Score</th>
                  <th className="text-left px-4 py-3 font-semibold">Sent</th>
                  <th className="text-center px-4 py-3 font-semibold">Status</th>
                  <th className="text-right px-4 py-3 font-semibold">Cost</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {samples.map((s) => (
                  <tr key={s.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-4 py-3">
                      <div className="font-medium">{s.creatorNickname}</div>
                      <div className="text-xs text-zinc-500">@{s.creatorUsername}</div>
                    </td>
                    <td className="px-4 py-3 text-zinc-300">{s.productName}</td>
                    <td className="px-4 py-3 text-center">
                      <ScoreChip score={s.scoreAtSend} />
                    </td>
                    <td className="px-4 py-3 text-zinc-400 tabular-nums">{s.sentDate}</td>
                    <td className="px-4 py-3 text-center">
                      <StatusBadge status={s.status} />
                    </td>
                    <td className="px-4 py-3 text-right text-zinc-300 tabular-nums">
                      ${s.sampleCost}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-white/10 text-zinc-400 text-xs">
                  <td colSpan={5} className="px-4 py-3 text-right font-semibold">
                    Total sample spend
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-white tabular-nums">
                    ${totalCost}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
        <p className="text-xs text-zinc-600 mt-3 text-center">
          Simulated demo data. Full tracking with persistence coming in W4.
        </p>
      </div>
    </>
  )
}
