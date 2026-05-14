import { Routes, Route } from 'react-router-dom'
import { UserProvider } from '@/context/UserContext'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Home       from '@/pages/Home'
import Dashboard  from '@/pages/Dashboard'
import Calculator from '@/pages/Calculator'
import Recipes    from '@/pages/Recipes'
import Experts    from '@/pages/Experts'
import Community  from '@/pages/Community'

export default function App() {
  return (
    <UserProvider>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/"            element={<Home />} />
          <Route path="/dashboard"   element={<Dashboard />} />
          <Route path="/calculadora" element={<Calculator />} />
          <Route path="/recetas"     element={<Recipes />} />
          <Route path="/expertos"    element={<Experts />} />
          <Route path="/comunidad"   element={<Community />} />
          <Route path="*"            element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </UserProvider>
  )
}