export type Patient = {
  id: string
  document: string
  fullName: string
  age: number
  gender: 'F' | 'M' | 'Otro'
  phone: string
  status: 'Activo' | 'Internado' | 'Alta'
}

export type Appointment = {
  id: string
  patientName: string
  doctor: string
  specialty: string
  date: string
  status: 'Programada' | 'Confirmada' | 'Cancelada' | 'Completada'
}

export type LabResult = {
  id: string
  patientName: string
  test: string
  date: string
  status: 'Pendiente' | 'En proceso' | 'Validado'
}

export type MedicationOrder = {
  id: string
  patientName: string
  medicine: string
  dosage: string
  status: 'Pendiente' | 'Dispensado' | 'Entregado'
}

export type Admission = {
  id: string
  patientName: string
  ward: string
  bed: string
  physician: string
  status: 'Activa' | 'Alta'
}

export type Invoice = {
  id: string
  patientName: string
  amount: number
  payer: string
  status: 'Pendiente' | 'Pagada' | 'Glosada'
}

export type InventoryItem = {
  id: string
  name: string
  category: string
  stock: number
  minStock: number
  location: string
}

export type UserRecord = {
  id: string
  name: string
  role: string
  department: string
  status: 'Activo' | 'Inactivo'
}

export const dashboardStats = [
  { label: 'Pacientes activos', value: '1,284', delta: '+6.2%' },
  { label: 'Citas hoy', value: '326', delta: '+2.1%' },
  { label: 'Camas ocupadas', value: '82%', delta: '-1.3%' },
  { label: 'Facturacion diaria', value: '$ 58,430', delta: '+9.4%' },
]

export const patientsMock: Patient[] = [
  { id: 'P-001', document: '30111222', fullName: 'Ana Torres', age: 45, gender: 'F', phone: '555-101', status: 'Activo' },
  { id: 'P-002', document: '28999111', fullName: 'Luis Romero', age: 63, gender: 'M', phone: '555-102', status: 'Internado' },
  { id: 'P-003', document: '32234567', fullName: 'Marta Diaz', age: 29, gender: 'F', phone: '555-103', status: 'Alta' },
  { id: 'P-004', document: '27654321', fullName: 'Jorge Rios', age: 52, gender: 'M', phone: '555-104', status: 'Activo' },
]

export const appointmentsMock: Appointment[] = [
  { id: 'C-010', patientName: 'Ana Torres', doctor: 'Dra. Paredes', specialty: 'Cardiologia', date: '2026-03-14 09:30', status: 'Confirmada' },
  { id: 'C-011', patientName: 'Luis Romero', doctor: 'Dr. Figueroa', specialty: 'Clinica', date: '2026-03-14 10:00', status: 'Programada' },
  { id: 'C-012', patientName: 'Marta Diaz', doctor: 'Dra. Ayala', specialty: 'Dermatologia', date: '2026-03-14 11:15', status: 'Completada' },
]

export const labResultsMock: LabResult[] = [
  { id: 'L-200', patientName: 'Ana Torres', test: 'Hemograma', date: '2026-03-13', status: 'Validado' },
  { id: 'L-201', patientName: 'Luis Romero', test: 'Perfil lipidico', date: '2026-03-14', status: 'En proceso' },
  { id: 'L-202', patientName: 'Jorge Rios', test: 'Glucosa', date: '2026-03-14', status: 'Pendiente' },
]

export const medicationOrdersMock: MedicationOrder[] = [
  { id: 'M-110', patientName: 'Luis Romero', medicine: 'Atorvastatina', dosage: '20 mg cada 24 h', status: 'Dispensado' },
  { id: 'M-111', patientName: 'Ana Torres', medicine: 'Metformina', dosage: '500 mg cada 12 h', status: 'Pendiente' },
  { id: 'M-112', patientName: 'Jorge Rios', medicine: 'Losartan', dosage: '50 mg cada 24 h', status: 'Entregado' },
]

export const admissionsMock: Admission[] = [
  { id: 'I-901', patientName: 'Luis Romero', ward: 'UCI', bed: 'UCI-12', physician: 'Dr. Figueroa', status: 'Activa' },
  { id: 'I-902', patientName: 'Clara Montes', ward: 'Piso 3', bed: 'P3-08', physician: 'Dra. Paredes', status: 'Activa' },
]

export const invoicesMock: Invoice[] = [
  { id: 'F-700', patientName: 'Ana Torres', amount: 210.5, payer: 'Seguro Vida', status: 'Pendiente' },
  { id: 'F-701', patientName: 'Luis Romero', amount: 1820, payer: 'Particular', status: 'Pagada' },
  { id: 'F-702', patientName: 'Jorge Rios', amount: 650, payer: 'Medicare Plus', status: 'Glosada' },
]

export const inventoryMock: InventoryItem[] = [
  { id: 'INV-10', name: 'Guantes nitrilo', category: 'Descartables', stock: 430, minStock: 200, location: 'Almacen A' },
  { id: 'INV-11', name: 'Jeringas 5 ml', category: 'Descartables', stock: 120, minStock: 150, location: 'Almacen B' },
  { id: 'INV-12', name: 'Oxigeno medicinal', category: 'Gases', stock: 38, minStock: 20, location: 'Deposito central' },
]

export const usersMock: UserRecord[] = [
  { id: 'U-01', name: 'Camila Vega', role: 'Medico', department: 'Cardiologia', status: 'Activo' },
  { id: 'U-02', name: 'Nicolas Vivas', role: 'Enfermero', department: 'Urgencias', status: 'Activo' },
  { id: 'U-03', name: 'Rocio Campos', role: 'Administrativo', department: 'Admisiones', status: 'Inactivo' },
]

export const reportRowsMock = [
  { id: 'R-1', metric: 'Tiempo promedio de espera', value: '18 min', trend: 'Mejora' },
  { id: 'R-2', metric: 'Rotacion de camas', value: '2.4 / semana', trend: 'Estable' },
  { id: 'R-3', metric: 'No show en citas', value: '7.8%', trend: 'Alerta' },
]
