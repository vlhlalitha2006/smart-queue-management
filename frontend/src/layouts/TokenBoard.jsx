// Static illustration for the landing page. Live data arrives with the queue module.
export default function TokenBoard() {
  return (
    <figure className="rounded-2xl bg-ink p-6 text-paper shadow-xl">
      <p className="text-xs uppercase tracking-widest text-paper/60">Now serving · Counter 2</p>
      <p className="mt-2 font-mono text-7xl font-bold text-signal">A014</p>
      <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-paper/15 pt-4 text-sm">
        {[['Your token', 'A017'], ['Ahead of you', '2'], ['Est. wait', '12 min']].map(([k, v]) => (
          <div key={k}>
            <dt className="text-paper/60">{k}</dt>
            <dd className="text-lg font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
      <figcaption className="mt-4 text-xs text-paper/50">Sample screen with example values</figcaption>
    </figure>
  )
}
