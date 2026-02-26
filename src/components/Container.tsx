import { type ReactNode } from 'react'

type ContainerProps = {
  children: ReactNode
  className?: string
}

/**
 * Reusable boxed content container for sections (except Hero).
 * max-width: 1200px, margin: 0 auto, padding: 0 20px
 */
export function Container({ children, className = '' }: ContainerProps) {
  return (
    <div className={`section-container ${className}`.trim()}>
      {children}
    </div>
  )
}
