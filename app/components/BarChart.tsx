interface Bar {
  label: string
  value: number
  highlight?: boolean
}

interface BarChartProps {
  title: string
  bars: Bar[]
}

/** Horizontal bars on a 0 to 1 scale. Every value is printed, so nothing hides behind hover. */
export default function BarChart({ title, bars }: BarChartProps) {
  return (
    <figure>
      <figcaption className="font-semibold">{title}</figcaption>
      <dl className="mt-5 grid gap-4">
        {bars.map((bar) => (
          <div key={bar.label}>
            <dt className="text-sm text-muted">{bar.label}</dt>
            <dd className="mt-1.5 flex items-center gap-3">
              <span className="h-5 flex-1" aria-hidden="true">
                <span
                  className={`block h-full rounded-r ${bar.highlight ? 'bg-crimson' : 'bg-faint'}`}
                  style={{ width: `${bar.value * 100}%` }}
                />
              </span>
              <span className="w-10 text-right font-semibold tabular-nums">
                {bar.value.toFixed(2)}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  )
}
