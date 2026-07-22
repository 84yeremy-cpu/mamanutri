import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Leaf, Mail, Lock, User, Baby, Loader2, Eye, EyeOff } from 'lucide-react'
import { supabase } from '@/supabase'

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '', email: '', password: '', confirmPassword: '', weekOfPregnancy: '',
  })
  const [error,   setError]   = useState('')
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (form.password !== form.confirmPassword) {
      setError('Las contraseñas no coinciden')
      return
    }
    if (form.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres')
      return
    }
    const week = parseInt(form.weekOfPregnancy)
    if (!week || week < 1 || week > 40) {
      setError('La semana debe estar entre 1 y 40')
      return
    }

    setLoading(true)

    const trimester = week <= 13 ? 1 : week <= 26 ? 2 : 3

    const { data, error: signUpError } = await supabase.auth.signUp({
      email:    form.email,
      password: form.password,
    })

    if (signUpError) {
      setError('Error al crear la cuenta: ' + signUpError.message)
      setLoading(false)
      return
    }

    if (data.user) {
      const { error: profileError } = await supabase
        .from('profiles')
        .insert({
          id:                      data.user.id,
          name:                    form.name,
          week_of_pregnancy:       week,
          trimester,
          xp_points:               0,
          level:                   1,
          water_glasses:           0,
          daily_calories_consumed: 0,
          daily_calorie_goal:      2200,
        })

      if (profileError) {
        setError('Error al guardar el perfil: ' + profileError.message)
        setLoading(false)
        return
      }
    }

    setLoading(false)
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen gradient-brand flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-sage-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-soft">
            <Leaf size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-extrabold text-sage-700">MamáNutri</h1>
          <p className="text-sage-500 text-sm mt-1">Crea tu cuenta gratis</p>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="form-label">Tu nombre</label>
              <div className="relative">
                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-sage-400" />
                <input type="text" value={form.name}
                  onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                  placeholder="María García" className="form-input pl-10" required />
              </div>
            </div>

            <div>
              <label className="form-label">Semana de embarazo actual</label>
              <div className="relative">
                <Baby size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-sage-400" />
                <input type="number" value={form.weekOfPregnancy}
                  onChange={e => setForm(p => ({ ...p, weekOfPregnancy: e.target.value }))}
                  placeholder="ej. 22" min={1} max={40}
                  className="form-input pl-10" required />
              </div>
            </div>

            <div>
              <label className="form-label">Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-sage-400" />
                <input type="email" value={form.email}
                  onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                  placeholder="tu@email.com" className="form-input pl-10" required />
              </div>
            </div>

            <div>
              <label className="form-label">Contraseña</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-sage-400" />
                <input type={showPass ? 'text' : 'password'} value={form.password}
                  onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                  placeholder="Mínimo 6 caracteres" className="form-input pl-10 pr-10" required />
                <button type="button" onClick={() => setShowPass(p => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sage-400">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label className="form-label">Confirmar contraseña</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-sage-400" />
                <input type="password" value={form.confirmPassword}
                  onChange={e => setForm(p => ({ ...p, confirmPassword: e.target.value }))}
                  placeholder="Repite tu contraseña" className="form-input pl-10" required />
              </div>
            </div>

            {error && (
              <div className="bg-blush-50 border border-blush-200 rounded-xl p-3 text-sm text-blush-600">
                {error}
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
              {loading
                ? <><Loader2 size={16} className="animate-spin" /> Creando cuenta...</>
                : '🌿 Crear mi cuenta'
              }
            </button>
          </form>

          <div className="mt-4 text-center text-sm text-gray-500">
            ¿Ya tienes cuenta?{' '}
            <Link to="/login" className="text-sage-600 font-semibold hover:underline">
              Inicia sesión
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}