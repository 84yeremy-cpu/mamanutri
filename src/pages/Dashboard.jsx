import { Trophy, Droplets, Flame, Heart } from 'lucide-react'
import { useUser } from '@/context/UserContext'
import useAchievements from '@/hooks/useAchievements'
import WeekBanner from '@/components/dashboard/WeekBanner'
import { ProgressBar } from '@/components/ui/index.jsx'
function MetricCard({ icon: Icon, label, value, sub, color, bgColor, borderColor }) {
  return (
    <div className={`${bgColor} ${borderColor} border rounded-2xl p-4`}>
      <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 bg-white/60`}>
        <Icon size={16} className={color} />
      </div>
      <p className="text-xs text-gray-500 font-semibold mb-0.5">{label}</p>
      <p className={`text-2xl font-extrabold ${color}`}>{value}</p>
      <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
    </div>
  )
}

function AchievementBadge({ achievement }) {
  return (
    <div className={`flex flex-col items-center text-center p-3 rounded-xl border transition-all duration-200
      ${achievement.unlocked ? 'bg-white border-sage-200 hover:shadow-soft hover:-translate-y-0.5' : 'bg-gray-50 border-gray-100 opacity-40 grayscale'}`}
      title={achievement.description}>
      <span className="text-2xl mb-1.5">{achievement.emoji}</span>
      <p className="text-xs font-bold text-gray-700 leading-tight">{achievement.name}</p>
      <p className="text-xs text-honey-600 font-semibold mt-0.5">+{achievement.xpReward} XP</p>
      {!achievement.unlocked && <p className="text-xs text-gray-400 mt-0.5">🔒 Bloqueada</p>}
    </div>
  )
}

export default function Dashboard() {
  const { user, logWater } = useUser()
  const { levelInfo, achievements, stats } = useAchievements()
  const waterGlasses = Array.from({ length: 8 }, (_, i) => i < (user?.waterGlasses ?? 0))
  if (!user) return <div className="page-container py-6 text-center"><p className="text-sage-500 font-semibold mt-20">🌿 Cargando tu perfil...</p></div>
  return (
    <div className="page-container py-6 space-y-5 section-enter">
      <div>
        <h1 className="text-xl font-extrabold text-sage-700">Hola, {user.name.split(' ')[0]} 👋</h1>
        <p className="text-xs text-sage-400 mt-0.5">{new Date().toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
      </div>

      <WeekBanner />

      <div className="card">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xl">{levelInfo.current.emoji}</span>
            <div>
              <p className="text-xs text-gray-500">Nivel {levelInfo.current.level}</p>
              <p className="text-sm font-extrabold text-honey-600">{levelInfo.current.name}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xl font-extrabold text-honey-500">{user.xpPoints.toLocaleString()} XP</p>
            {levelInfo.next && <p className="text-xs text-gray-400">Faltan {levelInfo.xpForNext} XP para {levelInfo.next.name}</p>}
          </div>
        </div>
        {levelInfo.next && (
          <ProgressBar value={levelInfo.xpInCurrentLevel} max={levelInfo.next.minXP - levelInfo.current.minXP}
            label={`Progreso al nivel ${levelInfo.next.level}`} color="honey" height="h-3" showPercentage />
        )}
      </div>

      <div>
        <h2 className="text-sm font-extrabold text-gray-700 mb-3">📊 Tu día de hoy</h2>
        <div className="grid grid-cols-2 gap-3">
          <MetricCard icon={Flame}  label="Calorías" value={user.dailyCaloriesConsumed.toLocaleString()} sub={`Meta: ${user.dailyCalorieGoal.toLocaleString()} kcal`} color="text-honey-600" bgColor="bg-honey-50" borderColor="border-honey-200" />
          <MetricCard icon={Heart}  label="Hierro"   value="24 mg" sub="Meta: 27 mg/día" color="text-blush-500" bgColor="bg-blush-50" borderColor="border-blush-200" />
        </div>
        <div className="mt-3">
          <ProgressBar value={user.dailyCaloriesConsumed} max={user.dailyCalorieGoal}
            label="Calorías consumidas hoy" sublabel={`${user.dailyCalorieGoal - user.dailyCaloriesConsumed} kcal restantes`}
            color="honey" height="h-2.5" showPercentage />
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Droplets size={18} className="text-sky-500" />
            <h2 className="text-sm font-extrabold text-gray-700">Hidratación</h2>
          </div>
          <span className="xp-badge text-xs">+5 XP/vaso</span>
        </div>
        <p className="text-xs text-gray-500 mb-3">
          {user.waterGlasses} de 8 vasos · {user.waterGlasses >= 8 ? '✅ ¡Meta cumplida!' : `${8 - user.waterGlasses} vasos más para completar`}
        </p>
        <div className="flex gap-2 flex-wrap">
          {waterGlasses.map((filled, i) => (
            <button key={i} onClick={() => !filled && logWater()} disabled={filled}
              className={`w-10 h-10 rounded-xl border-2 text-xl transition-all duration-200 flex items-center justify-center
                ${filled ? 'bg-sky-100 border-sky-300 cursor-default scale-95' : 'bg-white border-gray-200 hover:border-sky-400 hover:bg-sky-50 hover:scale-110 active:scale-95'}`}>
              {filled ? '💧' : '○'}
            </button>
          ))}
        </div>
        <ProgressBar value={user.waterGlasses} max={8} color="sky" height="h-2" className="mt-3" />
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Trophy size={18} className="text-honey-500" />
            <h2 className="text-sm font-extrabold text-gray-700">Mis medallas</h2>
          </div>
          <span className="text-xs text-sage-500 font-semibold">{stats.unlockedCount}/{stats.totalAchievements} desbloqueadas</span>
        </div>
        <ProgressBar value={stats.unlockedCount} max={stats.totalAchievements}
          sublabel={`${stats.completionPercent}% de logros completados`} color="honey" height="h-2" className="mb-4" />
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {[...achievements.filter(a => a.unlocked), ...achievements.filter(a => !a.unlocked).slice(0, 4)]
            .map(ach => <AchievementBadge key={ach.id} achievement={ach} />)}
        </div>
      </div>
    </div>
  )
}