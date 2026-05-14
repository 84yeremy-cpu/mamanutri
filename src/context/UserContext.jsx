import { createContext, useContext, useState } from 'react'

const INITIAL_USER = {
  name:                  'Sara López',
  initials:              'SL',
  weekOfPregnancy:       22,
  trimester:             2,
  xpPoints:              1240,
  level:                 5,
  levelName:             'Mamá Radiante',
  achievements: [
    'hydration_week', 'iron_streak', 'veggie_week',
    'star_cook', 'first_trimester', 'community_active',
  ],
  dailyCalorieGoal:      2200,
  dailyCaloriesConsumed: 1840,
  waterGlasses:          6,
}

const UserContext = createContext(null)

export function UserProvider({ children }) {
  const [user, setUser] = useState(INITIAL_USER)

  const addXP = (points) => {
    setUser(prev => ({ ...prev, xpPoints: prev.xpPoints + points }))
  }

  const logWater = () => {
    setUser(prev => ({
      ...prev,
      waterGlasses: Math.min(prev.waterGlasses + 1, 8),
      xpPoints: prev.xpPoints + 5,
    }))
  }

  const unlockAchievement = (achievementId) => {
    setUser(prev => {
      if (prev.achievements.includes(achievementId)) return prev
      return {
        ...prev,
        achievements: [...prev.achievements, achievementId],
        xpPoints: prev.xpPoints + 50,
      }
    })
  }

  const logCalories = (kcal) => {
    setUser(prev => ({
      ...prev,
      dailyCaloriesConsumed: prev.dailyCaloriesConsumed + kcal,
    }))
  }

  return (
    <UserContext.Provider value={{ user, addXP, logWater, unlockAchievement, logCalories }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const ctx = useContext(UserContext)
  if (!ctx) throw new Error('useUser debe usarse dentro de <UserProvider>')
  return ctx
}
