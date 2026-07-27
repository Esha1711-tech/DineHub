import { useState } from 'react'
import { Search, CheckCircle, XCircle, Eye } from 'lucide-react'
import DataTable from '../../components/DataTable/DataTable'

const allRestaurants = [
  { id: 1, name: 'Spice Garden', owner: 'Ali Hassan', location: 'Lahore', status: 'Approved', rating: 4.8, joined: '2026-01-10' },
  { id: 2, name: 'BBQ Tonight', owner: 'Kamran Khan', location: 'Karachi', status: 'Approved', rating: 4.6, joined: '2026-02-15' },
  { id: 3, name: 'New Cafe', owner: 'Sara Ahmad', location: 'Islamabad', status: 'Pending', rating: 0, joined: '2026-07-10' },
  { id: 4, name: 'Tandoori House', owner: 'Imran Malik', location: 'Lahore', status: 'Rejected', rating: 0, joined: '2026-05-20' },
]

const columns = [
  { key: 'name', label: 'Restaurant' },
  { key: 'owner', label: 'Owner' },
  { key: 'location', label: 'Location' },
  { key: 'rating', label: 'Rating', render: (row) => row.rating > 0 ? <span className="text-gold font-bold">⭐ {row.rating}</span> : 'N/A' },
  {
    key: 'status',
    label: 'Status',
    render: (row) => (
      <span className={`badge ${row.status === 'Approved' ? 'bg-green-100 text-green-700' : row.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
        {row.status}
      </span>
    )
  },
  {
    key: 'actions',
    label: 'Actions',
    render: (row) => (
      <div className="flex gap-2">
        {row.status === 'Pending' && (
          <>
            <button className="p-1.5 text-green-500 hover:bg-green-50 rounded-lg transition-colors"><CheckCircle className="h-4 w-4" /></button>
            <button className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><XCircle className="h-4 w-4" /></button>
          </>
        )}
        <button className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"><Eye className="h-4 w-4" /></button>
      </div>
    )
  },
]

function ManageRestaurants() {
  const [search, setSearch] = useState('')
  const filtered = allRestaurants.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.owner.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-display font-bold text-dark mb-2">Manage Restaurants</h1>
      <p className="text-gray-500 mb-8">Approve and manage restaurant listings on Dine Hub</p>

      <div className="card p-6 mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input type="text" placeholder="Search restaurants..." value={search} onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-12" />
        </div>
      </div>

      <DataTable columns={columns} data={filtered} />
    </div>
  )
}

export default ManageRestaurants