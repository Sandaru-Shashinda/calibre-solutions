import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from './layouts/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import OdooPartnership from './pages/OdooPartnership'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

// Split out of the main bundle: visitors to the marketing site never download
// the admin panel, and it grows over time without slowing the public pages.
const AdminApp = lazy(() => import('./admin/AdminApp'))

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="odoo-partnership" element={<OdooPartnership />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Outside <Layout> — the panel brings its own shell. */}
        <Route
          path="/admin/*"
          element={
            <Suspense fallback={<div className="min-h-screen bg-navy-50" />}>
              <AdminApp />
            </Suspense>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
