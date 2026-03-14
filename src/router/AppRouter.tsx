import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { DashboardLayout } from '../layouts/DashboardLayout'
import { AdmissionsPage } from '../pages/AdmissionsPage'
import { AppointmentsPage } from '../pages/AppointmentsPage'
import { BillingPage } from '../pages/BillingPage'
import { DashboardPage } from '../pages/DashboardPage'
import { InventoryPage } from '../pages/InventoryPage'
import { LaboratoryPage } from '../pages/LaboratoryPage'
import { MedicalRecordPage } from '../pages/MedicalRecordPage'
import { NewPatientPage } from '../pages/NewPatientPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { PatientsPage } from '../pages/PatientsPage'
import { PharmacyPage } from '../pages/PharmacyPage'
import { ReportsPage } from '../pages/ReportsPage'
import { UsersPage } from '../pages/UsersPage'

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/dashboard" element={<Navigate to="/" replace />} />
          <Route path="/pacientes" element={<PatientsPage />} />
          <Route path="/pacientes/nuevo" element={<NewPatientPage />} />
          <Route path="/citas" element={<AppointmentsPage />} />
          <Route path="/historia-clinica" element={<MedicalRecordPage />} />
          <Route path="/laboratorio" element={<LaboratoryPage />} />
          <Route path="/farmacia" element={<PharmacyPage />} />
          <Route path="/internaciones" element={<AdmissionsPage />} />
          <Route path="/facturacion" element={<BillingPage />} />
          <Route path="/inventario" element={<InventoryPage />} />
          <Route path="/usuarios" element={<UsersPage />} />
          <Route path="/reportes" element={<ReportsPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}
