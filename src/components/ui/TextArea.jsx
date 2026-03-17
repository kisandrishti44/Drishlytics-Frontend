import { cn } from '../../lib/cn'

function TextArea({ label, className, ...props }) {
  return (
    <label className="block space-y-2">
      {label ? <span className="text-sm font-medium text-[var(--text-primary)]">{label}</span> : null}
      <textarea
        className={cn('min-h-28 w-full rounded-2xl border border-[var(--border-soft)] bg-white px-4 py-3 text-sm outline-none transition focus:border-[var(--bg-accent)] focus:ring-4 focus:ring-[#dfece0]', className)}
        {...props}
      />
    </label>
  )
}

export default TextArea
