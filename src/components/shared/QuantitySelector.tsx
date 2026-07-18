'use client'

import { Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'

interface QuantitySelectorProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  className?: string
}

export function QuantitySelector({ value, onChange, min = 1, max = 99, className }: QuantitySelectorProps) {
  return (
    <div className={cn('flex items-center border border-border rounded-xl', className)}>
      <button
        onClick={() => onChange(Math.min(value + 1, max))}
        className="p-2.5 hover:bg-secondary transition-colors rounded-xl"
        disabled={value >= max}
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
      <span className="w-10 text-center text-sm font-medium">{value}</span>
      <button
        onClick={() => onChange(Math.max(value - 1, min))}
        className="p-2.5 hover:bg-secondary transition-colors rounded-xl"
        disabled={value <= min}
      >
        <Minus className="w-3.5 h-3.5" />
      </button>
    </div>
  )
}
