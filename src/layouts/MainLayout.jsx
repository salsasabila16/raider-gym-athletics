import { Outlet, useLocation } from 'react-router-dom'

import { Footer } from '../components/layout/Footer'
import { Navbar } from '../components/layout/Navbar'
import { ScrollToTop } from '../components/ui/ScrollToTop'

export function MainLayout() {
  const location = useLocation()

  return (
    <div className="flex min-h-svh flex-col bg-cream">
      <ScrollToTop />
      <Navbar />
      <main key={location.pathname} className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
