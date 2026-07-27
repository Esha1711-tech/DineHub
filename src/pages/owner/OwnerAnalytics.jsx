import ChartComponent from '../../components/ChartComponent/ChartComponent'
import StatCard from '../../components/StatCard/StatCard'
import { DollarSign, ShoppingBag, Users, Star } from 'lucide-react'

const revenueByCategory = [
  { name: 'BBQ', value: 35000 }, { name: 'Biryani', value: 28000 },
  { name: 'Main Course', value: 22000 }, { name: 'Starters', value: 12000 },
  { name: 'Desserts', value: 8000 }, { name: 'Drinks', value: 5000 },
]

const dailyOrders = [
  { day: 'Mon', orders: 45 }, { day: 'Tue', orders: 52 }, { day: 'Wed', orders: 48 },
  { day: 'Thu', orders: 61 }, { day: 'Fri', orders: 75 }, { day: 'Sat', orders: 90 }, { day: 'Sun', orders: 82 },
]

function OwnerAnalytics() {
  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-display font-bold text-dark mb-2">Analytics</h1>
      <p className="text-gray-500 mb-8">Detailed insights about your restaurant</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Revenue" value="Rs. 110K" change={18} icon={DollarSign} color="bg-green-500" />
        <StatCard title="Total Orders" value="453" change={12} icon={ShoppingBag} color="bg-primary" />
        <StatCard title="Unique Customers" value="186" change={8} icon={Users} color="bg-blue-500" />
        <StatCard title="Avg. Rating" value="4.7" change={5} icon={Star} color="bg-gold" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card p-6">
          <h3 className="text-lg font-display font-bold text-dark mb-4">Revenue by Category</h3>
          <ChartComponent type="pie" data={revenueByCategory} dataKey="value" nameKey="name" />
        </div>
        <div className="card p-6">
          <h3 className="text-lg font-display font-bold text-dark mb-4">Daily Orders</h3>
          <ChartComponent type="bar" data={dailyOrders} xKey="day" yKey="orders" />
        </div>
      </div>
    </div>
  )
}

export default OwnerAnalytics