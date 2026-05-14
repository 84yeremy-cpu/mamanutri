export const RECIPES = [
  {
    id: 'lentil-spinach-salad', name: 'Ensalada de lentejas y espinaca',
    emoji: '🥗', category: 'iron', trimester: [1, 2, 3],
    prepTime: 30, calories: 310,
    nutrients: { iron: 8.5, folate: 180, protein: 18 },
    tags: ['Alto en hierro', 'Vegetariana', 'Sin gluten'],
    xpReward: 15, difficulty: 'fácil',
    description: 'Rica combinación de lentejas rojas, espinaca baby, tomate cherry y vinagreta de limón. Ideal para cubrir la cuota de hierro del día.',
  },
  {
    id: 'carrot-ginger-cream', name: 'Crema de zanahoria con jengibre',
    emoji: '🥕', category: 'vitamins', trimester: [1, 2, 3],
    prepTime: 20, calories: 180,
    nutrients: { vitaminA: 1200, vitaminC: 15, fiber: 4.5 },
    tags: ['Vitamina A', 'Vegana', 'Antiinflamatoria'],
    xpReward: 10, difficulty: 'fácil',
    description: 'Sopa suave y reconfortante con zanahoria, jengibre fresco y leche de coco. Perfecta para las náuseas del primer trimestre.',
  },
  {
    id: 'blueberry-oat-smoothie', name: 'Smoothie de mora y avena',
    emoji: '🫐', category: 'folate', trimester: [1, 2, 3],
    prepTime: 5, calories: 220,
    nutrients: { folate: 95, calcium: 200, fiber: 5 },
    tags: ['Ácido fólico', 'Rápido', 'Sin lactosa'],
    xpReward: 10, difficulty: 'muy fácil',
    description: 'Batido nutritivo con moras, avena, plátano y leche vegetal. Listo en 5 minutos y cargado de ácido fólico.',
  },
  {
    id: 'salmon-quinoa-bowl', name: 'Bowl de salmón y quinua',
    emoji: '🐟', category: 'omega3', trimester: [2, 3],
    prepTime: 25, calories: 420,
    nutrients: { omega3: 2.5, protein: 35, calcium: 250 },
    tags: ['Omega-3', 'Alto en proteínas', 'Calcio'],
    xpReward: 20, difficulty: 'media',
    description: 'Bowl completo con salmón al horno, quinua cocida, palta y salsa de yogur. Ideal para el desarrollo cerebral del bebé.',
  },
  {
    id: 'calcium-broccoli-pasta', name: 'Pasta integral con brócoli y almendras',
    emoji: '🥦', category: 'calcium', trimester: [2, 3],
    prepTime: 20, calories: 380,
    nutrients: { calcium: 320, iron: 4.5, fiber: 8 },
    tags: ['Alto en calcio', 'Vegetariana', 'Fibra'],
    xpReward: 15, difficulty: 'fácil',
    description: 'Pasta de trigo integral salteada con brócoli, ajo y almendras tostadas. Fuente excelente de calcio para los huesos del bebé.',
  },
  {
    id: 'iron-beef-stew', name: 'Guiso de carne magra con vegetales',
    emoji: '🍲', category: 'iron', trimester: [2, 3],
    prepTime: 45, calories: 350,
    nutrients: { iron: 9, protein: 28, zinc: 5 },
    tags: ['Alto en hierro', 'Proteína', 'Reconfortante'],
    xpReward: 20, difficulty: 'media',
    description: 'Estofado de ternera magra con papas, zanahorias y arvejas. Rico en hierro hemo de alta absorción para prevenir la anemia gestacional.',
  },
]

export function getRecipesByCategory(category) {
  if (category === 'all') return RECIPES
  return RECIPES.filter(r => r.category === category)
}

export function getRecipesByTrimester(trimester) {
  return RECIPES.filter(r => r.trimester.includes(trimester))
}

export const RECIPE_CATEGORIES = [
  { id: 'all',     label: 'Todas',        emoji: '🌟' },
  { id: 'iron',    label: 'Hierro',       emoji: '🥩' },
  { id: 'folate',  label: 'Ácido fólico', emoji: '🌿' },
  { id: 'calcium', label: 'Calcio',       emoji: '🥛' },
  { id: 'omega3',  label: 'Omega-3',      emoji: '🐟' },
  { id: 'vitamins',label: 'Vitaminas',    emoji: '🥕' },
]
