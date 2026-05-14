import { Baby, Sparkles } from 'lucide-react'
import { useUser } from '@/context/UserContext'
import { ProgressBar } from '@/components/ui/index.jsx'
const TRIMESTER_INFO = {
  1: {
    label: 'Primer trimestre',
    tip:   'Enfócate en el ácido fólico y el hierro. Tu bebé está formando sus órganos principales.',
    bg:    'from-sage-50 to-sky-50',
    border:'border-sage-200',
    emoji: '🌱',
  },
  2: {
    label: 'Segundo trimestre',
    tip:   '¡La energía vuelve! Es el mejor momento para establecer hábitos alimenticios sólidos.',
    bg:    'from-sky-50 to-sage-50',
    border:'border-sky-200',
    emoji: '🌸',
  },
  3: {
    label: 'Tercer trimestre',
    tip:   'Aumenta el calcio y la vitamina D. Tu bebé está creciendo rápidamente esta etapa.',
    bg:    'from-blush-50 to-honey-50',
    border:'border-blush-200',
    emoji: '👑',
  },
}

export default function WeekBanner() {
  const { user } = useUser()
  const info = TRIMESTER_INFO[user.trimester] ?? TRIMESTER_INFO[2]
  const progressPercent = Math.round((user.weekOfPregnancy / 40) * 100)

  return (
    <div className={`rounded-2xl border p-5 bg-gradient-to-br ${info.bg} ${info.border} section-enter`}>
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg">{info.emoji}</span>
            <span className="text-xs font-bold text-sage-500 uppercase tracking-wide">
              {info.label}
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-sage-700 leading-tight">
            Semana{' '}
            <span className="text-sage-500">{user.weekOfPregnancy}</span>
            <span className="text-base font-semibold text-sage-400"> / 40</span>
          </h2>
          <p className="text-xs text-sage-600 mt-1.5 leading-relaxed max-w-xs">
            {info.tip}
          </p>
        </div>

        <div className="shrink-0 flex flex-col items-center text-center bg-white/70 rounded-xl px-3 py-2.5 border border-white shadow-soft">
          <Sparkles size={16} className="text-honey-500 mb-1" />
          <span className="text-xs font-bold text-honey-600 uppercase tracking-wide">
            Nivel {user.level}
          </span>
          <span className="text-xs font-extrabold text-honey-500 leading-tight">
            {user.levelName}
          </span>
        </div>
      </div>

      <ProgressBar
        value={user.weekOfPregnancy}
        max={40}
        label={`Semana ${user.weekOfPregnancy} de 40`}
        sublabel={`${progressPercent}% del embarazo completado · ${40 - user.weekOfPregnancy} semanas restantes`}
        color="sage"
        height="h-3"
        showPercentage={true}
      />

      <div className="flex items-center gap-2 mt-3">
        <Baby size={14} className="text-sage-400 animate-pulse-gentle" />
        <span className="text-xs text-sage-400 font-medium">
          Tu bebé está creciendo contigo 💚
        </span>
      </div>
    </div>
  )
}