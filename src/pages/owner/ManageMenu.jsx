import { useState } from 'react'
import { Plus, Pencil, Trash2, Search, ToggleLeft, ToggleRight } from 'lucide-react'

const initialItems = [
  { id: 1, name: 'Chicken Tikka', category: 'BBQ', price: 850, isAvailable: true },
  { id: 2, name: 'Mutton Biryani', category: 'Biryani', price: 1200, isAvailable: true },
  { id: 3, name: 'Chicken Karahi', category: 'Main Course', price: 1100, isAvailable: false },
  { id: 4, name: 'Seekh Kebab', category: 'BBQ', price: 750, isAvailable: true },
]

function ManageMenu() {
  const [items, setItems] = useState(initialItems)
  const [search, setSearch] = useState('')

  const filtered = items.filter(i => i.name.toLowerCase().includes(search.toLowerCase()))

  const toggleAvailability = (id) => {
    setItems(items.map(i => i.id === id ? { ...i, isAvailable: !i.isAvailable } : i))
  }

  const deleteItem = (id) => {
    setItems(items.filter(i => i.id !== id))
  }

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-dark mb-2">Manage Menu</h1>
          <p className="text-gray-500">Add, edit, or remove menu items</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus className="h-5 w-5" /> Add Item
        </button>
      </div>

      <div className="card p-6">
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input type="text" placeholder="Search menu items..." value={search} onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-12" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-primary/5 to-gold/5 border-b border-gray-100">
                <th className="px-6 py-4 text-left text-xs font-bold text-primary uppercase">Item</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-primary uppercase">Category</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-primary uppercase">Price</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-primary uppercase">Status</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-primary uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-primary/[0.02] transition-colors">
                  <td className="px-6 py-4 font-medium text-dark">{item.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{item.category}</td>
                  <td className="px-6 py-4 text-sm font-bold text-primary">Rs. {item.price}</td>
                  <td className="px-6 py-4">
                    <button onClick={() => toggleAvailability(item.id)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${item.isAvailable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {item.isAvailable ? <ToggleRight className="h-4 w-4" /> : <ToggleLeft className="h-4 w-4" />}
                      {item.isAvailable ? 'Available' : 'Unavailable'}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button onClick={() => deleteItem(item.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default ManageMenu