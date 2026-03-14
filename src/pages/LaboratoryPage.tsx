import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { DataTable, type TableColumn } from '../components/ui/DataTable'
import { Input } from '../components/ui/Input'
import { PageHeader } from '../components/ui/PageHeader'
import { Select } from '../components/ui/Select'
import { useHospitalStore } from '../hooks/useHospitalStore'

export function LaboratoryPage() {
  const labResults = useHospitalStore((state) => state.labResults)

  const columns: TableColumn<(typeof labResults)[number]>[] = [
    { key: 'id', header: 'ID' },
    { key: 'patientName', header: 'Paciente' },
    { key: 'test', header: 'Estudio' },
    { key: 'date', header: 'Fecha' },
    { key: 'status', header: 'Estado' },
  ]

  return (
    <div>
      <PageHeader title="Laboratorio" subtitle="Solicitudes, procesamiento y validacion" />
      <Card title="Registrar muestra" className="mb-6">
        <form className="grid gap-3 md:grid-cols-3" onSubmit={(e) => e.preventDefault()}>
          <Input label="Paciente" placeholder="Nombre del paciente" />
          <Input label="Estudio" placeholder="Hemograma, PCR, etc." />
          <Select
            label="Prioridad"
            options={[
              { label: 'Normal', value: 'normal' },
              { label: 'Urgente', value: 'urgente' },
              { label: 'Critica', value: 'critica' },
            ]}
          />
          <div className="md:col-span-3">
            <Button type="submit">Guardar solicitud</Button>
          </div>
        </form>
      </Card>
      <Card title="Bandeja de resultados">
        <DataTable
          columns={columns}
          rows={labResults}
          rowKey="id"
          actions={[
            { label: 'Validar', onClick: (row) => alert(`Validar ${row.id}`) },
            { label: 'Publicar', onClick: (row) => alert(`Publicar ${row.id}`), variant: 'secondary' },
          ]}
        />
      </Card>
    </div>
  )
}
