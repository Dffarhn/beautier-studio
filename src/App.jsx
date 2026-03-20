import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/home/HomePage.jsx'
import ServicesPage from './pages/services/ServicesPage.jsx'
import PackagesPage from './pages/packages/PackagesPage.jsx'
import TherapistsPage from './pages/therapists/TherapistsPage.jsx'
import ContactPage from './pages/contact/ContactPage.jsx'
import BookingPage from './pages/booking/BookingPage.jsx'
import ServiceDetailPage from './pages/services/ServiceDetailPage.jsx'
import PackageDetailPage from './pages/packages/PackageDetailPage.jsx'
import MemberAreaPage from './pages/member/MemberAreaPage.jsx'
import MemberBookingsPage from './pages/member/MemberBookingsPage.jsx'
import AdminPage from './pages/admin/AdminPage.jsx'
import LoginPage from './pages/login/LoginPage.jsx'
import ScrollToTop from './ScrollToTop.jsx'
import TherapistDetailPage from './pages/therapists/TherapistDetailPage.jsx'

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-[color:var(--brand-base-2)] text-slate-900">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:id" element={<ServiceDetailPage />} />
          <Route path="/packages" element={<PackagesPage />} />
          <Route path="/packages/:id" element={<PackageDetailPage />} />
          <Route path="/therapists/:id" element={<TherapistDetailPage />} />
          <Route path="/therapists" element={<TherapistsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/memberarea" element={<MemberAreaPage />} />
          <Route
            path="/memberarea/bookings"
            element={<MemberBookingsPage />}
          />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/admin/:page/:id" element={<AdminPage />} />
          <Route path="/admin/:page" element={<AdminPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App

