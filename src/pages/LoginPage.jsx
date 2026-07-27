import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'
import { Eye, EyeOff } from 'lucide-react'

function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [role, setRole] = useState('customer')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    login({ name: email.split('@')[0], email }, role)
    if (role === 'customer') navigate('/customer/dashboard')
    else if (role === 'owner') navigate('/owner/dashboard')
    else navigate('/admin/dashboard')
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md mx-4 border border-gray-100">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-4">
          <img src="/logo.png" alt="Dine Hub" className="h-20 w-20 object-contain" />
        </div>
        <h2 className="text-2xl font-display font-bold text-dark">Welcome Back!</h2>
        <p className="text-gray-500 mt-1">Login to your Dine Hub account</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
            placeholder="Enter your email" required />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
          <div className="relative">
            <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
              placeholder="Enter your password" required />
            <button type="button" onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors">
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Login As</label>
          <div className="grid grid-cols-3 gap-2">
            {['customer', 'owner', 'admin'].map((r) => (
              <button key={r} type="button" onClick={() => setRole(r)}
                className={`py-2.5 rounded-xl text-sm font-medium capitalize transition-all ${role === r ? 'bg-primary text-white shadow-lg' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                {r}
              </button>
            ))}
          </div>
        </div>

        <button type="submit" className="w-full bg-primary hover:bg-primary-dark text-white py-3.5 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl">
          Login to Dine Hub
        </button>
      </form>

      <p className="text-center text-gray-500 mt-6">
        Don't have an account?{' '}
        <Link to="/register" className="text-primary font-semibold hover:underline">Sign Up</Link>
      </p>
    </div>
  )
}

export default LoginPage