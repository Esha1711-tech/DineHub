import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ShoppingCart, ArrowLeft, Plus, Minus } from 'lucide-react'
import MenuItemCard from '../components/MenuItemCard/MenuItemCard'

const menuCategories = ['All', 'Starters', 'Main Course', 'BBQ', 'Biryani', 'Desserts', 'Drinks']

const menuItems = [
  { id: 1, name: 'Chicken Tikka', category: 'BBQ', price: 850, description: 'Marinated chicken pieces grilled to perfection', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400', isPopular: true },
  { id: 2, name: 'Mutton Biryani', category: 'Biryani', price: 1200, description: 'Fragrant basmati rice with tender mutton', image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=400', isPopular: true },
  { id: 3, name: 'Chicken Karahi', category: 'Main Course', price: 1100, description: 'Spicy chicken cooked in traditional wok', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400', isPopular: false },
  { id: 4, name: 'Seekh Kebab', category: 'BBQ', price: 750, description: 'Minced meat skewers with aromatic spices', image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400', isPopular: true },
  { id: 5, name: 'Spring Rolls', category: 'Starters', price: 450, description: 'Crispy rolls stuffed with vegetables', image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?w=400', isPopular: false },
  { id: 6, name: 'Gulab Jamun', category: 'Desserts', price: 350, description: 'Sweet milk dumplings in sugar syrup', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400', isPopular: false },
  { id: 7, name: 'Mango Lassi', category: 'Drinks', price: 250, description: 'Refreshing yogurt drink with mango', image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400', isPopular: true },
  { id: 8, name: 'Beef Biryani', category: 'Biryani', price: 1300, description: 'Rich and flavorful beef biryani', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400', isPopular: true },
]

function MenuPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [activeCategory, setActiveCategory] = useState('All')
  const [cart, setCart] = useState({})

  const filteredItems = activeCategory === 'All'
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory)

  const handleAddToCart = (item, quantity) => {
    setCart(prev => ({ ...prev, [item.id]: { ...item, quantity } }))
  }

  const cartTotal = Object.values(cart).reduce((sum, item) => sum + item.price * item.quantity, 0)
  const cartCount = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="min-h-screen bg-cream py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 hover:text-primary mb-6 transition-colors">
          <ArrowLeft className="h-5 w-5" /> Back
        </button>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Menu Items */}
          <div className="flex-1">
            <h1 className="text-3xl font-display font-bold text-dark mb-2">Menu</h1>
            <p className="text-gray-500 mb-6">Order your favorite dishes from Spice Garden</p>

            {/* Categories */}
            <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
              {menuCategories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full whitespace-nowrap font-medium transition-all ${activeCategory === cat ? 'bg-primary text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map(item => <MenuItemCard key={item.id} item={item} onAddToCart={handleAddToCart} />)}
            </div>
          </div>

          {/* Cart Sidebar */}
          <div className="lg:w-80">
            <div className="bg-white rounded-2xl shadow-md p-6 sticky top-24 border border-gray-100">
              <div className="flex items-center gap-2 mb-4">
                <ShoppingCart className="h-6 w-6 text-primary" />
                <h2 className="text-xl font-display font-bold text-dark">Your Cart</h2>
                <span className="bg-primary text-white text-xs px-2.5 py-1 rounded-full ml-auto font-bold">{cartCount}</span>
              </div>

              {Object.keys(cart).length === 0 ? (
                <p className="text-gray-400 text-center py-8">Your cart is empty</p>
              ) : (
                <div className="space-y-3 mb-4">
                  {Object.values(cart).map(item => item.quantity > 0 && (
                    <div key={item.id} className="flex justify-between items-center py-2 border-b border-gray-50">
                      <div>
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-gray-400 text-xs">x{item.quantity}</p>
                      </div>
                      <p className="font-semibold text-primary">Rs. {item.price * item.quantity}</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-semibold text-dark">Total</span>
                  <span className="text-2xl font-display font-bold text-primary">Rs. {cartTotal}</span>
                </div>
                <button disabled={cartCount === 0}
                  className="w-full bg-primary hover:bg-primary-dark disabled:bg-gray-300 text-white py-3.5 rounded-xl font-semibold transition-all disabled:cursor-not-allowed shadow-lg disabled:shadow-none">
                  Place Order
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MenuPage