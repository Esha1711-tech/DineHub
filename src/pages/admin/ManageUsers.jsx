import { useState } from 'react'
import { Search, Ban, CheckCircle } from 'lucide-react'
import DataTable from '../../components/DataTable/DataTable'

const allUsers = [
  { id: 1, name: 'Ahmed Khan', email: 'ahmed@email.com', role: 'Customer', status: 'Active', joined: '2026-01-15' },
  { id: 2, name: 'Fatima Ali', email: 'fatima@email.com', role: 'Customer', status: 'Active', joined: '2026-02-20' },
  { id: 3, name: 'Spice Garden Owner', email: 'spice@restaurant.com', role: 'Owner', status: 'Active', joined: '2026-01-10' },
  { id: 4, name: 'BBQ Tonight Owner', email: 'bbq@restaurant.com', role: 'Owner', status: 'Inactive', joined: '2026-03-05' },
  { id: 5, name: 'Usman Tariq', email: 'usman@email.com', role: 'Customer', status: 'Banned', joined: '2026-04-12' },
]

const columns = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  {
    key: 'role',
    label: 'Role',
    render: (row) => (
      <span className={`badge ${row.role === 'Owner' ? 'bg-gold/10 text-gold-dark' : 'bg-primary/10 text-primary'}`}>
        {row.role}
      </span>
    )
  },
  {
    key: 'status',
    label: 'Status',
    render: (row) => (
      <span className={`badge ${row.status === 'Active' ? 'bg-green-100 text-green-700' : row.status === 'Inactive' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
        {row.status}
      </span>
    )
  },
  { key: 'joined', label: 'Joined' },
  {
    key: 'actions',
    label: 'Actions',
    render: (row) => (
      <div className="flex gap-2">
        {row.status !== 'Banned' ? (
          <button className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Ban User"><Ban className="h-4 w-4" /></button>
        ) : (
          <button className="p-1.5 text-green-500 hover:bg-green-50 rounded-lg transition-colors" title="Unban User"><CheckCircle className="h-4 w-4" /></button>
        )}
      </div>
    )
  },
]

function ManageUsers() {
  const [search, setSearch] = useState('')
  const filtered = allUsers.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-display font-bold text-dark mb-2">Manage Users</h1>
      <p className="text-gray-500 mb-8">View and manage all Dine Hub users</p>

      <div className="card p-6 mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input type="text" placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-12" />
        </div>
      </div>

      <DataTable columns={columns} data={filtered} />
    </div>
  )
}

export default ManageUsers