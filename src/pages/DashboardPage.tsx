import { useEffect, useState } from 'react'
import { Card } from '../components/ui/Card'
import { DataTable, type TableColumn } from '../components/ui/DataTable'
import { PageHeader } from '../components/ui/PageHeader'
import { StatCard } from '../components/ui/StatCard'
import { useHospitalStore } from '../hooks/useHospitalStore'
import { mockApi } from '../services/mockApi'

type DashboardStat = {
  label: string
  value: string
  delta: string
}

export function DashboardPage() {
  const patients = useHospitalStore((state) => state.patients)
  const [stats, setStats] = useState<DashboardStat[]>([])

  useEffect(() => {
    void mockApi.getDashboardStats().then(setStats)
  }, [])

  const patientColumns: TableColumn<(typeof patients)[number]>[] = [
    { key: 'id', header: 'ID' },
    { key: 'fullName', header: 'Paciente' },
    { key: 'age', header: 'Edad' },
    { key: 'status', header: 'Estado' },
    { key: 'phone', header: 'Contacto' },
  ]

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Resumen operativo del hospital en tiempo real"
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} label={stat.label} value={stat.value} delta={stat.delta} />
        ))}
      </div>
      <Card title="Pacientes recientes">
        <DataTable
          columns={patientColumns}
          rows={patients.slice(0, 6)}
          rowKey="id"
          actions={[
            { label: 'Ver', onClick: (row) => alert(`Ver perfil de ${row.fullName}`) },
            { label: 'Editar', onClick: (row) => alert(`Editar ${row.id}`), variant: 'secondary' },
          ]}
        />
      </Card>
    </div>
  )
}
