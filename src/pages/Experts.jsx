import { useState } from 'react'
import { Stethoscope, MessageCircle, BookOpen, Star, Clock } from 'lucide-react'

const EXPERTS = [
  { id: 'e1', name: 'Dra. María Castro',  initials: 'MC', specialty: 'Nutrición perinatal',    years: 12, rating: 4.9, reviews: 148, available: true,  color: 'bg-sky-100 text-sky-700',       bio: 'Especialista en nutrición durante el embarazo y lactancia.' },
  { id: 'e2', name: 'Lic. Laura Ramos',   initials: 'LR', specialty: 'Dietética clínica',       years: 8,  rating: 4.8, reviews: 93,  available: true,  color: 'bg-purple-100 text-purple-700', bio: 'Licenciada en Nutrición y Dietética. Especialización en trastornos alimenticios durante el embarazo.' },
  { id: 'e3', name: 'Dr. Andrés Paredes', initials: 'AP', specialty: 'Obstetricia y nutrición', years: 15, rating: 5.0, reviews: 201, available: false, color: 'bg-sage-100 text-sage-700',     bio: 'Médico obstetra con subespecialidad en nutrición gestacional.' },
]

const ARTICLES = [
  { id: 'a1', emoji: '🥗', title: 'Hierro en el embarazo: guía completa',                  author: 'Dra. María Castro',  readTime: 5, category: 'Nutrientes',      excerpt: 'El hierro es el mineral más demandado durante la gestación.' },
  { id: 'a2', emoji: '💊', title: 'Ácido fólico: por qué es vital en el primer trimestre', author: 'Lic. Laura Ramos',   readTime: 4, category: 'Primer trimestre', excerpt: 'El ácido fólico previene defectos del tubo neural.' },
  { id: 'a3', emoji: '🥛', title: 'Calcio y vitamina D: el dúo del tercer trimestre',      author: 'Dr. Andrés Paredes', readTime: 6, category: 'Tercer trimestre', excerpt: 'En las últimas semanas, los huesos de tu bebé necesitan calcio.' },
]

export default function Experts() {
  const [activeTab, setActiveTab] = useState('experts')

  return (
    <div className="page-container py-6 section-enter">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 bg-sage-500 rounded-xl flex items-center justify-center shadow-soft">
          <Stethoscope size={20} className="text-white" />
        </div>
        <div>
          <h1 className="text-xl font-extrabold text-sage-700">Panel de Expertos</h1>
          <p className="text-xs text-sage-400">Nutricionistas certificadas + artículos validados</p>
        </div>
      </div>

      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-5">
        {[{ id: 'experts', label: '👩‍⚕️ Expertas' }, { id: 'articles', label: '📖 Artículos' }].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all duration-200
              ${activeTab === tab.id ? 'bg-white text-sage-700 shadow-soft' : 'text-gray-500 hover:text-gray-700'}`}>
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'experts' && (
        <div className="space-y-4">
          {EXPERTS.map(expert => (
            <div key={expert.id} className="card">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-2xl ${expert.color} flex items-center justify-center text-base font-extrabold shrink-0`}>
                  {expert.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-extrabold text-gray-800">{expert.name}</p>
                      <p className="text-xs text-gray-500">{expert.specialty} · {expert.years} años exp.</p>
                    </div>
                    <div className={`text-xs font-bold px-2 py-1 rounded-full shrink-0 ${expert.available ? 'bg-sage-50 text-sage-600 border border-sage-200' : 'bg-gray-100 text-gray-400 border border-gray-200'}`}>
                      {expert.available ? '🟢 Disponible' : '⏸ Ocupada'}
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">{expert.bio}</p>
                  <div className="flex items-center gap-1 mt-2">
                    <Star size={12} className="text-honey-500 fill-honey-400" />
                    <span className="text-xs font-bold text-gray-700">{expert.rating}</span>
                    <span className="text-xs text-gray-400">({expert.reviews} reseñas)</span>
                  </div>
                </div>
              </div>
              <button disabled={!expert.available}
                className={`mt-4 w-full flex items-center justify-center gap-2 text-sm font-semibold py-2.5 rounded-xl border transition-all
                  ${expert.available ? 'bg-sage-500 text-white hover:bg-sage-600 border-sage-500' : 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'}`}>
                <MessageCircle size={16} />
                {expert.available ? 'Iniciar consulta' : 'No disponible ahora'}
              </button>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'articles' && (
        <div className="space-y-4">
          {ARTICLES.map(article => (
            <div key={article.id} className="card hover:shadow-md transition-all cursor-pointer hover:-translate-y-0.5">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-sage-50 rounded-xl flex items-center justify-center text-2xl shrink-0">{article.emoji}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-sky-600 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded-full">{article.category}</span>
                    <span className="flex items-center gap-1 text-xs text-gray-400"><Clock size={10} /> {article.readTime} min</span>
                  </div>
                  <h3 className="text-sm font-extrabold text-gray-800 mb-1 leading-snug">{article.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{article.excerpt}</p>
                  <div className="flex items-center gap-1 mt-2">
                    <BookOpen size={11} className="text-sage-400" />
                    <span className="text-xs text-sage-500 font-semibold">{article.author}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}