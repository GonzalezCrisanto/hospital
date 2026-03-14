import { create } from 'zustand'
import {
  admissionsMock,
  appointmentsMock,
  inventoryMock,
  invoicesMock,
  labResultsMock,
  medicationOrdersMock,
  patientsMock,
  reportRowsMock,
  usersMock,
  type Admission,
  type Appointment,
  type InventoryItem,
  type Invoice,
  type LabResult,
  type MedicationOrder,
  type Patient,
  type UserRecord,
} from '../mock/data'

type HospitalState = {
  patients: Patient[]
  appointments: Appointment[]
  labResults: LabResult[]
  medicationOrders: MedicationOrder[]
  admissions: Admission[]
  invoices: Invoice[]
  inventory: InventoryItem[]
  users: UserRecord[]
  reports: typeof reportRowsMock
  addPatient: (patient: Omit<Patient, 'id'>) => void
  addAppointment: (appointment: Omit<Appointment, 'id'>) => void
}

export const useHospitalStore = create<HospitalState>((set, get) => ({
  patients: patientsMock,
  appointments: appointmentsMock,
  labResults: labResultsMock,
  medicationOrders: medicationOrdersMock,
  admissions: admissionsMock,
  invoices: invoicesMock,
  inventory: inventoryMock,
  users: usersMock,
  reports: reportRowsMock,
  addPatient: (patient) => {
    const nextId = `P-${String(get().patients.length + 1).padStart(3, '0')}`
    set((state) => ({
      patients: [{ ...patient, id: nextId }, ...state.patients],
    }))
  },
  addAppointment: (appointment) => {
    const nextId = `C-${String(get().appointments.length + 10).padStart(3, '0')}`
    set((state) => ({
      appointments: [{ ...appointment, id: nextId }, ...state.appointments],
    }))
  },
}))
