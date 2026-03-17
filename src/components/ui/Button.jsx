import { cn } from '../../lib/cn'

const tones = {
  primary: 'bg-[var(--bg-accent)] text-white hover:bg-[#5c955f]',
  secondary: 'bg-white text-[var(--text-primary)] hover:bg-[var(--bg-panel)]',
  ghost: 'bg-transparent text-[var(--text-primary)] hover:bg-white/70',
  warn: 'bg-[var(--bg-warn)] text-[#3d2b08] hover:bg-[#e2a53d]',
}

function Button({ className, tone = 'primary', type = 'button', ...props }) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center rounded-2xl px-4 py-2.5 text-sm font-semibold transition duration-200 disabled:cursor-not-allowed disabled:opacity-50',
        tones[tone],
        className,
      )}
      {...props}
    />
  )
}

export default Button
