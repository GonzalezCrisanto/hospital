import { NavLink } from 'react-router-dom'
import { appRoutes } from '../../router/routes'

export function Sidebar() {
  return (
    <aside className="w-full border-r border-slate-200 bg-slate-900 text-slate-100 lg:w-64">
      <div className="px-4 py-5">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Hospital</p>
        <h2 className="mt-1 text-lg font-bold">Core Management</h2>
      </div>
      <nav className="space-y-1 px-2 pb-4">
        {appRoutes.map((route) => (
          <NavLink
            key={route.path}
            to={route.path}
            className={({ isActive }) =>
              `block rounded-lg px-3 py-2 text-sm transition ${
                isActive ? 'bg-brand-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`
            }
          >
            {route.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
