import { company } from '../../data/company';

export function Timeline() {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-accent-cyan via-white/20 to-transparent"
      />
      <ol className="space-y-10">
        {company.timeline.map((entry, idx) => (
          <li key={entry.year + idx} className="relative pl-10">
            <span
              aria-hidden
              className="absolute left-1.5 top-1.5 size-3 rounded-full bg-ink-900 ring-2 ring-accent-cyan shadow-glow"
            />
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-6">
              <span className="font-mono text-sm tracking-widest text-accent-cyan">
                {entry.year}
              </span>
              <h3 className="font-display text-lg font-semibold text-mute-50 sm:text-xl">
                {entry.title}
              </h3>
            </div>
            <p className="mt-1 max-w-2xl text-sm text-mute-400 leading-relaxed">
              {entry.description}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
