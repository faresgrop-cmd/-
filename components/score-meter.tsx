export function ScoreMeter({ score, label }: { score: number; label: string }) {
  return (
    <div className="flex flex-col gap-4">
      <div
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={score}
        className="ruler relative h-12 border-b-2 border-foreground"
      >
        <div
          className="absolute bottom-0 top-0 w-0.5 bg-accent transition-[right] duration-700"
          style={{ right: `${score}%` }}
        >
          <span className="absolute -top-2 left-1/2 size-3 -translate-x-1/2 rotate-45 bg-accent" />
        </div>
      </div>
      <div className="flex justify-between font-mono text-xs text-muted-foreground" aria-hidden="true">
        {[0, 20, 40, 60, 80, 100].map((n) => (
          <span key={n}>{n}</span>
        ))}
      </div>
    </div>
  )
}
