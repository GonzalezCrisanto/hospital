type StatCardProps = {
  label: string
  value: string
  delta: string
}

export function StatCard({ label, value, delta }: StatCardProps) {
  const positive = delta.startsWith('+')

  return (
    <article className="rounded-xl bg-white p-4 shadow-panel">
      <p className="text-sm text-slate-500">{label}</p>
      <div className="mt-2 flex items-end justify-between">
        <p className="text-2xl font-bold text-slate-900">{value}</p>
        <p className={`text-xs font-semibold ${positive ? 'text-emerald-600' : 'text-rose-600'}`}>{delta}</p>
      </div>
    </article>
  )
}
