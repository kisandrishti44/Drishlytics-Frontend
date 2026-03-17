import { cn } from '../../lib/cn'

function Input({ label, hint, className, error, ...props }) {
  return (
    <label className="block space-y-2">
      {label ? <span className="text-sm font-medium text-[var(--text-primary)]">{label}</span> : null}
      <input
        className={cn('w-full rounded-2xl border border-[var(--border-soft)] bg-white px-4 py-3 text-sm outline-none transition focus:border-[var(--bg-accent)] focus:ring-4 focus:ring-[#dfece0]', className)}
        {...props}
      />
      {error ? <span className="text-xs text-red-600">{error}</span> : null}
      {!error && hint ? <span className="text-xs text-[var(--text-muted)]">{hint}</span> : null}
    </label>
  )
}

export default Input
