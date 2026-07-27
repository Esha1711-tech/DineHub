import DataTable from '../../components/DataTable/DataTable'
import { CheckCircle, XCircle } from 'lucide-react'

const reservations = [
  { id: 'RES-001', customer: 'Ahmed Khan', date: '2026-07-15', time: '7:00 PM', guests: 4, table: 'T5', status: 'Confirmed' },
  { id: 'RES-002', customer: 'Fatima Ali', date: '2026-07-18', time: '8:00 PM', guests: 2, table: 'T2', status: 'Pending' },
  { id: 'RES-003', customer: 'Usman Tariq', date: '2026-07-12', time: '6:30 PM', guests: 6, table: 'T3', status: 'Completed' },
  { id: 'RES-004', customer: 'Ayesha Malik', date: '2026-07-20', time: '7:30 PM', guests: 3, table: 'T1', status: 'Confirmed' },
]

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'customer', label: 'Customer' },
  { key: 'date', label: 'Date' },
  { key: 'time', label: 'Time' },
  { key: 'guests', label: 'Guests' },
  { key: 'table', label: 'Table' },
  {
    key: 'status',
    label: 'Status',
    render: (row) => (
      <span className={`badge ${row.status === 'Confirmed' ? 'bg-green-100 text-green-700' : row.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-700'}`}>
        {row.status}
      </span>
    )
  },
  {
    key: 'actions',
    label: 'Actions',
    render: () => (
      <div className="flex gap-2">
        <button className="p-1.5 text-green-500 hover:bg-green-50 rounded-lg transition-colors"><CheckCircle className="h-4 w-4" /></button>
        <button className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><XCircle className="h-4 w-4" /></button>
      </div>
    )
  },
]

function OwnerReservations() {
  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-display font-bold text-dark mb-2">Reservations</h1>
      <p className="text-gray-500 mb-8">Manage all table bookings</p>
      <DataTable columns={columns} data={reservations} />
    </div>
  )
}

export default OwnerReservations