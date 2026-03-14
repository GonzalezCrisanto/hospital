import { useMemo, useState } from 'react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { DataTable, type TableColumn } from '../components/ui/DataTable'
import { Input } from '../components/ui/Input'
import { PageHeader } from '../components/ui/PageHeader'
import { Select } from '../components/ui/Select'
import { useHospitalStore } from '../hooks/useHospitalStore'

const notesMock = [
  { id: 'HC-01', date: '2026-03-13', author: 'Dra. Paredes', note: 'Paciente estable, continuar monitoreo.' },
  { id: 'HC-02', date: '2026-03-12', author: 'Dr. Figueroa', note: 'Se ajusta medicacion antihipertensiva.' },
]

export function MedicalRecordPage() {
  const patients = useHospitalStore((state) => state.patients)
  const [selectedPatient, setSelectedPatient] = useState(patients[0]?.id ?? '')
  const [newNote, setNewNote] = useState('')

  const currentPatient = useMemo(
    () => patients.find((patient) => patient.id === selectedPatient),
    [patients, selectedPatient],
  )

  const columns: TableColumn<(typeof notesMock)[number]>[] = [
    { key: 'id', header: 'ID' },
    { key: 'date', header: 'Fecha' },
    { key: 'author', header: 'Profesional' },
    { key: 'note', header: 'Evolucion' },
  ]

  return (
    <div>
      <PageHeader title="Historia Clinica" subtitle="Registro longitudinal de atenciones" />
      <Card title="Resumen del paciente" className="mb-6">
        <div className="grid gap-3 md:grid-cols-3">
          <Select
            label="Paciente"
            value={selectedPatient}
            onChange={(e) => setSelectedPatient(e.target.value)}
            options={patients.map((patient) => ({ label: `${patient.fullName} (${patient.id})`, value: patient.id }))}
          />
          <Input label="Estado actual" value={currentPatient?.status ?? ''} readOnly />
          <Input label="Contacto" value={currentPatient?.phone ?? ''} readOnly />
        </div>
      </Card>
      <Card title="Nueva evolucion" className="mb-6">
        <div className="flex flex-col gap-3">
          <Input label="Nota clinica" value={newNote} onChange={(e) => setNewNote(e.target.value)} placeholder="Describa hallazgos y conducta" />
          <div>
            <Button onClick={() => alert(`Guardar evolucion para ${currentPatient?.fullName}: ${newNote}`)}>
              Guardar nota
            </Button>
          </div>
        </div>
      </Card>
      <Card title="Evoluciones registradas">
        <DataTable
          columns={columns}
          rows={notesMock}
          rowKey="id"
          actions={[{ label: 'Ver detalle', onClick: (row) => alert(`Abrir nota ${row.id}`), variant: 'secondary' }]}
        />
      </Card>
    </div>
  )
}
