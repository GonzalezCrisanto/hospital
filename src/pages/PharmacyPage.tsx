import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { DataTable, type TableColumn } from '../components/ui/DataTable'
import { Input } from '../components/ui/Input'
import { PageHeader } from '../components/ui/PageHeader'
import { Select } from '../components/ui/Select'
import { useHospitalStore } from '../hooks/useHospitalStore'

export function PharmacyPage() {
  const medicationOrders = useHospitalStore((state) => state.medicationOrders)

  const columns: TableColumn<(typeof medicationOrders)[number]>[] = [
    { key: 'id', header: 'ID' },
    { key: 'patientName', header: 'Paciente' },
    { key: 'medicine', header: 'Medicamento' },
    { key: 'dosage', header: 'Dosis' },
    { key: 'status', header: 'Estado' },
  ]

  return (
    <div>
      <PageHeader title="Farmacia" subtitle="Validacion y dispensacion de medicamentos" />
      <Card title="Nueva orden farmaceutica" className="mb-6">
        <form className="grid gap-3 md:grid-cols-3" onSubmit={(e) => e.preventDefault()}>
          <Input label="Paciente" placeholder="Nombre" />
          <Input label="Medicamento" placeholder="Nombre comercial o generico" />
          <Input label="Dosis" placeholder="Ej. 500 mg cada 12 h" />
          <Select
            label="Estado"
            options={[
              { label: 'Pendiente', value: 'Pendiente' },
              { label: 'Dispensado', value: 'Dispensado' },
              { label: 'Entregado', value: 'Entregado' },
            ]}
          />
          <div className="md:col-span-3">
            <Button type="submit">Registrar orden</Button>
          </div>
        </form>
      </Card>
      <Card title="Ordenes de farmacia">
        <DataTable
          columns={columns}
          rows={medicationOrders}
          rowKey="id"
          actions={[
            { label: 'Aprobar', onClick: (row) => alert(`Aprobar ${row.id}`) },
            { label: 'Dispensar', onClick: (row) => alert(`Dispensar ${row.id}`), variant: 'secondary' },
          ]}
        />
      </Card>
    </div>
  )
}
