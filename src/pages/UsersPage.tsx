import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { DataTable, type TableColumn } from '../components/ui/DataTable'
import { Input } from '../components/ui/Input'
import { PageHeader } from '../components/ui/PageHeader'
import { Select } from '../components/ui/Select'
import { useHospitalStore } from '../hooks/useHospitalStore'

export function UsersPage() {
  const users = useHospitalStore((state) => state.users)

  const columns: TableColumn<(typeof users)[number]>[] = [
    { key: 'id', header: 'ID' },
    { key: 'name', header: 'Nombre' },
    { key: 'role', header: 'Rol' },
    { key: 'department', header: 'Area' },
    { key: 'status', header: 'Estado' },
  ]

  return (
    <div>
      <PageHeader title="Usuarios" subtitle="Gestion de cuentas y perfiles internos" />
      <Card title="Nuevo usuario" className="mb-6">
        <form className="grid gap-3 md:grid-cols-3" onSubmit={(e) => e.preventDefault()}>
          <Input label="Nombre" placeholder="Nombre completo" />
          <Select
            label="Rol"
            options={[
              { label: 'Medico', value: 'Medico' },
              { label: 'Enfermero', value: 'Enfermero' },
              { label: 'Administrativo', value: 'Administrativo' },
              { label: 'Laboratorio', value: 'Laboratorio' },
              { label: 'Farmacia', value: 'Farmacia' },
            ]}
          />
          <Input label="Area" placeholder="Servicio" />
          <Select
            label="Estado"
            options={[
              { label: 'Activo', value: 'Activo' },
              { label: 'Inactivo', value: 'Inactivo' },
            ]}
          />
          <div className="md:col-span-3">
            <Button type="submit">Crear usuario</Button>
          </div>
        </form>
      </Card>
      <Card title="Usuarios del sistema">
        <DataTable
          columns={columns}
          rows={users}
          rowKey="id"
          actions={[
            { label: 'Editar', onClick: (row) => alert(`Editar ${row.id}`), variant: 'secondary' },
            { label: 'Desactivar', onClick: (row) => alert(`Desactivar ${row.id}`), variant: 'danger' },
          ]}
        />
      </Card>
    </div>
  )
}
