import Button from './Button'
import Card from './Card'

function EmptyState({ title, description, actionLabel, onAction }) {
  return (
    <Card className="flex min-h-56 flex-col items-start justify-center gap-4 border-dashed bg-[#fafcf9]">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e7f0e7] text-xl">+</div>
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-[var(--text-primary)]">{title}</h3>
        <p className="max-w-xl text-sm text-[var(--text-muted)]">{description}</p>
      </div>
      {actionLabel ? <Button onClick={onAction}>{actionLabel}</Button> : null}
    </Card>
  )
}

export default EmptyState
