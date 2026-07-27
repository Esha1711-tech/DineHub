import { Users, ChefHat, ShoppingBag, DollarSign, ChevronRight } from 'lucide-react'
import StatCard from '../../components/StatCard/StatCard'
import ChartComponent from '../../components/ChartComponent/ChartComponent'
import DataTable from '../../components/DataTable/DataTable'

const platformGrowth = [
  { month: 'Jan', users: 1200 }, { month: 'Feb', users: 1500 },
  { month: 'Mar', users: 1800 }, { month: 'Apr', users: 2200 },
  { month: 'May', users: 2800 }, { month: 'Jun', users: 3500 },
]

const recentUsers = [
  { id: 1, name: 'Ahmed Khan', email: 'ahmed@email.com', role: 'Customer', joined: '2026-07-10' },
  { id: 2, name: 'Spice Garden', email: 'spice@restaurant.com', role: 'Owner', joined: '2026-07-09' },
  { id: 3, name: 'Fatima Ali', email: 'fatima@email.com', role: 'Customer', joined: '2026-07-08' },
]

const userColumns = [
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
  { key: 'joined', label: 'Joined' },
]

function AdminDashboard() {
  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-display font-bold text-dark mb-2">Admin Dashboard</h1>
      <p className="text-gray-500 mb-8">Platform overview and management</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Users" value="3,500" change={25} icon={Users} color="bg-primary" />
        <StatCard title="Restaurants" value="500" change={15} icon={ChefHat} color="bg-gold" />
        <StatCard title="Total Orders" value="12.5K" change={30} icon={ShoppingBag} color="bg-green-500" />
        <StatCard title="Platform Revenue" value="Rs. 2.5M" change={22} icon={DollarSign} color="bg-blue-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="card p-6">
          <h3 className="text-lg font-display font-bold text-dark mb-4">User Growth</h3>
          <ChartComponent type="line" data={platformGrowth} xKey="month" yKey="users" />
        </div>
        <div className="card p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-display font-bold text-dark">Recent Users</h3>
            <button className="text-primary text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">View All <ChevronRight className="h-4 w-4" /></button>
          </div>
          <DataTable columns={userColumns} data={recentUsers} itemsPerPage={5} />
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard