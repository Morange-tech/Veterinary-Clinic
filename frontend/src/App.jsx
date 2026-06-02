import { RouterProvider, createBrowserRouter, Route, createRoutesFromElements } from 'react-router-dom'
import { AuthProvider } from './auth/AuthProvider'

// Auth Pages
import ClientLogin from './pages/auth/client/Login'
import ClientRegister from './pages/auth/client/Register'
import ClientForgotPassword from './pages/auth/client/ForgotPassword'
import ClientResetPassword from './pages/auth/client/ResetPassword'
import AdminLogin from './pages/auth/admin/Login'
import AdminForgotPassword from './pages/auth/admin/ForgotPassword'
import AdminResetPassword from './pages/auth/admin/ResetPassword'
import ClinicLogin from './pages/auth/clinic/Login'
import ClinicForgotPassword from './pages/auth/clinic/ForgotPassword'
import ClinicResetPassword from './pages/auth/clinic/ResetPassword'

// Dashboard Pages
import AdminDashboard from './features/admin/AdminDashboard'
import ClientDashboard from './features/client/ClientDashboard'
import ClinicDashboard from './features/clinic/ClinicDashboard'

// Admin Modules
import ClinicManagement from './features/admin/clinic-management/ClinicManagement'
import UserManagement from './features/admin/user-management/UserManagement'
import AppointmentsMonitoring from './features/admin/appointments-monitoring/AppointmentsMonitoring'
import OrdersMonitoring from './features/admin/orders-monitoring/OrdersMonitoring'
import ReportsDashboard from './features/admin/reports/ReportsDashboard'

// Client Modules
import AddPet from './features/client/pets/AddPet'
import PetDetails from './features/client/pets/PetDetails'
import BookAppointment from './features/client/appointments/BookAppointment'
import TrackAppointments from './features/client/appointments/TrackAppointments'
import BrowseProducts from './features/client/shop/BrowseProducts'
import ProductDetails from './features/client/shop/ProductDetails'
import CartCheckout from './features/client/shop/CartCheckout'
import ClientOrders from './features/client/orders/ClientOrders'
import Notifications from './features/client/notifications/Notifications'
import Home from './pages/Home.jsx'

// Clinic Modules
import ServicesManagement from './features/clinic/services-management/ServicesManagement'
import AppointmentsManagement from './features/clinic/appointments-management/AppointmentsManagement'
import ProductsManagement from './features/clinic/products-management/ProductsManagement'
import OrdersManagement from './features/clinic/orders-management/OrdersManagement'
import ReviewsDashboard from './features/clinic/reviews/ReviewsDashboard'

// Error Pages
import UnauthorizedPage from './pages/UnauthorizedPage'
import NotFoundPage from './pages/NotFoundPage'

// Protected Route
import ProtectedRoute from './auth/ProtectedRoute'
import Services from './pages/Services.jsx'

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route>
        {/* Auth Routes */}
        <Route path="/login" element={<ClientLogin />} />
        <Route path="/register" element={<ClientRegister />} />
        <Route path="/forgot-password" element={<ClientForgotPassword />} />
        <Route path="/reset-password/:token" element={<ClientResetPassword />} />
        <Route path="/client-login" element={<ClientLogin />} />
        <Route path="/client-register" element={<ClientRegister />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin/forgot-password" element={<AdminForgotPassword />} />
        <Route path="/admin/reset-password/:token" element={<AdminResetPassword />} />
        <Route path="/clinic-login" element={<ClinicLogin />} />
        <Route path="/clinic/forgot-password" element={<ClinicForgotPassword />} />
        <Route path="/clinic/reset-password/:token" element={<ClinicResetPassword />} />

        {/* Client Routes */}
        <Route path='/' element={<Home />}/>
        <Route
          path="/client-dashboard"
          element={
            <ProtectedRoute requiredRole="client">
              <ClientDashboard />
            </ProtectedRoute>
          }
        />
        <Route path='/services' element={<Services />}/>
        <Route
          path="/pets"
          element={
            <ProtectedRoute requiredRole="client">
              <div>Pets List</div>
            </ProtectedRoute>
          }
        />
        <Route
          path="/pets/add"
          element={
            <ProtectedRoute requiredRole="client">
              <AddPet />
            </ProtectedRoute>
          }
        />
        <Route
          path="/pets/:id"
          element={
            <ProtectedRoute requiredRole="client">
              <PetDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/appointments/book"
          element={
            <ProtectedRoute requiredRole="client">
              <BookAppointment />
            </ProtectedRoute>
          }
        />
        <Route
          path="/appointments"
          element={
            <ProtectedRoute requiredRole="client">
              <TrackAppointments />
            </ProtectedRoute>
          }
        />
        <Route
          path="/shop"
          element={
            <ProtectedRoute requiredRole="client">
              <BrowseProducts />
            </ProtectedRoute>
          }
        />
        <Route
          path="/shop/:id"
          element={
            <ProtectedRoute requiredRole="client">
              <ProductDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/checkout"
          element={
            <ProtectedRoute requiredRole="client">
              <CartCheckout />
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectedRoute requiredRole="client">
              <ClientOrders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/notifications"
          element={
            <ProtectedRoute requiredRole="client">
              <Notifications />
            </ProtectedRoute>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/clinics"
          element={
            <ProtectedRoute requiredRole="admin">
              <ClinicManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute requiredRole="admin">
              <UserManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/appointments"
          element={
            <ProtectedRoute requiredRole="admin">
              <AppointmentsMonitoring />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/orders"
          element={
            <ProtectedRoute requiredRole="admin">
              <OrdersMonitoring />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/reports"
          element={
            <ProtectedRoute requiredRole="admin">
              <ReportsDashboard />
            </ProtectedRoute>
          }
        />

        {/* Clinic Routes */}
        <Route
          path="/clinic-dashboard"
          element={
            <ProtectedRoute requiredRole="clinic">
              <ClinicDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/clinic/services"
          element={
            <ProtectedRoute requiredRole="clinic">
              <ServicesManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/clinic/appointments"
          element={
            <ProtectedRoute requiredRole="clinic">
              <AppointmentsManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/clinic/products"
          element={
            <ProtectedRoute requiredRole="clinic">
              <ProductsManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/clinic/orders"
          element={
            <ProtectedRoute requiredRole="clinic">
              <OrdersManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/clinic/reviews"
          element={
            <ProtectedRoute requiredRole="clinic">
              <ReviewsDashboard />
            </ProtectedRoute>
          }
        />

        {/* Error Routes */}
        <Route path="/unauthorized" element={<UnauthorizedPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    )
  )

  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  )
}

export default App
