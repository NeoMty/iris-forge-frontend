/**
 * Input Component
 * 
 * Purpose: Search-friendly input with subtle styling
 * Design: Soft border, blue focus ring, optional icon slot
 * Usage: Search bars, forms, filters
 */

import { InputHTMLAttributes, forwardRef, ReactNode } from 'react'
import { cn } from '@/lib/utils'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, icon, iconPosition = 'left', type = 'text', ...props }, ref) => {
    if (icon) {
      return (
        <div className="relative">
          {iconPosition === 'left' && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none">
              {icon}
            </div>
          )}
          <input
            type={type}
            className={cn(
              'w-full rounded-archive border border-archive-divider bg-archive-charcoal px-4 py-2.5 text-text-primary placeholder:text-text-muted',
              'transition-colors duration-200',
              'focus:outline-none focus:ring-2 focus:ring-iris-blue focus:border-iris-blue',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              iconPosition === 'left' && 'pl-10',
              iconPosition === 'right' && 'pr-10',
              className
            )}
            ref={ref}
            {...props}
          />
          {iconPosition === 'right' && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none">
              {icon}
            </div>
          )}
        </div>
      )
    }

    return (
      <input
        type={type}
        className={cn(
          'w-full rounded-archive border border-archive-divider bg-archive-charcoal px-4 py-2.5 text-text-primary placeholder:text-text-muted',
          'transition-colors duration-200',
          'focus:outline-none focus:ring-2 focus:ring-iris-blue focus:border-iris-blue',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)

Input.displayName = 'Input'

/**
 * Usage Example:
 * 
 * import { Input } from '@/components/ui/Input'
 * import { Search } from 'lucide-react'
 * 
 * <Input 
 *   placeholder="Search records, mythics, prophecies..." 
 *   icon={<Search size={18} />}
 * />
 * 
 * <Input 
 *   type="email" 
 *   placeholder="Enter your email"
 * />
 */
