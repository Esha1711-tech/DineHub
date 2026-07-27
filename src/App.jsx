import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import AuthLayout from './layouts/AuthLayout'

// Public Pages
import LandingPage from './pages/LandingPage'
import RestaurantListingPage from './pages/RestaurantListingPage'
import RestaurantDetailPage from './pages/RestaurantDetailPage'
import MenuPage from './pages/MenuPage'
import BlogListingPage from './pages/BlogListingPage'
import VlogListingPage from './pages/VlogListingPage'
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";

// Auth Pages
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'

// Customer Pages
import CustomerDashboard from './pages/customer/CustomerDashboard'
import MyReservations from './pages/customer/MyReservations'
import MyOrders from './pages/customer/MyOrders'
import ReservationPage from './pages/customer/ReservationPage'

// Owner Pages
import OwnerDashboard from './pages/owner/OwnerDashboard'
import ManageRestaurant from './pages/owner/ManageRestaurant'
import ManageMenu from './pages/owner/ManageMenu'
import ManageTables from './pages/owner/ManageTables'
import OwnerReservations from './pages/owner/OwnerReservations'
import OwnerOrders from './pages/owner/OwnerOrders'
import OwnerAnalytics from './pages/owner/OwnerAnalytics'

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard'
import ManageUsers from './pages/admin/ManageUsers'
import ManageRestaurants from './pages/admin/ManageRestaurants'
import AdminAnalytics from './pages/admin/AdminAnalytics'
import AdminReports from './pages/admin/AdminReports'

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/restaurants" element={<RestaurantListingPage />} />
        <Route path="/restaurant/:id" element={<RestaurantDetailPage />} />

        <Route path="/about" element={<AboutPage/>} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/menu/:id" element={<MenuPage />} />
        <Route path="/blog" element={<BlogListingPage />} />
        <Route path="/vlog" element={<VlogListingPage />} />
      </Route>

      {/* Auth Routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      {/* Customer Dashboard */}
      <Route path="/customer" element={<MainLayout />}>
        <Route path="dashboard" element={<CustomerDashboard />} />
        <Route path="reservations" element={<MyReservations />} />
        <Route path="orders" element={<MyOrders />} />
        <Route path="reserve/:restaurantId" element={<ReservationPage />} />
      </Route>

      {/* Owner Dashboard */}
      <Route path="/owner" element={<MainLayout />}>
        <Route path="dashboard" element={<OwnerDashboard />} />
        <Route path="restaurant" element={<ManageRestaurant />} />
        <Route path="menu" element={<ManageMenu />} />
        <Route path="tables" element={<ManageTables />} />
        <Route path="reservations" element={<OwnerReservations />} />
        <Route path="orders" element={<OwnerOrders />} />
        <Route path="analytics" element={<OwnerAnalytics />} />
      </Route>

      {/* Admin Dashboard */}
      <Route path="/admin" element={<MainLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<ManageUsers />} />
        <Route path="restaurants" element={<ManageRestaurants />} />
        <Route path="analytics" element={<AdminAnalytics />} />
        <Route path="reports" element={<AdminReports />} />
      </Route>
    </Routes>
  )
}

export default App