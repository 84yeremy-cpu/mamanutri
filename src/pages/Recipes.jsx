import { useState, useMemo } from 'react'
import { Search, BookOpen, SlidersHorizontal } from 'lucide-react'
import RecipeCard from '@/components/recipes/RecipeCard'
import { useUser } from '@/context/UserContext'
import { RECIPES, RECIPE_CATEGORIES } from '@/data/recipes'

export default function Recipes() {
  const { user } = useUser()
  const [search,          setSearch]          = useState('')
  const [activeCategory,  setActiveCategory]  = useState('all')
  const [trimesterFilter, setTrimesterFilter] = useState('all')

  const filtered = useMemo(() => {
    return RECIPES.filter(r => {
      const matchesSearch    = r.name.toLowerCase().includes(search.toLowerCase()) || r.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
      const matchesCategory  = activeCategory === 'all' || r.category === activeCategory
      const matchesTrimester = trimesterFilter === 'all' || r.trimester.includes(Number(trimesterFilter))
      return matchesSearch && matchesCategory && matchesTrimester
    })
  }, [search, activeCategory, trimesterFilter])

  return (
    <div className="page-container py-6 section-enter">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 bg-sage-500 rounded-xl flex items-center justify-center shadow-soft">
          <BookOpen size={20} className="text-white" />
        </div>
        <div>
          <h1 className="text-xl font-extrabold text-sage-700">Recetas saludables</h1>
          <p className="text-xs text-sage-400">{RECIPES.length} recetas validadas por nutricionistas</p>
        </div>
      </div>

      <div className="relative mb-4">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sage-400" />
        <input type="search" value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Buscar receta o nutriente..." className="form-input pl-10" />
      </div>

      <div className="flex items-center gap-2 mb-3">
        <SlidersHorizontal size={13} className="text-sage-400 shrink-0" />
        <span className="text-xs font-semibold text-sage-500 shrink-0">Trimestre:</span>
        <div className="flex gap-2 overflow-x-auto">
          {[{ id: 'all', label: 'Todos' }, { id: 1, label: '1.er T' }, { id: 2, label: '2.do T' }, { id: 3, label: '3.er T' }].map(t => (
            <button key={t.id} onClick={() => setTrimesterFilter(t.id)}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap border transition-all
                ${trimesterFilter === t.id ? 'bg-sky-500 text-white border-sky-500' : 'bg-white text-gray-500 border-gray-200 hover:border-sky-300'}`}>
              {t.label}{t.id === user.trimester && <span className="ml-1 text-xs opacity-70">(tuyo)</span>}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1 mb-5">
        {RECIPE_CATEGORIES.map(cat => (
          <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 border transition-all
              ${activeCategory === cat.id ? 'bg-sage-500 text-white border-sage-500 shadow-soft' : 'bg-white text-gray-600 border-gray-200 hover:border-sage-300'}`}>
            <span>{cat.emoji}</span> {cat.label}
          </button>
        ))}
      </div>

      <p className="text-xs text-sage-400 mb-4">{filtered.length} receta{filtered.length !== 1 ? 's' : ''} encontrada{filtered.length !== 1 ? 's' : ''}</p>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <BookOpen size={40} className="mx-auto mb-4 opacity-20" />
          <p className="font-semibold text-sm">No encontramos recetas</p>
          <button onClick={() => { setSearch(''); setActiveCategory('all'); setTrimesterFilter('all') }} className="btn-secondary mt-4 text-xs">
            Limpiar filtros
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filtered.map(recipe => <RecipeCard key={recipe.id} recipe={recipe} />)}
        </div>
      )}
    </div>
  )
}