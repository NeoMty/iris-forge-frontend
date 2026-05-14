/**
 * Button Component
 * 
 * Purpose: Restrained archive-style button with multiple variants
 * Design: Subtle, not bright orange filled buttons
 * Variants: primary (transparent with border), secondary (muted), ghost (text only)
 */

import { ButtonHTMLAttributes, forwardRef, ReactNode } from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    className, 
    variant = 'primary', 
    size = 'md',
    icon,
    iconPosition = 'left',
    children, 
    disabled,
    ...props 
  }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center gap-2 rounded-archive font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-iris-blue focus-visible:ring-offset-2 focus-visible:ring-offset-archive-black disabled:opacity-50 disabled:cursor-not-allowed'
    
    const variants = {
      primary: 'bg-transparent border border-archive-divider text-text-primary hover:border-iris-blue hover:bg-iris-blue/5',
      secondary: 'bg-archive-charcoal border border-archive-divider text-text-secondary hover:bg-archive-panel hover:text-text-primary',
      ghost: 'text-iris-blue hover:text-cyan-soft hover:bg-iris-blue/5'
    }
    
    const sizes = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-base',
      lg: 'px-6 py-3 text-lg'
    }

    return (
      <button
        ref={ref}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          className
        )}
        disabled={disabled}
        {...props}
      >
        {icon && iconPosition === 'left' && <span className="flex-shrink-0">{icon}</span>}
        {children}
        {icon && iconPosition === 'right' && <span className="flex-shrink-0">{icon}</span>}
      </button>
    )
  }
)

Button.displayName = 'Button'

/**
 * Usage Example:
 * 
 * import { Button } from '@/components/ui/Button'
 * import { ArrowRight } from 'lucide-react'
 * 
 * <Button variant="primary">View Entries</Button>
 * <Button variant="secondary" icon={<ArrowRight size={16} />} iconPosition="right">
 *   Open Collection
 * </Button>
 * <Button variant="ghost">Learn More</Button>
 */
