import { RouterProvider, createBrowserRouter, Route, createRoutesFromElements } from 'react-router-dom'
import { AuthProvider } from './auth/AuthProvider'
import { ToastProvider } from './components/ui/ToastProvider'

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
import EditPet from './pages/client/EditPet.jsx'
import PetDetails from './pages/client/PetDetails.jsx'
import Shop from './pages/client/shop/Shop.jsx'
import ProductDetails from './pages/client/shop/ProductDetails.jsx'
import Cart from './pages/client/shop/Cart.jsx'
import Checkout from './pages/client/shop/Checkout.jsx'
import Orders from './pages/client/shop/Orders.jsx'
import OrderDetails from './pages/client/shop/OrderDetails.jsx'
import OrderSuccess from './pages/client/shop/OrderSuccess.jsx'
import Notifications from './pages/client/Notifications.jsx'

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard.jsx'
import ClinicsManagement from './pages/admin/ClinicsManagement.jsx'
import AdminClinicDetails from './pages/admin/AdminClinicDetails.jsx'
import Products from './pages/admin/Products.jsx'
import UserManagement from './pages/admin/UserManagement.jsx'
import AppointmentsMonitoring from './pages/admin/AppointmentsMonitoring.jsx'
import OrdersMonitoring from './pages/admin/OrdersMonitoring.jsx'
import VeterinariansMonitoring from './pages/admin/VeterinariansMonitoring.jsx'
import ReviewsMonitoring from './pages/admin/ReviewsMonitoring.jsx'
import Reports from './pages/admin/Reports.jsx'
import Settings from './pages/admin/Settings.jsx'
// Clinic Pages
import ClinicDashboard from './pages/clinic/Dashboard.jsx'
import AppointmentsManagement from './pages/clinic/AppointmentsManagement.jsx'
import Veterinarians from './pages/clinic/Veterinarians.jsx'
import ProductsManagement from './pages/clinic/ProductsManagement.jsx'
import OrdersManagement from './pages/clinic/OrdersManagement.jsx' 
//import ServicesManagement from './pages/clinic/ServicesManagement.jsx'
import SettingsManagement from './pages/clinic/SettingsManagement.jsx'
import Reviews from './pages/clinic/Reviews.jsx'

// Error Pages
import UnauthorizedPage from './pages/UnauthorizedPage'
import NotFoundPage from './pages/NotFoundPage'
import RouteError from './pages/RouteError'

// Protected Route
import ProtectedRoute from './auth/ProtectedRoute'
import RootLayer from './components/layout/RootLayer.jsx'
import About from './pages/public/About.jsx'
import Contact from './pages/public/Contact.jsx'
import FindVet from './pages/public/FindVet.jsx'

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route errorElement={<RouteError />}>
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
          path="/dashboard"
          element={
            <ProtectedRoute requiredRole="client">
              <Dashboard />
            </ProtectedRoute>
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
              <EditPet />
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
              <ProductDetails />
          }
        />
        <Route
          path="/cart"
          element={<Cart />}
        />

        <Route
          path="/checkout"
          element={
              <Checkout  />
          }
        />

        {/* Orders */}
        <Route
          path="/orders"
          element={
              <Orders />
          }
        />

        <Route
          path="/orders/:id"
          element={<OrderDetails />}
        />

        <Route
          path="/order/success"
          element={<OrderSuccess />}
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
        <Route
          path="/admin/dashboard"
          element={
              <AdminDashboard />
          }
        />
        <Route
          path="/admin/clinics"
          element={
              <ClinicsManagement />
          }
        />
        <Route
          path="/admin/clinics/:id"
          element={
              <AdminClinicDetails />
          }
        />
        <Route
          path="/admin/products"
          element={
              <Products />
          }
        />
        <Route
          path="/admin/users"
          element={
              <UserManagement />
          }
        />
        <Route
          path="/admin/veterinarians"
          element={
              <VeterinariansMonitoring />
          }
        />
        <Route
          path="/admin/appointments"
          element={
              <AppointmentsMonitoring />
          }
        />
        <Route
          path="/admin/orders"
          element={
              <OrdersMonitoring />
          }
        />
        <Route
          path="/admin/reviews"
          element={
              <ReviewsMonitoring />
          }
        />
        <Route
          path="/admin/reports"
          element={
              <Reports />
          }
        />
        <Route
          path="/admin/settings"
          element={
              <Settings />
          }
        />

        {/* Clinic Routes */}
        <Route
          path="/clinic/dashboard"
          element={
            
              <ClinicDashboard />
           
            }
        />
        <Route
          path="/clinic/appointments"
          element={
          <AppointmentsManagement />
          }
        />
        <Route
          path="/clinic/veterinarians"
          element={
          <Veterinarians />
          }
        />
          <Route
            path="/clinic/products"
            element={
                <ProductsManagement />
            }
          />
          <Route
            path="/clinic/orders"
            element={
                <OrdersManagement />
            }
          />
          <Route
            path="/clinic/reviews"
            element={
                <Reviews />
            }
          />
          <Route
          path="/clinic/settings"
          element={
            <SettingsManagement />
          }
          />
        {/* <Route
          path="/clinic/services"
          element={
            <ProtectedRoute requiredRole="clinic">
              <ServicesManagement />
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
      <ToastProvider>
        <RouterProvider router={router} />
      </ToastProvider>
    </AuthProvider>
  )
}

export default App
