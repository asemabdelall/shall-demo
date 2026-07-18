import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'sale' | 'new' | 'limited'
  className?: string
}

const variants = {
  default: 'bg-secondary text-foreground',
  sale: 'bg-destructive text-destructive-foreground',
  new: 'bg-primary text-primary-foreground',
  limited: 'bg-accent text-accent-foreground',
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-medium tracking-wide uppercase',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
