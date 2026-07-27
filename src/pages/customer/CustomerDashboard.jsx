import { useAuth } from '../../contexts/AuthContext'
import { Calendar, ShoppingBag, Star, TrendingUp, ChevronRight } from 'lucide-react'
import StatCard from '../../components/StatCard/StatCard'

function CustomerDashboard() {
  const { user } = useAuth()

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-dark mb-2">Welcome back, {user?.name || 'Foodie'}! 👋</h1>
        <p className="text-gray-500">Here's what's happening with your Dine Hub account</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Reservations" value="12" change={15} icon={Calendar} color="bg-primary" />
        <StatCard title="Total Orders" value="28" change={8} icon={ShoppingBag} color="bg-gold" />
        <StatCard title="Reviews Given" value="8" change={-2} icon={Star} color="bg-blue-500" />
        <StatCard title="Loyalty Points" value="450" change={25} icon={TrendingUp} color="bg-green-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-display font-bold text-dark">Recent Reservations</h3>
            <button className="text-primary text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">View All <ChevronRight className="h-4 w-4" /></button>
          </div>
          <div className="space-y-4">
            {[
              { restaurant: 'Spice Garden', date: '2026-07-15', time: '7:00 PM', guests: 4, status: 'Confirmed' },
              { restaurant: 'BBQ Tonight', date: '2026-07-18', time: '8:00 PM', guests: 2, status: 'Pending' },
            ].map((res, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-cream rounded-xl">
                <div>
                  <p className="font-semibold text-dark">{res.restaurant}</p>
                  <p className="text-gray-500 text-sm">{res.date} at {res.time} • {res.guests} guests</p>
                </div>
                <span className={`badge ${res.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                  {res.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-display font-bold text-dark">Recent Orders</h3>
            <button className="text-primary text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">View All <ChevronRight className="h-4 w-4" /></button>
          </div>
          <div className="space-y-4">
            {[
              { items: 'Chicken Tikka, Mutton Biryani', date: '2026-07-10', total: 2050, status: 'Delivered' },
              { items: 'Seekh Kebab, Mango Lassi', date: '2026-07-08', total: 1000, status: 'Delivered' },
            ].map((order, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-cream rounded-xl">
                <div>
                  <p className="font-semibold text-dark">{order.items}</p>
                  <p className="text-gray-500 text-sm">{order.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-primary">Rs. {order.total}</p>
                  <span className="text-xs text-green-600">{order.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CustomerDashboard