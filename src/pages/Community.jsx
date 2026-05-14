import { Users } from 'lucide-react'
import CommentFeed from '@/components/community/CommentFeed'

export default function Community() {
  return (
    <div className="page-container py-6 section-enter">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-sage-500 rounded-xl flex items-center justify-center shadow-soft">
          <Users size={20} className="text-white" />
        </div>
        <div>
          <h1 className="text-xl font-extrabold text-sage-700">Comunidad</h1>
          <p className="text-xs text-sage-400">Comparte, pregunta y apóyate con otras mamás</p>
        </div>
      </div>
      <CommentFeed />
    </div>
  )
}