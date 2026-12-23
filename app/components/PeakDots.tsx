import { PEAKS_PER_SEASON } from '@/lib/backtest'

interface PeakDotsProps {
  caught: number
}

/** Filled means caught, hollow means missed, so the state never relies on color. */
export default function PeakDots({ caught }: PeakDotsProps) {
  return (
    <span className="flex gap-1.5" aria-hidden="true">
      {Array.from({ length: PEAKS_PER_SEASON }, (_, index) => (
        <span
          key={index}
          className={`size-3 rounded-full border-2 ${
            index < caught ? 'border-crimson bg-crimson' : 'border-ink bg-transparent'
          }`}
        />
      ))}
    </span>
  )
}
