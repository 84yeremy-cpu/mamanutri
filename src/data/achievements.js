export const ACHIEVEMENTS = [
  {
    id: 'hydration_day', emoji: '💧', name: 'Hidratada',
    description: 'Bebe 8 vasos de agua en un día',
    xpReward: 30, category: 'hydration', trimester: null,
  },
  {
    id: 'hydration_week', emoji: '🌊', name: 'Hidratación perfecta',
    description: '8 vasos de agua por 7 días seguidos',
    xpReward: 80, category: 'hydration', trimester: null,
  },
  {
    id: 'iron_streak', emoji: '🥩', name: 'Amiga del hierro',
    description: 'Registra alimentos ricos en hierro 5 días seguidos',
    xpReward: 60, category: 'nutrition', trimester: null,
  },
  {
    id: 'veggie_week', emoji: '🥦', name: 'Semana verde',
    description: 'Consume vegetales verdes 7 días en una semana',
    xpReward: 70, category: 'nutrition', trimester: null,
  },
  {
    id: 'folate_champion', emoji: '🌿', name: 'Campeona del folato',
    description: 'Alcanza tu meta de ácido fólico 10 días seguidos',
    xpReward: 90, category: 'nutrition', trimester: 1,
  },
  {
    id: 'star_cook', emoji: '👩‍🍳', name: 'Cocinera estrella',
    description: 'Prepara 10 recetas de la plataforma',
    xpReward: 100, category: 'cooking', trimester: null,
  },
  {
    id: 'recipe_explorer', emoji: '🍲', name: 'Exploradora culinaria',
    description: 'Prueba recetas de las 3 categorías de nutrientes',
    xpReward: 50, category: 'cooking', trimester: null,
  },
  {
    id: 'first_trimester', emoji: '🌟', name: 'Primer trimestre',
    description: 'Completa las 13 semanas del primer trimestre',
    xpReward: 200, category: 'milestone', trimester: 1,
  },
  {
    id: 'second_trimester', emoji: '✨', name: 'Segundo trimestre',
    description: 'Llega a la semana 14',
    xpReward: 250, category: 'milestone', trimester: 2,
  },
  {
    id: 'third_trimester', emoji: '🏆', name: 'Tercer trimestre',
    description: 'Completa las semanas 28–40 con registro activo',
    xpReward: 300, category: 'milestone', trimester: 3,
  },
  {
    id: 'community_active', emoji: '🤝', name: 'Comunidad activa',
    description: 'Participa en 5 foros distintos de la comunidad',
    xpReward: 50, category: 'community', trimester: null,
  },
  {
    id: 'helper', emoji: '💌', name: 'Apoyo mutuo',
    description: 'Recibe 10 me ayudó en tus comentarios del foro',
    xpReward: 80, category: 'community', trimester: null,
  },
]

export function getAchievementById(id) {
  return ACHIEVEMENTS.find(a => a.id === id)
}
