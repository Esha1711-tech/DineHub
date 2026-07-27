import { useState } from 'react'
import { Search } from 'lucide-react'
import VlogCard from '../components/VlogCard/VlogCard'

const categories = ['All', 'Food Challenge', 'Cooking', 'Review', 'Street Food', 'Travel']

const vlogs = [
  { id: 1, title: 'Street Food Challenge: Eating Everything in Saddar Karachi', thumbnail: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400', category: 'Food Challenge', creator: 'Foodie Bros', views: '125K', likes: '8.2K', duration: '15:30' },
  { id: 2, title: 'Fine Dining Experience at Monal Islamabad', thumbnail: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400', category: 'Review', creator: 'Lahore Eats', views: '89K', likes: '5.1K', duration: '12:45' },
  { id: 3, title: 'How to Make Authentic Pakistani Biryani', thumbnail: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=400', category: 'Cooking', creator: 'Chef Sara', views: '210K', likes: '15K', duration: '22:10' },
  { id: 4, title: 'Best BBQ Places in Lahore - Complete Guide', thumbnail: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400', category: 'Street Food', creator: 'BBQ King', views: '156K', likes: '9.8K', duration: '18:20' },
  { id: 5, title: 'Food Tour: From Peshawar to Karachi', thumbnail: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400', category: 'Travel', creator: 'Travel & Eat', views: '78K', likes: '4.5K', duration: '25:00' },
  { id: 6, title: 'Spicy Food Challenge: Can You Handle This?', thumbnail: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400', category: 'Food Challenge', creator: 'Spice Squad', views: '195K', likes: '12K', duration: '14:15' },
]

function VlogListingPage() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = vlogs.filter(video => {
    const matchSearch = video.title.toLowerCase().includes(search.toLowerCase())
    const matchCategory = activeCategory === 'All' || video.category === activeCategory
    return matchSearch && matchCategory
  })

  const featuredVideo = vlogs[0]

  return (
    <div className="min-h-screen bg-cream py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-display font-bold text-dark mb-3">Dine Hub Vlogs</h1>
          <p className="text-gray-500 max-w-xl mx-auto">Watch food adventures, cooking tutorials, and restaurant reviews</p>
        </div>

        {/* Search */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search vlogs..."
              className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition bg-white" />
          </div>
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-8 justify-center">
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full whitespace-nowrap font-medium transition-all ${activeCategory === cat ? 'bg-primary text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Featured */}
        <div className="mb-10">
          <VlogCard video={featuredVideo} featured />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.slice(1).map(video => <VlogCard key={video.id} video={video} />)}
        </div>
      </div>
    </div>
  )
}

export default VlogListingPage