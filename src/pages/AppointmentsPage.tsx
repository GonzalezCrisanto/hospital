import { useState } from 'react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { DataTable, type TableColumn } from '../components/ui/DataTable'
import { Input } from '../components/ui/Input'
import { PageHeader } from '../components/ui/PageHeader'
import { Select } from '../components/ui/Select'
import { useHospitalStore } from '../hooks/useHospitalStore'

export function AppointmentsPage() {
  const appointments = useHospitalStore((state) => state.appointments)
  const addAppointment = useHospitalStore((state) => state.addAppointment)

  const [form, setForm] = useState({
    patientName: '',
    doctor: '',
    specialty: '',
    date: '',
    status: 'Programada',
  })

  const updateField = (name: string, value: string) => setForm((prev) => ({ ...prev, [name]: value }))

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    addAppointment({
      ...form,
      status: form.status as 'Programada' | 'Confirmada' | 'Cancelada' | 'Completada',
    })
    setForm({ patientName: '', doctor: '', specialty: '', date: '', status: 'Programada' })
  }

  const columns: TableColumn<(typeof appointments)[number]>[] = [
    { key: 'id', header: 'ID' },
    { key: 'patientName', header: 'Paciente' },
    { key: 'doctor', header: 'Profesional' },
    { key: 'specialty', header: 'Especialidad' },
    { key: 'date', header: 'Fecha' },
    { key: 'status', header: 'Estado' },
  ]

  return (
    <div>
      <PageHeader title="Citas" subtitle="Agenda, reprogramacion y control de asistencia" />
      <Card title="Nueva cita" className="mb-6">
        <form className="grid gap-3 md:grid-cols-3" onSubmit={handleSubmit}>
          <Input label="Paciente" required value={form.patientName} onChange={(e) => updateField('patientName', e.target.value)} />
          <Input label="Profesional" required value={form.doctor} onChange={(e) => updateField('doctor', e.target.value)} />
          <Input label="Especialidad" required value={form.specialty} onChange={(e) => updateField('specialty', e.target.value)} />
          <Input label="Fecha y hora" required value={form.date} onChange={(e) => updateField('date', e.target.value)} />
          <Select
            label="Estado"
            value={form.status}
            onChange={(e) => updateField('status', e.target.value)}
            options={[
              { label: 'Programada', value: 'Programada' },
              { label: 'Confirmada', value: 'Confirmada' },
              { label: 'Cancelada', value: 'Cancelada' },
              { label: 'Completada', value: 'Completada' },
            ]}
          />
          <div className="md:col-span-3">
            <Button type="submit">Agregar cita</Button>
          </div>
        </form>
      </Card>
      <Card title="Agenda de citas">
        <DataTable
          columns={columns}
          rows={appointments}
          rowKey="id"
          actions={[
            { label: 'Confirmar', onClick: (row) => alert(`Confirmar ${row.id}`) },
            { label: 'Reprogramar', onClick: (row) => alert(`Reprogramar ${row.id}`), variant: 'secondary' },
          ]}
        />
      </Card>
    </div>
  )
}
