import { Button } from '../ui/Button'

export function Topbar() {
  return (
    <header className="mb-6 flex flex-col gap-3 rounded-xl bg-white px-4 py-3 shadow-panel md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Sistema hospitalario</p>
        <p className="text-sm font-semibold text-slate-700">Centro de operaciones clinicas</p>
      </div>
      <div className="flex items-center gap-3">
        <input
          className="w-48 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
          placeholder="Buscar paciente o cita..."
        />
        <Button variant="secondary">Notificaciones</Button>
        <div className="rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white">Admin</div>
      </div>
    </header>
  )
}
