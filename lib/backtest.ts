import raw from './data/pjm-backtest.json'

export interface Season {
  year: number
  alerts: number
  caught: number
}

export interface AlertRule {
  id: string
  label: string
  seasons: Season[]
}

export const PEAKS_PER_SEASON = 5
export const DEFAULT_RULE = 'p85'
export const rules: AlertRule[] = raw

export const maxAlerts = Math.max(
  ...rules.flatMap((rule) => rule.seasons.map((season) => season.alerts)),
)

export function summarize({ seasons }: AlertRule) {
  const alerts = seasons.reduce((sum, season) => sum + season.alerts, 0)
  return {
    caught: seasons.reduce((sum, season) => sum + season.caught, 0),
    total: seasons.length * PEAKS_PER_SEASON,
    alertsPerSeason: (alerts / seasons.length).toFixed(1),
  }
}

export function getRule(id: string): AlertRule {
  const rule = rules.find((candidate) => candidate.id === id)
  if (!rule) throw new Error(`Unknown alert rule: ${id}`)
  return rule
}
