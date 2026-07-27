import ChartComponent from '../../components/ChartComponent/ChartComponent'
import StatCard from '../../components/StatCard/StatCard'
import { Users, ChefHat, ShoppingBag, TrendingUp } from 'lucide-react'

const userGrowth = [
  { month: 'Jan', users: 1200, restaurants: 200 },
  { month: 'Feb', users: 1500, restaurants: 250 },
  { month: 'Mar', users: 1800, restaurants: 300 },
  { month: 'Apr', users: 2200, restaurants: 350 },
  { month: 'May', users: 2800, restaurants: 420 },
  { month: 'Jun', users: 3500, restaurants: 500 },
]

const orderStats = [
  { day: 'Mon', orders: 120 }, { day: 'Tue', orders: 150 },
  { day: 'Wed', orders: 180 }, { day: 'Thu', orders: 220 },
  { day: 'Fri', orders: 280 }, { day: 'Sat', orders: 350 },
  { day: 'Sun', orders: 310 },
]

function AdminAnalytics() {
  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-display font-bold text-dark mb-2">Platform Analytics</h1>
      <p className="text-gray-500 mb-8">Overall Dine Hub performance metrics</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Users" value="3,500" change={25} icon={Users} color="bg-primary" />
        <StatCard title="Restaurants" value="500" change={15} icon={ChefHat} color="bg-gold" />
        <StatCard title="Monthly Orders" value="8,420" change={30} icon={ShoppingBag} color="bg-green-500" />
        <StatCard title="Growth Rate" value="25%" change={5} icon={TrendingUp} color="bg-blue-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card p-6">
          <h3 className="text-lg font-display font-bold text-dark mb-4">User & Restaurant Growth</h3>
          <ChartComponent type="line" data={userGrowth} xKey="month" yKey="users" />
        </div>
        <div className="card p-6">
          <h3 className="text-lg font-display font-bold text-dark mb-4">Weekly Order Volume</h3>
          <ChartComponent type="bar" data={orderStats} xKey="day" yKey="orders" />
        </div>
      </div>
    </div>
  )
}

export default AdminAnalytics