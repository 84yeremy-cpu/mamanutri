import { useMemo } from 'react'
import { useUser } from '@/context/UserContext'
import { ACHIEVEMENTS } from '@/data/achievements'

export const LEVELS = [
  { level: 1, name: 'Semilla en flor',              emoji: '🌱', minXP: 0    },
  { level: 2, name: 'Brote saludable',              emoji: '🌿', minXP: 200  },
  { level: 3, name: 'Mamá consciente',              emoji: '🍃', minXP: 500  },
  { level: 4, name: 'Energía en flor',              emoji: '🌸', minXP: 800  },
  { level: 5, name: 'Mamá Radiante',                emoji: '🌺', minXP: 1100 },
  { level: 6, name: 'Guerrera del tercer trimestre',emoji: '🌻', minXP: 1600 },
  { level: 7, name: 'Mamá Plena',                   emoji: '👑', minXP: 2200 },
]

export function calculateLevel(xp) {
  let currentIndex = 0
  for (let i = 0; i < LEVELS.length; i++) {
    if (xp >= LEVELS[i].minXP) currentIndex = i
    else break
  }
  const current = LEVELS[currentIndex]
  const next    = LEVELS[currentIndex + 1] ?? null

  let progressPercent  = 100
  let xpForNext        = 0
  let xpInCurrentLevel = xp - current.minXP

  if (next) {
    const rangeSize      = next.minXP - current.minXP
    xpInCurrentLevel     = xp - current.minXP
    progressPercent      = Math.min(Math.round((xpInCurrentLevel / rangeSize) * 100), 99)
    xpForNext            = next.minXP - xp
  }

  return { current, next, progressPercent, xpForNext, xpInCurrentLevel }
}

export default function useAchievements() {
  const { user } = useUser()

  const levelInfo = useMemo(
  () => calculateLevel(user?.xpPoints ?? 0),
  [user?.xpPoints]
)

  const achievements = useMemo(() => {
  return ACHIEVEMENTS.map(ach => ({
    ...ach,
    unlocked: (user?.achievements ?? []).includes(ach.id),
  }))
}, [user?.achievements])

  const unlockedAchievements = achievements.filter(a => a.unlocked)
  const lockedAchievements   = achievements.filter(a => !a.unlocked)

  const stats = useMemo(() => ({
  totalAchievements:  ACHIEVEMENTS.length,
  unlockedCount:      unlockedAchievements.length,
  completionPercent:  Math.round((unlockedAchievements.length / ACHIEVEMENTS.length) * 100),
  pregnancyProgress:  Math.round(((user?.weekOfPregnancy ?? 0) / 40) * 100),
  calorieProgress:    Math.min(Math.round(((user?.dailyCaloriesConsumed ?? 0) / (user?.dailyCalorieGoal ?? 2200)) * 100), 100),
  waterProgress:      Math.round(((user?.waterGlasses ?? 0) / 8) * 100),
}), [user, unlockedAchievements.length])

  return { levelInfo, achievements, unlockedAchievements, lockedAchievements, stats }
}
