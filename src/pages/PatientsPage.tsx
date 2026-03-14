import { useState } from 'react'
import { Card } from '../components/ui/Card'
import { DataTable, type TableColumn } from '../components/ui/DataTable'
import { Input } from '../components/ui/Input'
import { PageHeader } from '../components/ui/PageHeader'
import { Select } from '../components/ui/Select'
import { useHospitalStore } from '../hooks/useHospitalStore'

export function PatientsPage() {
  const patients = useHospitalStore((state) => state.patients)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('Todos')

  const filtered = patients.filter((patient) => {
    const byName = patient.fullName.toLowerCase().includes(search.toLowerCase())
    const byStatus = status === 'Todos' || patient.status === status
    return byName && byStatus
  })

  const columns: TableColumn<(typeof patients)[number]>[] = [
    { key: 'id', header: 'ID' },
    { key: 'document', header: 'Documento' },
    { key: 'fullName', header: 'Nombre' },
    { key: 'age', header: 'Edad' },
    { key: 'gender', header: 'Genero' },
    { key: 'status', header: 'Estado' },
  ]

  return (
    <div>
      <PageHeader title="Pacientes" subtitle="Gestion y seguimiento administrativo" />
      <Card title="Filtros de busqueda" className="mb-6">
        <div className="grid gap-3 md:grid-cols-3">
          <Input label="Nombre" placeholder="Ej. Ana Torres" value={search} onChange={(e) => setSearch(e.target.value)} />
          <Select
            label="Estado"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            options={[
              { label: 'Todos', value: 'Todos' },
              { label: 'Activo', value: 'Activo' },
              { label: 'Internado', value: 'Internado' },
              { label: 'Alta', value: 'Alta' },
            ]}
          />
        </div>
      </Card>
      <Card title="Listado de pacientes">
        <DataTable
          columns={columns}
          rows={filtered}
          rowKey="id"
          actions={[
            { label: 'Ficha', onClick: (row) => alert(`Abrir ficha ${row.id}`) },
            { label: 'Admitir', onClick: (row) => alert(`Admitir ${row.fullName}`), variant: 'primary' },
            { label: 'Eliminar', onClick: (row) => alert(`Eliminar ${row.id}`), variant: 'danger' },
          ]}
        />
      </Card>
    </div>
  )
}
