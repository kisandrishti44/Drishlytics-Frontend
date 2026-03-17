import { cn } from '../../lib/cn'

function Card({ className, children }) {
  return <div className={cn('card-surface rounded-[28px] p-5 md:p-6', className)}>{children}</div>
}

export default Card
