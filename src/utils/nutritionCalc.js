export function calculateBMR(weightKg, heightCm, age) {
  return (10 * weightKg) + (6.25 * heightCm) - (5 * age) - 161
}

export const ACTIVITY_FACTORS = {
  sedentary: { label: "Sedentaria (poco o ningún ejercicio)",    factor: 1.2   },
  light:     { label: "Leve (ejercicio 1-3 días/semana)",        factor: 1.375 },
  moderate:  { label: "Moderada (ejercicio 3-5 días/semana)",    factor: 1.55  },
  active:    { label: "Activa (ejercicio 6-7 días/semana)",      factor: 1.725 },
}

export const TRIMESTER_EXTRA_CALORIES = {
  1: 85,
  2: 285,
  3: 475,
}

export const MICRONUTRIENT_NEEDS = {
  1: { iron: 27, folate: 600, calcium: 1000, vitaminD: 600, protein: 71 },
  2: { iron: 27, folate: 600, calcium: 1000, vitaminD: 600, protein: 71 },
  3: { iron: 27, folate: 600, calcium: 1000, vitaminD: 600, protein: 71 },
}

export const MACRO_DISTRIBUTION = {
  carbohydrates: 0.50,
  proteins:      0.20,
  fats:          0.30,
}

export function calculateNutritionPlan({ weightKg, heightCm, age, trimester, activityLevel }) {
  const bmr            = calculateBMR(weightKg, heightCm, age)
  const activityFactor = ACTIVITY_FACTORS[activityLevel]?.factor ?? 1.375
  const tdee           = bmr * activityFactor
  const extraCalories  = TRIMESTER_EXTRA_CALORIES[trimester] ?? 285
  const totalCalories  = Math.round(tdee + extraCalories)

  const macros = {
    carbohydrates: Math.round((totalCalories * MACRO_DISTRIBUTION.carbohydrates) / 4),
    proteins:      Math.round((totalCalories * MACRO_DISTRIBUTION.proteins) / 4),
    fats:          Math.round((totalCalories * MACRO_DISTRIBUTION.fats) / 9),
  }

  const micronutrients = MICRONUTRIENT_NEEDS[trimester]
  const bmi = (weightKg / ((heightCm / 100) ** 2)).toFixed(1)

  return {
    totalCalories,
    bmr:   Math.round(bmr),
    tdee:  Math.round(tdee),
    extraCalories,
    macros,
    micronutrients,
    bmi,
    trimester,
    activityLevel,
  }
}

export function weekToTrimester(week) {
  if (week <= 13) return 1
  if (week <= 26) return 2
  return 3
}

export function getTrimesterMessage(trimester) {
  const messages = {
    1: "¡Estás en el primer trimestre! Enfócate en el ácido fólico y el hierro. Tu bebé está formando sus órganos.",
    2: "¡Segundo trimestre! La energía vuelve. Es el mejor momento para establecer hábitos alimenticios sólidos.",
    3: "¡Recta final! Aumenta el calcio y la vitamina D. Tu bebé está creciendo rápidamente.",
  }
  return messages[trimester] ?? messages[2]
}
