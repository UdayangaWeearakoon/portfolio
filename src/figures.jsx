// figures.jsx: small result charts (before/after bars) and the project step strips.
// Used by: sections.jsx (work and projects). Uses: nothing local.

// Bar colour per tone: pass/fail are only for test outcomes, signal for "our result", muted for the baseline
const TONE_CLASS = {
  pass: 'bg-pass',
  fail: 'bg-fail',
  signal: 'bg-signal',
  muted: 'bg-soft opacity-40',
};

// ---- Bars ----

const BarRow = ({ row, max }) => {
  const widthPercent = Math.max(0, Math.min(100, (row.value / max) * 100));
  return (
    <div className="grid grid-cols-[5.5rem_1fr_auto] sm:grid-cols-[minmax(6.5rem,8.5rem)_1fr_auto] items-center gap-3 text-sm">
      <span className="text-soft">{row.name}</span>
      <span className="h-2.5 bg-rule rounded-sm overflow-hidden" aria-hidden="true">
        <span
          className={`block h-full ${TONE_CLASS[row.tone]}`}
          style={{ width: `${widthPercent}%` }}
        />
      </span>
      <span className="font-semibold text-ink text-right min-w-[3.5rem]">{row.display}</span>
    </div>
  );
};

/** Horizontal bars comparing one result against its baseline. */
export const ResultBars = ({ result }) => (
  <figure className="space-y-2.5">
    {result.rows.map((row) => (
      <BarRow key={row.name} row={row} max={result.max} />
    ))}
    <figcaption className="text-xs text-soft pt-1">{result.caption}</figcaption>
  </figure>
);

// ---- Project steps ----

/** Opens to show the project's pipeline as an ordered strip of steps. */
export const Steps = ({ steps }) => (
  <details className="mt-4">
    <summary className="cursor-pointer text-sm font-medium text-ink w-fit">How it works</summary>
    <ol className="mt-3 flex flex-wrap items-center gap-y-2 text-sm">
      {steps.map((step, i) => (
        <li key={step} className="flex items-center">
          <span className="border border-rule rounded px-2.5 py-1 text-ink">{step}</span>
          {/* A dot runs along each link, one after another, so the strip reads as a flow */}
          {i < steps.length - 1 && (
            <span className="relative mx-2 w-6 h-px bg-rule" aria-hidden="true">
              <span className="step-dot" style={{ animationDelay: `${i * 0.6}s` }} />
            </span>
          )}
        </li>
      ))}
    </ol>
  </details>
);
