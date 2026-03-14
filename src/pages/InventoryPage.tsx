import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { DataTable, type TableColumn } from '../components/ui/DataTable'
import { Input } from '../components/ui/Input'
import { PageHeader } from '../components/ui/PageHeader'
import { Select } from '../components/ui/Select'
import { useHospitalStore } from '../hooks/useHospitalStore'

export function InventoryPage() {
  const inventory = useHospitalStore((state) => state.inventory)

  const columns: TableColumn<(typeof inventory)[number]>[] = [
    { key: 'id', header: 'ID' },
    { key: 'name', header: 'Insumo' },
    { key: 'category', header: 'Categoria' },
    { key: 'stock', header: 'Stock actual' },
    { key: 'minStock', header: 'Minimo' },
    { key: 'location', header: 'Ubicacion' },
  ]

  return (
    <div>
      <PageHeader title="Inventario" subtitle="Control de insumos y reposicion" />
      <Card title="Ingreso de insumo" className="mb-6">
        <form className="grid gap-3 md:grid-cols-3" onSubmit={(e) => e.preventDefault()}>
          <Input label="Insumo" placeholder="Nombre" />
          <Input label="Categoria" placeholder="Categoria" />
          <Input label="Stock" type="number" placeholder="0" />
          <Input label="Stock minimo" type="number" placeholder="0" />
          <Select
            label="Ubicacion"
            options={[
              { label: 'Almacen A', value: 'Almacen A' },
              { label: 'Almacen B', value: 'Almacen B' },
              { label: 'Deposito central', value: 'Deposito central' },
            ]}
          />
          <div className="md:col-span-3">
            <Button type="submit">Registrar insumo</Button>
          </div>
        </form>
      </Card>
      <Card title="Stock disponible">
        <DataTable
          columns={columns}
          rows={inventory}
          rowKey="id"
          actions={[
            { label: 'Ajustar', onClick: (row) => alert(`Ajustar ${row.id}`), variant: 'secondary' },
            { label: 'Solicitar compra', onClick: (row) => alert(`Solicitar compra de ${row.name}`) },
          ]}
        />
      </Card>
    </div>
  )
}
