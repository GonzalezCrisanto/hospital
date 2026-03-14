import type { PropsWithChildren } from 'react'

type CardProps = PropsWithChildren<{
  title?: string
  action?: React.ReactNode
  className?: string
}>

export function Card({ title, action, className = '', children }: CardProps) {
  return (
    <section className={`rounded-xl bg-white p-5 shadow-panel ${className}`}>
      {(title || action) && (
        <header className="mb-4 flex items-center justify-between gap-3">
          {title ? <h3 className="text-base font-semibold text-slate-800">{title}</h3> : <span />}
          {action}
        </header>
      )}
      {children}
    </section>
  )
}
