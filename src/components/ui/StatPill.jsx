function StatPill({ label, value }) {
  return (
    <div className="rounded-2xl bg-[#f4f7f1] px-4 py-3">
      <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">{label}</p>
      <p className="mt-2 text-xl font-semibold text-[var(--text-primary)]">{value}</p>
    </div>
  )
}

export default StatPill
