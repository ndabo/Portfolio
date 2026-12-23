const steps = [
  { name: 'Prompt arrives', detail: 'Rate limit checked per IP' },
  { name: 'Personal data filter', detail: 'spaCy and pattern matching, on the server' },
  { name: 'LlamaGuard', detail: 'Judges meaning, through an API' },
  { name: 'Model', detail: 'Receives only what passed' },
]

export default function FirewallFlow() {
  return (
    <figure>
      <figcaption className="font-semibold">The path a prompt takes</figcaption>
      <ol className="mt-5">
        {steps.map((step, index) => (
          <li key={step.name} className="relative flex gap-4 pb-5 last:pb-0">
            {index < steps.length - 1 && (
              <span className="absolute left-[7px] top-5 h-full w-0.5 bg-line" aria-hidden="true" />
            )}
            <span
              className={`relative mt-1 size-4 shrink-0 rounded-full border-2 ${
                index === 1 || index === 2 ? 'border-crimson bg-crimson' : 'border-muted bg-surface'
              }`}
              aria-hidden="true"
            />
            <span>
              <span className="block font-medium">{step.name}</span>
              <span className="block text-sm text-muted">{step.detail}</span>
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-5 text-sm text-muted">Either red step can stop the prompt with a 403.</p>
    </figure>
  )
}
