import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Star, MapPin, Phone, Clock, Heart, Share2, ChevronRight } from 'lucide-react'
import ReviewCard from '../components/ReviewCard/ReviewCard'

const reviews = [
  { id: 1, name: 'Ahmed Khan', avatar: 'https://i.pravatar.cc/150?img=1', rating: 5, date: '2 days ago', comment: 'Amazing food and great ambiance! The biryani was absolutely delicious.', likes: 12 },
  { id: 2, name: 'Fatima Ali', avatar: 'https://i.pravatar.cc/150?img=5', rating: 4, date: '1 week ago', comment: 'Good service but a bit crowded on weekends. Food quality is consistent.', likes: 8 },
  { id: 3, name: 'Usman Tariq', avatar: 'https://i.pravatar.cc/150?img=3', rating: 5, date: '2 weeks ago', comment: 'Best BBQ in town! The seekh kebabs were perfectly grilled.', likes: 15 },
]

const menuCategories = ['All', 'Starters', 'Main Course', 'BBQ', 'Biryani', 'Desserts']

const menuItems = [
  { id: 1, name: 'Chicken Tikka', category: 'BBQ', price: 850, description: 'Marinated chicken pieces grilled to perfection', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400' },
  { id: 2, name: 'Mutton Biryani', category: 'Biryani', price: 1200, description: 'Fragrant basmati rice with tender mutton', image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=400' },
  { id: 3, name: 'Chicken Karahi', category: 'Main Course', price: 1100, description: 'Spicy chicken cooked in traditional wok', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400' },
]

function RestaurantDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <div className="relative h-80 md:h-96">
        <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200" alt="Restaurant" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <button onClick={() => navigate(-1)} className="absolute top-6 left-6 p-3 bg-white/20 backdrop-blur-md rounded-xl text-white hover:bg-white/30 transition-colors">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">Spice Garden</h1>
                <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm">
                  <span className="flex items-center gap-1"><Star className="h-4 w-4 text-gold fill-gold" /> 4.8 (234 reviews)</span>
                  <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> Gulberg, Lahore</span>
                  <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> Open till 11 PM</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="p-3 bg-white/20 backdrop-blur-md rounded-xl text-white hover:bg-white/30 transition-colors">
                  <Heart className="h-5 w-5" />
                </button>
                <button className="p-3 bg-white/20 backdrop-blur-md rounded-xl text-white hover:bg-white/30 transition-colors">
                  <Share2 className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <div className="card p-6">
              <h2 className="text-xl font-display font-bold text-dark mb-3">About</h2>
              <p className="text-gray-500 leading-relaxed">Experience authentic Pakistani flavors at Spice Garden. Our chefs bring decades of culinary expertise to every dish, using only the freshest ingredients and traditional recipes passed down through generations.</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                {[{ label: 'Cuisine', value: 'Pakistani' }, { label: 'Price Range', value: '$$$' }, { label: 'Phone', value: '+92 300 1234567' }, { label: 'Timing', value: '11AM - 11PM' }].map((item, i) => (
                  <div key={i} className="bg-cream rounded-xl p-3 text-center">
                    <p className="text-xs text-gray-400 mb-1">{item.label}</p>
                    <p className="font-semibold text-dark text-sm">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Menu Preview */}
            <div className="card p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-display font-bold text-dark">Popular Menu Items</h2>
                <Link to={`/menu/${id}`} className="flex items-center gap-1 text-primary font-semibold text-sm hover:gap-2 transition-all">
                  Full Menu <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="space-y-4">
                {menuItems.map(item => (
                  <div key={item.id} className="flex gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                    <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover" />
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h4 className="font-display font-bold text-dark">{item.name}</h4>
                        <span className="text-primary font-bold">Rs. {item.price}</span>
                      </div>
                      <p className="text-gray-500 text-sm mt-1">{item.description}</p>
                      <span className="inline-block mt-2 text-xs bg-primary/10 text-primary px-2.5 py-1 rounded-full">{item.category}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="card p-6">
              <h2 className="text-xl font-display font-bold text-dark mb-4">Customer Reviews</h2>
              <div className="space-y-4">
                {reviews.map(review => <ReviewCard key={review.id} review={review} />)}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Reserve CTA */}
            <div className="card p-6 bg-gradient-to-br from-primary to-primary-dark text-white">
              <h3 className="font-display font-bold text-xl mb-2">Reserve a Table</h3>
              <p className="text-white/80 text-sm mb-4">Book your spot now and enjoy a memorable dining experience.</p>
              <Link to={`/customer/reserve/${id}`} className="block w-full text-center bg-white text-primary font-bold py-3 rounded-xl hover:bg-gold hover:text-white transition-colors">
                Book Now
              </Link>
            </div>

            {/* Info */}
            <div className="card p-6">
              <h3 className="font-display font-bold text-dark mb-4">Restaurant Info</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-dark text-sm">Address</p>
                    <p className="text-gray-500 text-sm">123 Main Boulevard, Gulberg III, Lahore</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-dark text-sm">Phone</p>
                    <p className="text-gray-500 text-sm">+92 300 1234567</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-dark text-sm">Hours</p>
                    <p className="text-gray-500 text-sm">Mon-Sun: 11:00 AM - 11:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RestaurantDetailPage