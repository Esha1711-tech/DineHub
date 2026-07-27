import { useState } from 'react'
import { Upload, Save, MapPin, Phone, Clock } from 'lucide-react'

function ManageRestaurant() {
  const [formData, setFormData] = useState({
    name: 'Spice Garden', cuisine: 'Pakistani', location: 'Gulberg, Lahore',
    phone: '+92 300 1234567', timing: '11:00 AM - 11:00 PM',
    description: 'Experience authentic Pakistani flavors at Spice Garden. Our chefs bring decades of culinary expertise...', priceRange: '$$$'
  })

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Restaurant details updated on Dine Hub!')
  }

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-display font-bold text-dark mb-2">Manage Restaurant</h1>
      <p className="text-gray-500 mb-8">Update your restaurant information on Dine Hub</p>

      <form onSubmit={handleSubmit} className="card p-8 space-y-6 max-w-3xl">
        {/* Photo Upload */}
        <div className="flex items-center justify-center w-full h-48 bg-gradient-to-br from-primary/5 to-gold/5 rounded-2xl border-2 border-dashed border-primary/30 hover:border-primary transition-colors cursor-pointer group">
          <div className="text-center">
            <Upload className="h-10 w-10 text-primary/50 mx-auto mb-2 group-hover:text-primary transition-colors" />
            <p className="text-gray-500">Upload restaurant photo</p>
            <p className="text-xs text-gray-400 mt-1">Click to browse</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Restaurant Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange}
              className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cuisine Type</label>
            <input type="text" name="cuisine" value={formData.cuisine} onChange={handleChange}
              className="input-field" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input type="text" name="location" value={formData.location} onChange={handleChange}
                className="input-field pl-10" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange}
                className="input-field pl-10" />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea name="description" value={formData.description} onChange={handleChange} rows={4}
            className="input-field" />
        </div>

        <button type="submit" className="btn-primary flex items-center gap-2">
          <Save className="h-5 w-5" /> Save Changes
        </button>
      </form>
    </div>
  )
}

export default ManageRestaurant