import { Button } from './Button'

export type TableColumn<T> = {
  key: keyof T
  header: string
}

type TableAction<T> = {
  label: string
  onClick: (row: T) => void
  variant?: 'primary' | 'secondary' | 'danger'
}

type DataTableProps<T> = {
  columns: TableColumn<T>[]
  rows: T[]
  rowKey: keyof T
  actions?: TableAction<T>[]
}

export function DataTable<T extends Record<string, string | number>>({
  columns,
  rows,
  rowKey,
  actions,
}: DataTableProps<T>) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200">
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              {columns.map((column) => (
                <th key={String(column.key)} className="px-4 py-3 font-semibold">
                  {column.header}
                </th>
              ))}
              {actions?.length ? <th className="px-4 py-3 font-semibold">Acciones</th> : null}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={String(row[rowKey])} className="border-t border-slate-100 hover:bg-slate-50/80">
                {columns.map((column) => (
                  <td key={`${String(row[rowKey])}-${String(column.key)}`} className="px-4 py-3 text-slate-700">
                    {row[column.key]}
                  </td>
                ))}
                {actions?.length ? (
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      {actions.map((action) => (
                        <Button
                          key={action.label}
                          variant={action.variant ?? 'secondary'}
                          className="px-2 py-1 text-xs"
                          onClick={() => action.onClick(row)}
                        >
                          {action.label}
                        </Button>
                      ))}
                    </div>
                  </td>
                ) : null}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
