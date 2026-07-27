import { useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import RestaurantCard from '../components/RestaurantCard/RestaurantCard'
import FilterDropdown from '../components/FilterDropdown/FilterDropdown'

const restaurants = [
  { id: 1, name: 'Spice Garden', cuisine: 'Pakistani', location: 'Gulberg, Lahore', rating: 4.8, priceRange: '$$$', status: 'Open', timing: '11AM - 11PM', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400' },
  { id: 2, name: 'BBQ Tonight', cuisine: 'BBQ & Grill', location: 'Defence, Karachi', rating: 4.6, priceRange: '$$$', status: 'Open', timing: '12PM - 1AM', image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400' },
  { id: 3, name: 'Monal Restaurant', cuisine: 'Continental', location: 'Pir Sohawa, Islamabad', rating: 4.7, priceRange: '$$$$', status: 'Open', timing: '10AM - 12AM', image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400' },
  { id: 4, name: 'Lal Qila', cuisine: 'Mughlai', location: 'Johar Town, Lahore', rating: 4.5, priceRange: '$$', status: 'Busy', timing: '11AM - 11PM', image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400' },
  { id: 5, name: 'Andaaz Restaurant', cuisine: 'Pakistani', location: 'Old City, Lahore', rating: 4.4, priceRange: '$$', status: 'Open', timing: '12PM - 11PM', image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400' },
  { id: 6, name: 'Cafe Aylanto', cuisine: 'Continental', location: 'MM Alam, Lahore', rating: 4.3, priceRange: '$$$$', status: 'Open', timing: '8AM - 12AM', image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400' },
]

const cuisines = ['All', 'Pakistani', 'BBQ & Grill', 'Continental', 'Mughlai', 'Fast Food']
const locations = ['All', 'Lahore', 'Karachi', 'Islamabad']
const sortOptions = ['Recommended', 'Rating', 'Price: Low to High', 'Price: High to Low']

function RestaurantListingPage() {
  const [search, setSearch] = useState('')
  const [cuisine, setCuisine] = useState('All')
  const [location, setLocation] = useState('All')
  const [sort, setSort] = useState('Recommended')

  let filtered = restaurants.filter(r => {
    const matchSearch = r.name.toLowerCase().includes(search.toLowerCase()) || r.cuisine.toLowerCase().includes(search.toLowerCase())
    const matchCuisine = cuisine === 'All' || r.cuisine === cuisine
    const matchLocation = location === 'All' || r.location.includes(location)
    return matchSearch && matchCuisine && matchLocation
  })

  return (
    <div className="min-h-screen bg-cream py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-display font-bold text-dark mb-3">Discover Restaurants</h1>
          <p className="text-gray-500 max-w-xl mx-auto">Find the best dining spots across Pakistan. Filter by cuisine, location, and more.</p>
        </div>

        {/* Search & Filters */}
        <div className="bg-white rounded-2xl shadow-md p-4 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                placeholder="Search restaurants or cuisines..."
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition" />
            </div>
            <div className="flex gap-3 flex-wrap">
              <FilterDropdown options={cuisines} value={cuisine} onChange={setCuisine} label="Cuisine" />
              <FilterDropdown options={locations} value={location} onChange={setLocation} label="Location" />
              <FilterDropdown options={sortOptions} value={sort} onChange={setSort} label="Sort" />
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-500"><span className="font-bold text-dark">{filtered.length}</span> restaurants found</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(r => <RestaurantCard key={r.id} restaurant={r} />)}
        </div>
      </div>
    </div>
  )
}

export default RestaurantListingPage