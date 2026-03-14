import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { DataTable, type TableColumn } from '../components/ui/DataTable'
import { Input } from '../components/ui/Input'
import { PageHeader } from '../components/ui/PageHeader'
import { Select } from '../components/ui/Select'
import { useHospitalStore } from '../hooks/useHospitalStore'

export function ReportsPage() {
  const reports = useHospitalStore((state) => state.reports)

  const columns: TableColumn<(typeof reports)[number]>[] = [
    { key: 'id', header: 'ID' },
    { key: 'metric', header: 'Indicador' },
    { key: 'value', header: 'Valor' },
    { key: 'trend', header: 'Tendencia' },
  ]

  return (
    <div>
      <PageHeader title="Reportes" subtitle="Analitica clinica y financiera" />
      <Card title="Filtros de reporte" className="mb-6">
        <form className="grid gap-3 md:grid-cols-4" onSubmit={(e) => e.preventDefault()}>
          <Select
            label="Tipo"
            options={[
              { label: 'Operativo', value: 'operativo' },
              { label: 'Clinico', value: 'clinico' },
              { label: 'Financiero', value: 'financiero' },
            ]}
          />
          <Input label="Desde" type="date" />
          <Input label="Hasta" type="date" />
          <Select
            label="Sede"
            options={[
              { label: 'Central', value: 'central' },
              { label: 'Norte', value: 'norte' },
              { label: 'Sur', value: 'sur' },
            ]}
          />
          <div className="md:col-span-4 flex gap-3">
            <Button type="submit">Generar reporte</Button>
            <Button type="button" variant="secondary" onClick={() => alert('Exportar a Excel')}>
              Exportar
            </Button>
          </div>
        </form>
      </Card>
      <Card title="Resultados">
        <DataTable
          columns={columns}
          rows={reports}
          rowKey="id"
          actions={[{ label: 'Ver detalle', onClick: (row) => alert(`Detalle ${row.id}`), variant: 'secondary' }]}
        />
      </Card>
    </div>
  )
}
