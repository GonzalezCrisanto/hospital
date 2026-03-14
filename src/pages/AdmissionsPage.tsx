import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { DataTable, type TableColumn } from '../components/ui/DataTable'
import { Input } from '../components/ui/Input'
import { PageHeader } from '../components/ui/PageHeader'
import { Select } from '../components/ui/Select'
import { useHospitalStore } from '../hooks/useHospitalStore'

export function AdmissionsPage() {
  const admissions = useHospitalStore((state) => state.admissions)

  const columns: TableColumn<(typeof admissions)[number]>[] = [
    { key: 'id', header: 'ID' },
    { key: 'patientName', header: 'Paciente' },
    { key: 'ward', header: 'Sala' },
    { key: 'bed', header: 'Cama' },
    { key: 'physician', header: 'Medico tratante' },
    { key: 'status', header: 'Estado' },
  ]

  return (
    <div>
      <PageHeader title="Internaciones" subtitle="Gestion de camas y episodios de hospitalizacion" />
      <Card title="Ingreso de internacion" className="mb-6">
        <form className="grid gap-3 md:grid-cols-3" onSubmit={(e) => e.preventDefault()}>
          <Input label="Paciente" placeholder="Nombre del paciente" />
          <Input label="Sala" placeholder="Piso/Unidad" />
          <Input label="Cama" placeholder="Codigo cama" />
          <Input label="Medico tratante" placeholder="Profesional" />
          <Select
            label="Estado"
            options={[
              { label: 'Activa', value: 'Activa' },
              { label: 'Alta', value: 'Alta' },
            ]}
          />
          <div className="md:col-span-3">
            <Button type="submit">Registrar ingreso</Button>
          </div>
        </form>
      </Card>
      <Card title="Internaciones activas">
        <DataTable
          columns={columns}
          rows={admissions}
          rowKey="id"
          actions={[
            { label: 'Trasladar', onClick: (row) => alert(`Trasladar ${row.id}`), variant: 'secondary' },
            { label: 'Dar alta', onClick: (row) => alert(`Alta ${row.id}`) },
          ]}
        />
      </Card>
    </div>
  )
}
