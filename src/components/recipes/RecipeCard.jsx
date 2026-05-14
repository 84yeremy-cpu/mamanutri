import { useState } from 'react'
import { Clock, Flame, X, Star, ChevronRight } from 'lucide-react'

const CATEGORY_COLORS = {
  iron:    { bg: 'bg-blush-50',  border: 'border-blush-200',  text: 'text-blush-600'  },
  folate:  { bg: 'bg-sage-50',   border: 'border-sage-200',   text: 'text-sage-600'   },
  calcium: { bg: 'bg-sky-50',    border: 'border-sky-200',    text: 'text-sky-600'    },
  omega3:  { bg: 'bg-blue-50',   border: 'border-blue-200',   text: 'text-blue-600'   },
  vitamins:{ bg: 'bg-honey-50',  border: 'border-honey-200',  text: 'text-honey-600'  },
}

const DIFFICULTY_COLORS = {
  'muy fácil': 'text-sage-500 bg-sage-50',
  'fácil':     'text-sky-500  bg-sky-50',
  'media':     'text-honey-600 bg-honey-50',
}

function RecipeModal({ recipe, onClose }) {
  if (!recipe) return null
  const colors = CATEGORY_COLORS[recipe.category] ?? CATEGORY_COLORS.iron
  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl shadow-2xl max-h-[90dvh] overflow-y-auto animate-fade-in-up"
        onClick={e => e.stopPropagation()}
      >
        <div className={`${colors.bg} rounded-t-3xl sm:rounded-t-2xl p-5 pb-4`}>
          <div className="flex items-start justify-between mb-2">
            <span className="text-4xl">{recipe.emoji}</span>
            <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full bg-white/80 text-gray-500 hover:bg-white">
              <X size={16} />
            </button>
          </div>
          <h2 className="text-lg font-extrabold text-gray-800 mb-1">{recipe.name}</h2>
          <p className="text-sm text-gray-600 leading-relaxed">{recipe.description}</p>
        </div>

        <div className="p-5 space-y-4">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="bg-sage-50 rounded-xl p-3">
              <Clock size={16} className="text-sage-400 mx-auto mb-1" />
              <p className="text-sm font-bold text-sage-700">{recipe.prepTime} min</p>
              <p className="text-xs text-gray-400">Preparación</p>
            </div>
            <div className="bg-honey-50 rounded-xl p-3">
              <Flame size={16} className="text-honey-500 mx-auto mb-1" />
              <p className="text-sm font-bold text-honey-600">{recipe.calories}</p>
              <p className="text-xs text-gray-400">kcal</p>
            </div>
            <div className="bg-blush-50 rounded-xl p-3">
              <Star size={16} className="text-blush-400 mx-auto mb-1" />
              <p className="text-sm font-bold text-blush-500">+{recipe.xpReward} XP</p>
              <p className="text-xs text-gray-400">Al cocinarla</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-gray-600 mb-2">Nutrientes destacados</p>
            <div className="space-y-1.5">
              {Object.entries(recipe.nutrients).map(([key, val]) => (
                <div key={key} className="flex justify-between text-xs py-1.5 border-b border-gray-50">
                  <span className="text-gray-500 capitalize">{key}</span>
                  <span className="font-bold text-gray-700">{val}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {recipe.tags.map(tag => (
              <span key={tag} className="nutrient-tag">{tag}</span>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">Recomendada en:</span>
            {recipe.trimester.map(t => (
              <span key={t} className="text-xs font-semibold px-2 py-0.5 bg-sage-50 text-sage-600 rounded-full border border-sage-200">
                T{t}
              </span>
            ))}
          </div>

          <button className="btn-primary w-full justify-center">
            <Star size={16} /> Agregar al diario (+{recipe.xpReward} XP)
          </button>
        </div>
      </div>
    </div>
  )
}

export default function RecipeCard({ recipe }) {
  const [modalOpen, setModalOpen] = useState(false)
  const colors = CATEGORY_COLORS[recipe.category] ?? CATEGORY_COLORS.iron
  const difficultyClass = DIFFICULTY_COLORS[recipe.difficulty] ?? ''

  return (
    <>
      <article
        className={`card cursor-pointer hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 border ${colors.border} active:scale-[0.98]`}
        onClick={() => setModalOpen(true)}
      >
        <div className="flex items-start gap-3 mb-3">
          <div className={`w-12 h-12 ${colors.bg} rounded-xl flex items-center justify-center text-2xl shrink-0 border ${colors.border}`}>
            {recipe.emoji}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-bold text-gray-800 leading-snug">{recipe.name}</h3>
            <p className="text-xs text-gray-400 mt-0.5 line-clamp-2">{recipe.description}</p>
          </div>
          <ChevronRight size={16} className="text-gray-300 shrink-0 mt-1" />
        </div>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {recipe.tags.slice(0, 2).map(tag => (
            <span key={tag} className={`text-xs font-semibold px-2 py-0.5 rounded-full ${colors.bg} ${colors.text} border ${colors.border}`}>
              {tag}
            </span>
          ))}
          {recipe.tags.length > 2 && (
            <span className="text-xs text-gray-400 px-2 py-0.5">+{recipe.tags.length - 2} más</span>
          )}
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-gray-50">
          <div className="flex items-center gap-3 text-xs text-gray-500">
            <span className="flex items-center gap-1"><Clock size={12} /> {recipe.prepTime} min</span>
            <span className="flex items-center gap-1"><Flame size={12} className="text-honey-500" /> {recipe.calories} kcal</span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${difficultyClass}`}>{recipe.difficulty}</span>
            <span className="xp-badge text-xs">+{recipe.xpReward} XP</span>
          </div>
        </div>
      </article>

      {modalOpen && <RecipeModal recipe={recipe} onClose={() => setModalOpen(false)} />}
    </>
  )
}