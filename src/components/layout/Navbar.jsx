import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import {
  Leaf, Menu, X, Home, Calculator, BookOpen,
  Users, Stethoscope, Trophy, ChevronRight, LogOut,
} from 'lucide-react'
import { useUser } from '@/context/UserContext'

const NAV_LINKS = [
  { to: '/',            label: 'Inicio',      Icon: Home        },
  { to: '/dashboard',   label: 'Mi progreso', Icon: Trophy      },
  { to: '/calculadora', label: 'Calculadora', Icon: Calculator  },
  { to: '/recetas',     label: 'Recetas',     Icon: BookOpen    },
  { to: '/expertos',    label: 'Expertos',    Icon: Stethoscope },
  { to: '/comunidad',   label: 'Comunidad',   Icon: Users       },
]

export default function Navbar() {
  const { user, signOut } = useUser()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => { setMobileOpen(false) }, [location.pathname])
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  if (!user) return null

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-sage-100 shadow-soft"
        style={{ height: 'var(--navbar-height)' }}
      >
        <div className="page-container h-full flex items-center justify-between gap-3">
          <NavLink to="/" className="flex items-center gap-2 font-extrabold text-sage-600 text-lg shrink-0">
            <div className="w-8 h-8 bg-sage-500 rounded-xl flex items-center justify-center shadow-soft">
              <Leaf size={16} className="text-white" />
            </div>
            <span className="hidden sm:block">MamáNutri</span>
          </NavLink>

          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ to, label }) => (
              <NavLink key={to} to={to} end={to === '/'}
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200
                   ${isActive ? 'bg-sage-50 text-sage-600' : 'text-gray-500 hover:text-sage-600 hover:bg-sage-50'}`
                }>
                {label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:flex items-center gap-1.5 bg-sage-50 border border-sage-200 rounded-full px-3 py-1">
              <span className="text-xs font-bold text-sage-500">S{user.weekOfPregnancy}</span>
              <span className="text-xs text-sage-400">· T{user.trimester}</span>
            </div>
            <div className="hidden md:flex items-center gap-1 xp-badge">
              <Trophy size={11} />
              <span>{user.xpPoints?.toLocaleString()} XP</span>
            </div>
            <NavLink to="/dashboard">
              <div className="w-8 h-8 rounded-full bg-sage-100 border-2 border-sage-300 flex items-center justify-center text-xs font-extrabold text-sage-600">
                {user.initials}
              </div>
            </NavLink>
            <button
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl text-sage-600 hover:bg-sage-50 transition-colors"
              onClick={() => setMobileOpen(prev => !prev)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm md:hidden"
          onClick={() => setMobileOpen(false)} />
      )}

      <div className={`fixed top-0 right-0 bottom-0 z-50 w-72 md:hidden bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-out ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-sage-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-sage-100 border-2 border-sage-300 flex items-center justify-center text-sm font-extrabold text-sage-600">
              {user.initials}
            </div>
            <div>
              <p className="text-sm font-bold text-gray-800">{user.name}</p>
              <p className="text-xs text-sage-500">Semana {user.weekOfPregnancy} · {user.levelName}</p>
            </div>
          </div>
          <button onClick={() => setMobileOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100">
            <X size={18} />
          </button>
        </div>

        <div className="mx-5 mt-4 flex items-center justify-between bg-honey-50 border border-honey-200 rounded-xl px-4 py-2.5">
          <div>
            <p className="text-xs text-honey-600 font-semibold">Nivel {user.level} · {user.levelName}</p>
            <p className="text-xl font-extrabold text-honey-600">{user.xpPoints?.toLocaleString()} XP</p>
          </div>
          <Trophy size={28} className="text-honey-400" />
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3">
          {NAV_LINKS.map(({ to, label, Icon }) => (
            <NavLink key={to} to={to} end={to === '/'}
              className={({ isActive }) =>
                `flex items-center justify-between px-4 py-3 rounded-xl mb-1 font-semibold text-sm transition-all
                 ${isActive ? 'bg-sage-50 text-sage-600 border border-sage-200' : 'text-gray-600 hover:bg-gray-50'}`
              }>
              <div className="flex items-center gap-3">
                <Icon size={18} className="shrink-0" />
                {label}
              </div>
              <ChevronRight size={15} className="text-gray-300" />
            </NavLink>
          ))}
        </nav>

        <div className="px-5 py-4 border-t border-sage-100">
          <button onClick={signOut}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-blush-500 hover:bg-blush-50 transition-colors border border-blush-200">
            <LogOut size={16} />
            Cerrar sesión
          </button>
        </div>
      </div>
    </>
  )
}