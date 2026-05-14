import { useState } from 'react'
import { Send, Users, Filter } from 'lucide-react'
import CommentCard from './CommentCard'
import { useUser } from '@/context/UserContext'

const MOCK_POSTS = [
  {
    id: 'p1', author: 'María Fernández', initials: 'MF', week: 18, timeAgo: 'hace 2h',
    text: '¡Hola a todas! Estoy en la semana 18 y el médico me dijo que tengo anemia leve. ¿Alguien pasó por lo mismo? ¿Qué alimentos les ayudaron más para subir el hierro?',
    likes: 12, tags: ['hierro', 'anemia'],
    replies: [
      { id: 'r1', author: 'Dra. L. Ramos', initials: 'LR', week: null, timeAgo: 'hace 1h',
        text: 'Hola María, es muy común en el segundo trimestre. Te recomiendo combinar alimentos ricos en hierro con vitamina C para mejorar la absorción. Evita el café justo después de comer.',
        likes: 8, isExpert: true },
      { id: 'r2', author: 'Carla Torres', initials: 'CT', week: 24, timeAgo: 'hace 45 min',
        text: 'A mí me pasó igual en la semana 20. El jugo de naranja con las lentejas hizo una gran diferencia. ¡Ánimo!',
        likes: 5 },
    ],
  },
  {
    id: 'p2', author: 'Luciana Paz', initials: 'LP', week: 30, timeAgo: 'hace 4h',
    text: '¿Alguien tiene recetas fáciles y ricas en calcio para el tercer trimestre? Ya no aguanto la leche sola 😅',
    likes: 20, tags: ['calcio', 'recetas', 'tercertrimestre'],
    replies: [
      { id: 'r3', author: 'Ana Ruiz', initials: 'AR', week: 32, timeAgo: 'hace 3h',
        text: 'La pasta de brócoli con almendras que está en la sección de recetas es deliciosa y tiene muchísimo calcio.',
        likes: 7 },
    ],
  },
  {
    id: 'p3', author: 'Valeria Mendoza', initials: 'VM', week: 8, timeAgo: 'hace 6h',
    text: 'Primera vez embarazada y estoy súper desorientada con la alimentación 😰. La aplicación me está ayudando muchísimo. Hoy completé mi primera semana registrando todo. ¡Gané mi primera medalla! 🏅',
    likes: 35, tags: ['primerembcaso', 'logros'], replies: [],
  },
  {
    id: 'p4', author: 'Sofía Delgado', initials: 'SD', week: 14, timeAgo: 'hace 1 día',
    text: 'Tip del día: añadir limón a las ensaladas ayuda a absorber el hierro de los vegetales. ¡Pequeños cambios, grandes diferencias! 💚',
    likes: 28, tags: ['tips', 'hierro'],
    replies: [
      { id: 'r4', author: 'Patricia Vega', initials: 'PV', week: 16, timeAgo: 'hace 20h',
        text: 'No sabía eso de la vitamina C con el hierro. ¡Gracias por el tip!', likes: 3 },
    ],
  },
]

const FORUM_CATEGORIES = [
  { id: 'all',       label: 'Todos',     emoji: '🌿' },
  { id: 'nutrition', label: 'Nutrición', emoji: '🥗' },
  { id: 'recipes',   label: 'Recetas',   emoji: '🍲' },
  { id: 'symptoms',  label: 'Síntomas',  emoji: '💬' },
  { id: 'logros',    label: 'Logros',    emoji: '🏅' },
  { id: 'tips',      label: 'Tips',      emoji: '💡' },
]

export default function CommentFeed() {
  const { user } = useUser()
  const [posts,          setPosts]          = useState(MOCK_POSTS)
  const [activeCategory, setActiveCategory] = useState('all')
  const [newPostText,    setNewPostText]    = useState('')
  const [posting,        setPosting]        = useState(false)

  const handlePublish = () => {
    if (!newPostText.trim()) return
    setPosting(true)
    setTimeout(() => {
      const newPost = {
        id: `p-${Date.now()}`, author: user.name, initials: user.initials,
        week: user.weekOfPregnancy, timeAgo: 'Ahora',
        text: newPostText.trim(), likes: 0, tags: [], replies: [], isOwn: true,
      }
      setPosts(prev => [newPost, ...prev])
      setNewPostText('')
      setPosting(false)
    }, 500)
  }

  const filteredPosts = activeCategory === 'all'
    ? posts
    : posts.filter(p => p.tags?.includes(activeCategory))

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-3 text-center">
        {[
          { label: 'Mamás activas',     value: '1,248', emoji: '👩‍👧' },
          { label: 'Posts esta semana', value: '87',    emoji: '💬' },
          { label: 'Expertos',          value: '12',    emoji: '⚕️' },
        ].map(stat => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-100 p-3 shadow-soft">
            <div className="text-xl mb-0.5">{stat.emoji}</div>
            <p className="text-lg font-extrabold text-sage-700">{stat.value}</p>
            <p className="text-xs text-gray-400">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-full bg-sage-100 border-2 border-sage-300 flex items-center justify-center text-sm font-extrabold text-sage-600 shrink-0">
            {user.initials}
          </div>
          <p className="text-sm font-semibold text-gray-700">
            {user.name} · <span className="text-sage-500">Semana {user.weekOfPregnancy}</span>
          </p>
        </div>
        <textarea
          value={newPostText} onChange={e => setNewPostText(e.target.value)}
          placeholder="Comparte una experiencia, duda o tip con la comunidad..."
          rows={3} className="form-input resize-none mb-3 text-sm"
          onKeyDown={e => { if (e.key === 'Enter' && e.ctrlKey) handlePublish() }}
        />
        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-400">Ctrl+Enter para publicar</p>
          <button onClick={handlePublish} disabled={!newPostText.trim() || posting} className="btn-primary">
            {posting ? <span className="animate-pulse">Publicando...</span> : <><Send size={15} /> Publicar</>}
          </button>
        </div>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-3">
          <Filter size={14} className="text-sage-400" />
          <span className="text-xs font-semibold text-sage-600">Foros</span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {FORUM_CATEGORIES.map(cat => (
            <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 border transition-all duration-200
                ${activeCategory === cat.id ? 'bg-sage-500 text-white border-sage-500 shadow-soft' : 'bg-white text-gray-600 border-gray-200 hover:border-sage-300'}`}>
              <span>{cat.emoji}</span> {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredPosts.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <Users size={32} className="mx-auto mb-3 opacity-30" />
            <p className="text-sm font-semibold">No hay posts en esta categoría aún.</p>
            <p className="text-xs mt-1">¡Sé la primera en compartir algo!</p>
          </div>
        ) : (
          filteredPosts.map(post => <CommentCard key={post.id} comment={post} />)
        )}
      </div>
    </div>
  )
}