import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import { Service, Simple } from './pages/Pages'
import Home from './pages/Home'
import Reveal from './components/Reveal'
import Book from './pages/Book'
import MyBookings from './pages/MyBookings'
import OurStory from './pages/OurStory'
import { AuthProvider } from './services/api'
import Admin from './admin/Dashboard'
import Login from './pages/Login'
import { services } from './data/services'
import WelcomePopup from './components/WelcomePopup'
import './styles.css'
import Policies from './pages/Policies'

createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <BrowserRouter>
      <Routes>
        <Route element={<><Layout /><WelcomePopup /></>}>
          <Route index element={<Reveal><Home /></Reveal>} />
          {Object.keys(services).map((k) => (
            <Route key={k} path={k} element={<Service key={k} id={k} />} />
          ))}
          <Route path="gallery" element={<Simple page="gallery" />} />
          <Route path="book" element={<Book />} />
          <Route path="login" element={<Login />} />
          <Route path="my-bookings" element={<MyBookings />} />
          <Route path="our-story" element={<OurStory />} />
          <Route path="admin/dashboard" element={<Admin />} />
          <Route path="admin" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Reveal><Home /></Reveal>} />
          <Route path="policies/:slug" element={<Policies />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </AuthProvider>
)