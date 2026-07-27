import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, MapPin, Star, ArrowRight, ChefHat, Calendar, Truck, Users } from 'lucide-react'
import RestaurantCard from '../components/RestaurantCard/RestaurantCard.jsx'
import BlogCard from '../components/BlogCard/BlogCard.jsx'
import VlogCard from '../components/VlogCard/VlogCard.jsx'

const featuredRestaurants = [
  { id: 1, name: 'Spice Garden', cuisine: 'Pakistani', location: 'Gulberg, Lahore', rating: 4.8, priceRange: '$$$', status: 'Open', timing: '11AM - 11PM', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400' },
  { id: 2, name: 'BBQ Tonight', cuisine: 'BBQ & Grill', location: 'Defence, Karachi', rating: 4.6, priceRange: '$$$', status: 'Open', timing: '12PM - 1AM', image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400' },
  { id: 3, name: 'Monal Restaurant', cuisine: 'Continental', location: 'Pir Sohawa, Islamabad', rating: 4.7, priceRange: '$$$$', status: 'Open', timing: '10AM - 12AM', image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400' },
  { id: 4, name: 'Lal Qila', cuisine: 'Mughlai', location: 'Johar Town, Lahore', rating: 4.5, priceRange: '$$', status: 'Busy', timing: '11AM - 11PM', image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400' },
]

const features = [
  { icon: Search, title: 'Discover', desc: 'Find best restaurants near you' },
  { icon: Calendar, title: 'Reserve', desc: 'Book tables in advance' },
  { icon: ChefHat, title: 'Order', desc: 'Order food for delivery' },
  { icon: Truck, title: 'Track', desc: 'Real-time order tracking' },
]

const blogPosts = [
  { id: 1, title: 'Top 10 Biryani Spots in Lahore', excerpt: 'Discover the most flavorful biryani places...', category: 'Food Guide', author: 'Ahmed Khan', readTime: '5 min', image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=400' },
  { id: 2, title: 'How to Make Perfect Karahi', excerpt: 'Master the art of Pakistani karahi...', category: 'Recipes', author: 'Fatima Ali', readTime: '8 min', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400' },
]

const vlogs = [
  { id: 1, title: 'Street Food Challenge Karachi', thumbnail: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400', category: 'Food Challenge', creator: 'Foodie Bros', views: '125K', likes: '8.2K', duration: '15:30' },
  { id: 2, title: 'Fine Dining at Monal', thumbnail: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400', category: 'Review', creator: 'Lahore Eats', views: '89K', likes: '5.1K', duration: '12:45' },
]

function LandingPage() {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200" alt="Restaurant" className="w-full h-full object-cover" />
          {/* <div className="absolute inset-0 bg-gradient-to-r from-primary/75 via-primary/70 to-gold/60" /> */}
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
           
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-4 leading-tight">
            Feed Your <span className="text-gold">Cravings</span>
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Discover Pakistan's finest restaurants, book tables instantly, and order delicious food — all in one place.
          </p>
          <div className="max-w-xl mx-auto bg-white/10 backdrop-blur-md rounded-2xl p-2 flex items-center gap-2 border border-white/20">
            <Search className="h-5 w-5 text-white ml-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search restaurants, cuisines, or locations..."
              className="flex-1 bg-transparent text-white placeholder-white/70 outline-none px-2 py-3"
            />
            <Link to="/restaurants" className="btn-gold whitespace-nowrap">
              Find Food
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <div key={i} className="text-center p-6 rounded-2xl hover:bg-primary/5 transition-colors group">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                  <feature.icon className="h-7 w-7" />
                </div>
                <h3 className="font-display font-bold text-dark mb-1">{feature.title}</h3>
                <p className="text-gray-500 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-display font-bold text-dark mb-2">Featured Restaurants</h2>
              <p className="text-gray-500">Handpicked by our food experts</p>
            </div>
            <Link to="/restaurants" className="flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredRestaurants.map(r => <RestaurantCard key={r.id} restaurant={r} />)}
          </div>
        </div>
      </section>

      {/* Blog & Vlog CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <div className="flex justify-between items-end mb-6">
                <div>
                  <h2 className="text-2xl font-display font-bold text-dark mb-1">Latest from Blog</h2>
                  <p className="text-gray-500 text-sm">Food stories and guides</p>
                </div>
                <Link to="/blog" className="text-primary text-sm font-semibold hover:underline">View All</Link>
              </div>
              <div className="space-y-4">
                <BlogCard post={blogPosts[0]} featured />
                <div className="grid grid-cols-2 gap-4">
                  {blogPosts.map(post => <BlogCard key={post.id} post={post} />)}
                </div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-end mb-6">
                <div>
                  <h2 className="text-2xl font-display font-bold text-dark mb-1">Trending Vlogs</h2>
                  <p className="text-gray-500 text-sm">Watch food adventures</p>
                </div>
                <Link to="/vlog" className="text-primary text-sm font-semibold hover:underline">View All</Link>
              </div>
              <div className="space-y-4">
                <VlogCard video={vlogs[0]} featured />
                <div className="grid grid-cols-2 gap-4">
                  {vlogs.map(video => <VlogCard key={video.id} video={video} />)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-dark text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-4xl font-display font-bold mb-4">Ready to Dine?</h2>
          <p className="text-white/80 text-lg mb-8">Join thousands of food lovers and restaurant owners on Dine Hub.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="btn-gold text-lg px-8 py-4">Get Started</Link>
            <Link to="/restaurants" className="px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold transition-all border border-white/20">
              Explore Restaurants
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default LandingPage