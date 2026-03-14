import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { DataTable, type TableColumn } from '../components/ui/DataTable'
import { Input } from '../components/ui/Input'
import { PageHeader } from '../components/ui/PageHeader'
import { Select } from '../components/ui/Select'
import { useHospitalStore } from '../hooks/useHospitalStore'

export function BillingPage() {
  const invoices = useHospitalStore((state) => state.invoices)

  const columns: TableColumn<(typeof invoices)[number]>[] = [
    { key: 'id', header: 'ID' },
    { key: 'patientName', header: 'Paciente' },
    { key: 'amount', header: 'Monto' },
    { key: 'payer', header: 'Pagador' },
    { key: 'status', header: 'Estado' },
  ]

  return (
    <div>
      <PageHeader title="Facturacion" subtitle="Cargos, cobros y conciliaciones" />
      <Card title="Nueva factura" className="mb-6">
        <form className="grid gap-3 md:grid-cols-3" onSubmit={(e) => e.preventDefault()}>
          <Input label="Paciente" placeholder="Nombre" />
          <Input label="Monto" type="number" placeholder="0.00" />
          <Input label="Pagador" placeholder="Seguro o particular" />
          <Select
            label="Estado"
            options={[
              { label: 'Pendiente', value: 'Pendiente' },
              { label: 'Pagada', value: 'Pagada' },
              { label: 'Glosada', value: 'Glosada' },
            ]}
          />
          <div className="md:col-span-3">
            <Button type="submit">Emitir factura</Button>
          </div>
        </form>
      </Card>
      <Card title="Facturas del dia">
        <DataTable
          columns={columns}
          rows={invoices}
          rowKey="id"
          actions={[
            { label: 'Cobrar', onClick: (row) => alert(`Cobrar ${row.id}`) },
            { label: 'Ver detalle', onClick: (row) => alert(`Detalle ${row.id}`), variant: 'secondary' },
          ]}
        />
      </Card>
    </div>
  )
}
