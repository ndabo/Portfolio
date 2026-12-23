'use client'

import { useState } from 'react'
import { DEFAULT_RULE, getRule, maxAlerts, rules, summarize } from '@/lib/backtest'
import PeakDots from './PeakDots'

const rowGrid =
  'grid grid-cols-[2.5rem_1fr_5.5rem] items-center gap-3 sm:grid-cols-[3rem_1fr_6.5rem] sm:gap-5'

export default function PeakChart() {
  const [ruleId, setRuleId] = useState(DEFAULT_RULE)
  const rule = getRule(ruleId)
  const { caught, total, alertsPerSeason } = summarize(rule)

  return (
    <div className="rounded-lg bg-surface p-5 sm:p-8">
      <h2 className="text-xl font-semibold">Try the trade-off yourself</h2>
      <p className="mt-2 max-w-prose text-muted">
        Choose how high a day’s load must rank before the system may alert. A stricter floor means
        fewer alerts, until it starts missing peaks.
      </p>

      <fieldset className="mt-6">
        <legend className="text-sm text-muted">Load floor, as a percentile</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {rules.map(({ id, label }) => (
            <label key={id} className="cursor-pointer">
              <input
                type="radio"
                name="floor"
                value={id}
                checked={id === ruleId}
                onChange={() => setRuleId(id)}
                className="peer sr-only"
              />
              <span className="flex min-h-11 min-w-14 items-center justify-center rounded border border-faint px-3 font-medium transition-colors duration-200 hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-ground peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink">
                {label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <p className="mt-7 text-2xl font-semibold tabular-nums sm:text-3xl" aria-live="polite">
        {caught} of {total} peaks caught, {alertsPerSeason} alerts per summer
      </p>

      <div className="mt-6 grid gap-2.5 text-sm tabular-nums" aria-hidden="true">
        <div className={`${rowGrid} text-muted`}>
          <span>Year</span>
          <span>Alerts sent</span>
          <span>Peaks caught</span>
        </div>
        {rule.seasons.map((season) => (
          <div key={season.year} className={rowGrid}>
            <span className="text-muted">{season.year}</span>
            <span className="flex items-center gap-2">
              <span
                className="h-3.5 shrink-0 rounded-r bg-faint transition-[width] duration-300"
                style={{ width: `calc((100% - 1.75rem) * ${season.alerts / maxAlerts})` }}
              />
              <span>{season.alerts}</span>
            </span>
            <PeakDots caught={season.caught} />
          </div>
        ))}
      </div>
      <p className="mt-5 text-sm text-muted" aria-hidden="true">
        Filled circle: caught. Hollow circle: missed.
      </p>

      <details className="mt-5">
        <summary className="inline-flex min-h-11 cursor-pointer items-center font-medium underline decoration-crimson-text decoration-2 underline-offset-4">
          View as a table
        </summary>
        <table className="mt-3 w-full max-w-md text-left tabular-nums">
          <caption className="sr-only">Backtest results by summer for the selected floor</caption>
          <thead className="text-sm text-muted">
            <tr>
              <th scope="col" className="py-2 font-medium">Year</th>
              <th scope="col" className="py-2 font-medium">Alerts</th>
              <th scope="col" className="py-2 font-medium">Peaks caught</th>
            </tr>
          </thead>
          <tbody>
            {rule.seasons.map((season) => (
              <tr key={season.year} className="border-t border-line">
                <th scope="row" className="py-2 font-normal">{season.year}</th>
                <td className="py-2">{season.alerts}</td>
                <td className="py-2">{season.caught} of 5</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  )
}
