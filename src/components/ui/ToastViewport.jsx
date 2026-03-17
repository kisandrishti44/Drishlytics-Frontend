import { cn } from '../../lib/cn'

function ToastViewport({ toasts, onDismiss }) {
  return (
    <div className="pointer-events-none fixed right-4 top-4 z-50 flex w-full max-w-sm flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            'pointer-events-auto rounded-3xl border border-[var(--border-soft)] bg-white px-4 py-3 shadow-lg',
            toast.tone === 'danger' && 'border-red-200 bg-red-50',
            toast.tone === 'success' && 'border-green-200 bg-green-50',
          )}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-[var(--text-primary)]">{toast.title}</p>
              {toast.description ? <p className="mt-1 text-sm text-[var(--text-muted)]">{toast.description}</p> : null}
            </div>
            <button className="text-sm text-[var(--text-muted)]" onClick={() => onDismiss(toast.id)}>Close</button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ToastViewport
