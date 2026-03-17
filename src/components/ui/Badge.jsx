import { cn } from '../../lib/cn'

const tones = {
  success: 'bg-[#e6f3e8] text-[#27613c]',
  warning: 'bg-[#fff2db] text-[#915d06]',
  neutral: 'bg-[#eef2ef] text-[#52665c]',
  accent: 'bg-[#e3efe3] text-[#2f5e35]',
}

function Badge({ tone = 'neutral', className, children }) {
  return <span className={cn('inline-flex rounded-full px-3 py-1 text-xs font-semibold', tones[tone], className)}>{children}</span>
}

export default Badge
