import { Link } from 'react-router-dom'
import { Calculator, BookOpen, Users, Stethoscope, Trophy, ChevronRight, Baby } from 'lucide-react'
import { useUser } from '@/context/UserContext'
import useAchievements from '@/hooks/useAchievements'
import { ProgressBar } from '@/components/ui/index.jsx'

function QuickAccessCard({ to, icon: Icon, label, description, color, bgColor }) {
  return (
    <Link to={to} className={`card flex items-center gap-4 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] border ${bgColor}`}>
      <div className={`w-12 h-12 ${color} rounded-2xl flex items-center justify-center shrink-0`}>
        <Icon size={22} className="text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-extrabold text-gray-800">{label}</p>
        <p className="text-xs text-gray-500 mt-0.5">{description}</p>
      </div>
      <ChevronRight size={18} className="text-gray-300 shrink-0" />
    </Link>
  )
}

export default function Home() {
  const { user } = useUser()
  const { levelInfo, stats } = useAchievements()
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Buenos días' : hour < 19 ? 'Buenas tardes' : 'Buenas noches'

  return (
    <div className="page-container py-6 space-y-6 section-enter">
      <div className="gradient-brand rounded-3xl p-6 border border-sage-100">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-xs font-semibold text-sage-500 mb-1">{greeting}, {user.name.split(' ')[0]} 🌿</p>
            <h1 className="text-2xl font-extrabold text-sage-700 leading-tight">Semana {user.weekOfPregnancy}</h1>
            <p className="text-sm text-sage-500 mt-0.5">Trimestre {user.trimester} · {levelInfo.current.name}</p>
          </div>
          <Baby size={44} className="text-sage-300 animate-pulse-gentle" />
        </div>
        <ProgressBar
          value={user.weekOfPregnancy}
          max={40}
          label={`${user.weekOfPregnancy} de 40 semanas`}
          sublabel={`${40 - user.weekOfPregnancy} semanas restantes`}
          color="sage"
          height="h-3"
          showPercentage
        />
        <div className="flex items-center gap-2 mt-4">
          <div className="xp-badge">
            <Trophy size={11} />
            <span>{user.xpPoints.toLocaleString()} XP · Nivel {user.level}</span>
          </div>
          <span className="text-xs text-sage-400">{stats.unlockedCount} medallas obtenidas</span>
        </div>
      </div>

      <div>
        <h2 className="text-sm font-extrabold text-gray-700 mb-3">¿Qué quieres hacer hoy?</h2>
        <div className="space-y-3">
          <QuickAccessCard to="/dashboard"   icon={Trophy}      label="Mi progreso"            description="Ver logros, hidratación y métricas del día"              color="bg-honey-400"  bgColor="border-honey-100" />
          <QuickAccessCard to="/calculadora" icon={Calculator}  label="Calculadora nutricional" description="Calcula tus calorías y macros según tu trimestre"         color="bg-sage-500"   bgColor="border-sage-100" />
          <QuickAccessCard to="/recetas"     icon={BookOpen}    label="Recetas saludables"      description="Filtradas por nutriente: hierro, calcio, ácido fólico..." color="bg-sky-500"    bgColor="border-sky-100" />
          <QuickAccessCard to="/comunidad"   icon={Users}       label="Comunidad"               description="Foros, preguntas y experiencias con otras mamás"          color="bg-blush-400"  bgColor="border-blush-100" />
          <QuickAccessCard to="/expertos"    icon={Stethoscope} label="Panel de expertos"       description="Artículos y consultas con nutricionistas certificadas"    color="bg-purple-500" bgColor="border-purple-100" />
        </div>
      </div>

      <div className="bg-honey-50 border border-honey-200 rounded-2xl p-4">
        <p className="text-xs font-bold text-honey-600 mb-1">💡 Tip del trimestre {user.trimester}</p>
        <p className="text-sm text-gray-700 leading-relaxed">
          {user.trimester === 1 && 'Consume al menos 600 mcg de ácido fólico diario. Los primeros 3 meses son clave para el desarrollo del sistema nervioso de tu bebé.'}
          {user.trimester === 2 && 'Combina alimentos ricos en hierro con vitamina C para mejorar la absorción y prevenir la anemia.'}
          {user.trimester === 3 && 'Aumenta el calcio a 1,000 mg diarios. Los huesos de tu bebé se están mineralizando. Los lácteos y las almendras son excelentes fuentes.'}
        </p>
      </div>
    </div>
  )
}