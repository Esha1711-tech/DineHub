import { ShoppingBag, Calendar, CheckCircle, Clock } from 'lucide-react'

const orders = [
  { id: '#ORD-001', items: 'Chicken Tikka, Mutton Biryani', date: '2026-07-10', total: 2050, status: 'Delivered', restaurant: 'Spice Garden' },
  { id: '#ORD-002', items: 'Seekh Kebab (2), Mango Lassi (2)', date: '2026-07-08', total: 2000, status: 'Delivered', restaurant: 'BBQ Tonight' },
  { id: '#ORD-003', items: 'Chicken Karahi, Naan (4)', date: '2026-07-12', total: 1500, status: 'Preparing', restaurant: 'Lal Qila' },
]

function MyOrders() {
  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-display font-bold text-dark mb-2">My Orders</h1>
      <p className="text-gray-500 mb-8">Track your food orders</p>

      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="card p-6 hover:shadow-xl transition-all">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-sm font-mono text-gray-400">{order.id}</span>
                  <span className={`badge ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' : order.status === 'Preparing' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {order.status}
                  </span>
                </div>
                <h3 className="font-display font-bold text-dark mb-1">{order.restaurant}</h3>
                <p className="text-gray-500 text-sm">{order.items}</p>
                <p className="text-gray-400 text-xs mt-1 flex items-center gap-1"><Calendar className="h-3 w-3" /> {order.date}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-display font-bold text-primary">Rs. {order.total}</p>
                {order.status === 'Preparing' && (
                  <div className="flex items-center gap-1 text-blue-500 text-sm mt-1 justify-end">
                    <Clock className="h-4 w-4 animate-spin" /> In Progress
                  </div>
                )}
                {order.status === 'Delivered' && (
                  <div className="flex items-center gap-1 text-green-500 text-sm mt-1 justify-end">
                    <CheckCircle className="h-4 w-4" /> Completed
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MyOrders