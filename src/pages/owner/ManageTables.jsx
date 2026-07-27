import { useState } from 'react'
import { Plus, Users, RotateCcw } from 'lucide-react'

const initialTables = [
  { id: 1, number: 'T1', capacity: 2, status: 'available' },
  { id: 2, number: 'T2', capacity: 4, status: 'occupied' },
  { id: 3, number: 'T3', capacity: 6, status: 'available' },
  { id: 4, number: 'T4', capacity: 4, status: 'reserved' },
  { id: 5, number: 'T5', capacity: 8, status: 'available' },
  { id: 6, number: 'T6', capacity: 2, status: 'occupied' },
]

function ManageTables() {
  const [tables, setTables] = useState(initialTables)

  const toggleStatus = (id) => {
    setTables(tables.map(t => {
      if (t.id === id) {
        const statuses = ['available', 'occupied', 'reserved']
        const nextIndex = (statuses.indexOf(t.status) + 1) % statuses.length
        return { ...t, status: statuses[nextIndex] }
      }
      return t
    }))
  }

  const getStatusStyle = (status) => ({
    available: 'bg-green-50 border-green-200 text-green-700',
    occupied: 'bg-red-50 border-red-200 text-red-700',
    reserved: 'bg-gold/10 border-gold/30 text-gold-dark',
  }[status])

  const getStatusDot = (status) => ({
    available: 'bg-green-500',
    occupied: 'bg-red-500',
    reserved: 'bg-gold',
  }[status])

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-dark mb-2">Manage Tables</h1>
          <p className="text-gray-500">Track table availability and status</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus className="h-5 w-5" /> Add Table
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {tables.map((table) => (
          <div key={table.id} className={`card p-6 border-2 transition-all hover:shadow-xl ${getStatusStyle(table.status)}`}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-2xl font-display font-bold">Table {table.number}</h3>
                <p className="flex items-center gap-1 mt-1 text-sm opacity-80">
                  <Users className="h-4 w-4" /> {table.capacity} seats
                </p>
              </div>
              <div className={`w-3 h-3 rounded-full ${getStatusDot(table.status)} animate-pulse`} />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium capitalize">{table.status}</span>
              <button onClick={() => toggleStatus(table.id)}
                className="p-2 rounded-lg bg-white/80 hover:bg-white transition-colors shadow-sm">
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex gap-6 justify-center">
        {[
          { label: 'Available', color: 'bg-green-500' },
          { label: 'Occupied', color: 'bg-red-500' },
          { label: 'Reserved', color: 'bg-gold' },
        ].map(s => (
          <div key={s.label} className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${s.color}`} />
            <span className="text-sm text-gray-600">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ManageTables