import { Calendar, ShoppingBag, DollarSign, Users, TrendingUp, ChevronRight } from 'lucide-react'
import StatCard from '../../components/StatCard/StatCard'
import ChartComponent from '../../components/ChartComponent/ChartComponent'

const revenueData = [
  { month: 'Jan', revenue: 45000 }, { month: 'Feb', revenue: 52000 },
  { month: 'Mar', revenue: 48000 }, { month: 'Apr', revenue: 61000 },
  { month: 'May', revenue: 55000 }, { month: 'Jun', revenue: 67000 },
]

const reservationData = [
  { day: 'Mon', reservations: 12 }, { day: 'Tue', reservations: 18 },
  { day: 'Wed', reservations: 15 }, { day: 'Thu', reservations: 22 },
  { day: 'Fri', reservations: 28 }, { day: 'Sat', reservations: 35 },
  { day: 'Sun', reservations: 30 },
]

function OwnerDashboard() {
  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-display font-bold text-dark mb-2">Owner Dashboard</h1>
      <p className="text-gray-500 mb-8">Manage your restaurant performance on Dine Hub</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Today's Reservations" value="24" change={12} icon={Calendar} color="bg-primary" />
        <StatCard title="Today's Orders" value="56" change={8} icon={ShoppingBag} color="bg-gold" />
        <StatCard title="Revenue (Month)" value="Rs. 67K" change={22} icon={DollarSign} color="bg-green-500" />
        <StatCard title="Total Customers" value="1,240" change={15} icon={Users} color="bg-blue-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="card p-6">
          <h3 className="text-lg font-display font-bold text-dark mb-4">Monthly Revenue</h3>
          <ChartComponent type="line" data={revenueData} xKey="month" yKey="revenue" />
        </div>
        <div className="card p-6">
          <h3 className="text-lg font-display font-bold text-dark mb-4">Weekly Reservations</h3>
          <ChartComponent type="bar" data={reservationData} xKey="day" yKey="reservations" />
        </div>
      </div>

      <div className="card p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-display font-bold text-dark">Recent Activity</h3>
          <button className="text-primary text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">View All <ChevronRight className="h-4 w-4" /></button>
        </div>
        <div className="space-y-3">
          {[
            { action: 'New reservation', detail: 'Table 5 - 4 guests at 7:00 PM', time: '5 min ago' },
            { action: 'Order received', detail: 'Order #123 - Rs. 2,050', time: '15 min ago' },
            { action: 'Review received', detail: '5 star review from Ahmed Khan', time: '1 hour ago' },
            { action: 'Reservation cancelled', detail: 'Table 8 - 2 guests', time: '2 hours ago' },
          ].map((activity, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-cream rounded-xl">
              <div>
                <p className="font-medium text-dark">{activity.action}</p>
                <p className="text-gray-500 text-sm">{activity.detail}</p>
              </div>
              <span className="text-gray-400 text-xs">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default OwnerDashboard