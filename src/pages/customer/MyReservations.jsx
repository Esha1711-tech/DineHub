import { Calendar, Clock, Users, MapPin, XCircle, Eye } from 'lucide-react'

const reservations = [
  { id: 1, restaurant: 'Spice Garden', date: '2026-07-15', time: '7:00 PM', guests: 4, table: 'Table 5', status: 'Confirmed', location: 'Gulberg, Lahore' },
  { id: 2, restaurant: 'BBQ Tonight', date: '2026-07-18', time: '8:00 PM', guests: 2, table: 'Table 12', status: 'Pending', location: 'Defence, Karachi' },
  { id: 3, restaurant: 'Monal Restaurant', date: '2026-06-20', time: '6:30 PM', guests: 6, table: 'Table 8', status: 'Completed', location: 'Pir Sohawa, Islamabad' },
]

function MyReservations() {
  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-display font-bold text-dark mb-2">My Reservations</h1>
      <p className="text-gray-500 mb-8">Manage your table bookings</p>

      <div className="space-y-4">
        {reservations.map((res) => (
          <div key={res.id} className="card p-6 hover:shadow-xl transition-all">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-display font-bold text-dark">{res.restaurant}</h3>
                  <span className={`badge ${res.status === 'Confirmed' ? 'bg-green-100 text-green-700' : res.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-700'}`}>
                    {res.status}
                  </span>
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1"><Calendar className="h-4 w-4 text-primary" /> {res.date}</span>
                  <span className="flex items-center gap-1"><Clock className="h-4 w-4 text-gold" /> {res.time}</span>
                  <span className="flex items-center gap-1"><Users className="h-4 w-4 text-primary" /> {res.guests} guests</span>
                  <span className="flex items-center gap-1"><MapPin className="h-4 w-4 text-gold" /> {res.location}</span>
                </div>
              </div>
              <div className="flex gap-2">
                {res.status === 'Pending' && (
                  <button className="px-4 py-2 bg-red-50 text-red-600 rounded-xl text-sm font-medium hover:bg-red-100 transition-colors flex items-center gap-1">
                    <XCircle className="h-4 w-4" /> Cancel
                  </button>
                )}
                <button className="px-4 py-2 bg-primary/10 text-primary rounded-xl text-sm font-medium hover:bg-primary/20 transition-colors flex items-center gap-1">
                  <Eye className="h-4 w-4" /> Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MyReservations