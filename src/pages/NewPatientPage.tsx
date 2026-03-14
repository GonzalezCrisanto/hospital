import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { PageHeader } from '../components/ui/PageHeader'
import { Select } from '../components/ui/Select'
import { useHospitalStore } from '../hooks/useHospitalStore'

export function NewPatientPage() {
  const navigate = useNavigate()
  const addPatient = useHospitalStore((state) => state.addPatient)

  const [form, setForm] = useState({
    document: '',
    fullName: '',
    age: '0',
    gender: 'F',
    phone: '',
    status: 'Activo',
  })

  const updateField = (name: string, value: string) => setForm((prev) => ({ ...prev, [name]: value }))

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    addPatient({
      document: form.document,
      fullName: form.fullName,
      age: Number(form.age),
      gender: form.gender as 'F' | 'M' | 'Otro',
      phone: form.phone,
      status: form.status as 'Activo' | 'Internado' | 'Alta',
    })
    navigate('/pacientes')
  }

  return (
    <div>
      <PageHeader title="Nuevo Paciente" subtitle="Registro administrativo inicial" />
      <Card title="Formulario de alta de paciente">
        <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
          <Input label="Documento" required value={form.document} onChange={(e) => updateField('document', e.target.value)} />
          <Input label="Nombre completo" required value={form.fullName} onChange={(e) => updateField('fullName', e.target.value)} />
          <Input label="Edad" type="number" min={0} value={form.age} onChange={(e) => updateField('age', e.target.value)} />
          <Input label="Telefono" value={form.phone} onChange={(e) => updateField('phone', e.target.value)} />
          <Select
            label="Genero"
            value={form.gender}
            onChange={(e) => updateField('gender', e.target.value)}
            options={[
              { label: 'F', value: 'F' },
              { label: 'M', value: 'M' },
              { label: 'Otro', value: 'Otro' },
            ]}
          />
          <Select
            label="Estado"
            value={form.status}
            onChange={(e) => updateField('status', e.target.value)}
            options={[
              { label: 'Activo', value: 'Activo' },
              { label: 'Internado', value: 'Internado' },
              { label: 'Alta', value: 'Alta' },
            ]}
          />
          <div className="md:col-span-2 flex gap-3">
            <Button type="submit">Guardar paciente</Button>
            <Button type="button" variant="secondary" onClick={() => navigate('/pacientes')}>
              Cancelar
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
