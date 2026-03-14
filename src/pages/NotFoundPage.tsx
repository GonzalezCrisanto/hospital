import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
      <div className="w-full max-w-md rounded-xl bg-white p-8 text-center shadow-panel">
        <p className="text-sm uppercase tracking-[0.2em] text-slate-400">404</p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900">Pagina no encontrada</h1>
        <p className="mt-2 text-sm text-slate-500">La ruta solicitada no existe dentro del sistema.</p>
        <Link
          to="/"
          className="mt-5 inline-block rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          Volver al dashboard
        </Link>
      </div>
    </div>
  )
}
