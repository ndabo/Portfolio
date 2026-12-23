import Image from 'next/image'
import { DEFAULT_RULE, getRule } from '@/lib/backtest'
import type { Visual } from '@/lib/projects'
import BarChart from './BarChart'
import FirewallFlow from './FirewallFlow'
import PeakDots from './PeakDots'

function PeakGrid() {
  return (
    <figure>
      <figcaption className="font-semibold">Every peak day since 2012, caught</figcaption>
      <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 tabular-nums">
        {getRule(DEFAULT_RULE).seasons.map((season) => (
          <div key={season.year} className="flex items-center gap-3">
            <span className="text-sm text-muted">{season.year}</span>
            <PeakDots caught={season.caught} />
            <span className="sr-only">{season.caught} of 5 caught</span>
          </div>
        ))}
      </div>
      <p className="mt-5 text-sm text-muted">Backtest, five peak days each summer.</p>
    </figure>
  )
}

export default function ProjectVisual({ visual }: { visual: Visual }) {
  switch (visual) {
    case 'pjm':
      return <PeakGrid />
    case 'photo':
      return (
        <Image
          src="/projects/metabilia.webp"
          alt="Signed football jerseys and a signed football of the kind the system checks"
          width={860}
          height={860}
          sizes="(max-width: 1024px) 100vw, 36rem"
          className="aspect-[4/3] w-full rounded object-cover"
        />
      )
    case 'regulation':
      return (
        <BarChart
          title="How much energy prices explain regulation prices (R²)"
          bars={[
            { label: '2013 to 2022', value: 0.71 },
            { label: '2022 to 2025', value: 0.89 },
            { label: 'After the October 2025 redesign', value: 0.32, highlight: true },
          ]}
        />
      )
    case 'firewall':
      return <FirewallFlow />
    case 'mvp':
      return (
        <BarChart
          title="Share of MVP voting each model explains (R²)"
          bars={[
            { label: 'Ridge regression', value: 0.31 },
            { label: 'Random forest', value: 0.78 },
            { label: 'XGBoost', value: 0.79, highlight: true },
          ]}
        />
      )
  }
}
