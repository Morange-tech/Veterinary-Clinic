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

// Public Pages
import Home from './pages/public/Home.jsx'
import Services from './pages/public/Services.jsx'
import VeterinaryCenters from './pages/public/VeterinaryCenters.jsx'
import ClinicDetails from "./pages/public/ClinicDetails";

// Client Pages
import Dashboard from './pages/client/Dashboard.jsx'
import Appointments from './pages/client/Appointments.jsx'
import BookAppointment from './pages/client/BookAppointment.jsx'
import Pets from './pages/client/Pets.jsx'
import AddPet from './pages/client/AddPet.jsx'
import PetDetails from './pages/client/PetDetails.jsx'
import Shop from './pages/client/shop/Shop.jsx'
import ProductDetails from './pages/client/shop/ProductDetails.jsx'
import Checkout from './pages/client/shop/Checkout.jsx'
import Orders from './pages/client/shop/Orders.jsx'
import OrderDetails from './pages/client/shop/OrderDetails.jsx'
import Notifications from './pages/client/Notifications.jsx'

// Admin Pages
/* import AdminDashboard from './pages/admin/Dashboard.jsx'
import ClinicManagement from './pages/admin/ClinicManagement.jsx'
import UserManagement from './pages/admin/UserManagement.jsx'
import AppointmentsMonitoring from './pages/admin/AppointmentsMonitoring.jsx'
import OrdersMonitoring from './pages/admin/OrdersMonitoring.jsx'
import Reports from './pages/admin/Reports.jsx'
 */
// Clinic Pages
/* import ClinicDashboard from './pages/clinic/Dashboard.jsx'
import ServicesManagement from './pages/clinic/ServicesManagement.jsx'
import AppointmentsManagement from './pages/clinic/AppointmentsManagement.jsx'
import ProductsManagement from './pages/clinic/ProductsManagement.jsx'
import OrdersManagement from './pages/clinic/OrdersManagement.jsx'
import Reviews from './pages/clinic/Reviews.jsx' */
// Error Pages
import UnauthorizedPage from './pages/UnauthorizedPage'
import NotFoundPage from './pages/NotFoundPage'

// Protected Route
import ProtectedRoute from './auth/ProtectedRoute'
import RootLayer from './components/layout/RootLayer.jsx'
import About from './pages/public/About.jsx'
import Contact from './pages/public/Contact.jsx'
import FindVet from './pages/public/FindVet.jsx'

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
        <Route element={<RootLayer />}>
        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/centers" element={<VeterinaryCenters />} />

        {/* Client Dashboard */}
        <Route
          path="/client-dashboard"
          element={
              <Dashboard />
          }
        />

        {/* Appointments */}
        <Route
          path="/appointments"
          element={
              <Appointments />
          }
        />

        <Route
          path="/appointments/book"
          element={
              <BookAppointment />
          }
        />

        {/* Pets */}
        <Route
          path="/pets"
          element={
            <ProtectedRoute requiredRole="client">
              <Pets />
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
          path="/pets/edit/:id"
          element={
            <ProtectedRoute requiredRole="client">
              <AddPet />
            </ProtectedRoute>
          }
        />

        {/* Shop */}
        <Route
          path="/shop"
          element={
            
              <Shop />
          }
        />

        <Route
          path="/shop/products/:id"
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
              <Checkout  />
            </ProtectedRoute>
          }
        />

        {/* Orders */}
        <Route
          path="/orders"
          element={
            <ProtectedRoute requiredRole="client">
              <Orders />
            </ProtectedRoute>
          }
        />

        <Route
          path="/orders/:id"
          element={<OrderDetails />}
        />

        <Route
          path="/find-vet"
          element={<FindVet />}
        />

        <Route
        path="/center/:id"
        element={<ClinicDetails />}
      />

        {/* Notifications */}
        <Route
          path="/notifications"
          element={
            <ProtectedRoute requiredRole="client">
              <Notifications />
            </ProtectedRoute>
          }
        />
        {/* contact */}
        <Route
          path="/contact"
          element={
              <Contact />
          }
        />
        {/* about */}
        <Route
          path="/about"
          element={
              <About />
          }
        />

        <Route path="*" element={<NotFoundPage />} />
        <Route path="/unauthorized" element={<UnauthorizedPage />} />
      </Route>

        {/* Admin Routes */}
        {/* <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        /> */}
        {/* <Route
          path="/admin/clinics"
          element={
            <ProtectedRoute requiredRole="admin">
              <ClinicManagement />
            </ProtectedRoute>
          }
        /> */}
        {/* <Route
          path="/admin/users"
          element={
            <ProtectedRoute requiredRole="admin">
              <UserManagement />
            </ProtectedRoute>
          }
        /> */}
        {/* <Route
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
        {/*<Route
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
              <Reviews />
            </ProtectedRoute>
          }
        /> */}

        {/* Error Routes */}
        <Route path="/unauthorized" element={<UnauthorizedPage />} />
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
