import { Routes, Route, Navigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { supabase } from '@/supabase'
import { UserProvider } from '@/context/UserContext'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Home       from '@/pages/Home'
import Dashboard  from '@/pages/Dashboard'
import Calculator from '@/pages/Calculator'
import Recipes    from '@/pages/Recipes'
import Experts    from '@/pages/Experts'
import Community  from '@/pages/Community'
import Login      from '@/pages/Login'
import Register   from '@/pages/Register'
import { Leaf } from 'lucide-react'

// Ruta protegida — solo accesible si estás logueada
function ProtectedRoute({ session, children }) {
  if (!session) return <Navigate to="/login" replace />
  return children
}

// Pantalla de carga
function LoadingScreen() {
  return (
    <div className="min-h-screen gradient-brand flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 bg-sage-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-soft animate-pulse-gentle">
          <Leaf size={32} className="text-white" />
        </div>
        <p className="text-sage-500 font-semibold">Cargando MamáNutri...</p>
      </div>
    </div>
  )
}

export default function App() {
  const [session, setSession] = useState(undefined) // undefined = cargando

  useEffect(() => {
    // Obtiene la sesión actual
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })

    // Escucha cambios de sesión (login/logout)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  // Mientras carga la sesión
  if (session === undefined) return <LoadingScreen />

  return (
    <UserProvider session={session}>
      {session && <Navbar />}
      <main className={session ? 'main-content' : ''}>
        <Routes>
          {/* Rutas públicas */}
          <Route path="/login"   element={session ? <Navigate to="/dashboard" /> : <Login />} />
          <Route path="/registro" element={session ? <Navigate to="/dashboard" /> : <Register />} />

          {/* Rutas protegidas */}
          <Route path="/" element={<ProtectedRoute session={session}><Home /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute session={session}><Dashboard /></ProtectedRoute>} />
          <Route path="/calculadora" element={<ProtectedRoute session={session}><Calculator /></ProtectedRoute>} />
          <Route path="/recetas" element={<ProtectedRoute session={session}><Recipes /></ProtectedRoute>} />
          <Route path="/expertos" element={<ProtectedRoute session={session}><Experts /></ProtectedRoute>} />
          <Route path="/comunidad" element={<ProtectedRoute session={session}><Community /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to={session ? '/dashboard' : '/login'} />} />
        </Routes>
      </main>
      {session && <Footer />}
    </UserProvider>
  )
}