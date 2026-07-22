import { createContext, useContext, useState, useEffect } from 'react'
import { supabase } from '@/supabase'

const UserContext = createContext(null)

export function UserProvider({ children, session }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Carga el perfil desde Supabase cuando hay sesión
  useEffect(() => {
    if (!session) {
      setUser(null)
      setLoading(false)
      return
    }
    loadProfile()
  }, [session])

  const loadProfile = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', session.user.id)
      .single()

    if (data) {
      setUser({
        id:                    data.id,
        name:                  data.name,
        initials:              data.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase(),
        email:                 session.user.email,
        weekOfPregnancy:       data.week_of_pregnancy,
        trimester:             data.trimester,
        xpPoints:              data.xp_points,
        level:                 data.level,
        levelName:             getLevelName(data.level),
        achievements:          data.achievements ?? [],
        dailyCalorieGoal:      data.daily_calorie_goal,
        dailyCaloriesConsumed: data.daily_calories_consumed,
        waterGlasses:          data.water_glasses,
      })
    }
    setLoading(false)
  }

  const getLevelName = (level) => {
    const names = {
      1: 'Semilla en flor', 2: 'Brote saludable', 3: 'Mamá consciente',
      4: 'Energía en flor', 5: 'Mamá Radiante', 6: 'Guerrera del tercer trimestre',
      7: 'Mamá Plena',
    }
    return names[level] ?? 'Mamá Radiante'
  }

  const updateProfile = async (updates) => {
    if (!session) return
    const { error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', session.user.id)
    if (!error) await loadProfile()
  }

  const addXP = async (points) => {
    if (!user) return
    await updateProfile({ xp_points: user.xpPoints + points })
  }

  const logWater = async () => {
    if (!user || user.waterGlasses >= 8) return
    await updateProfile({
      water_glasses: user.waterGlasses + 1,
      xp_points:     user.xpPoints + 5,
    })
  }

  const logCalories = async (kcal) => {
    if (!user) return
    await updateProfile({
      daily_calories_consumed: user.dailyCaloriesConsumed + kcal,
    })
  }

  const unlockAchievement = async (achievementId) => {
    if (!user || user.achievements.includes(achievementId)) return
    const newAchievements = [...user.achievements, achievementId]
    await updateProfile({
      achievements: newAchievements,
      xp_points:    user.xpPoints + 50,
    })
  }

  const signOut = async () => {
    await supabase.auth.signOut()
  }

  return (
    <UserContext.Provider value={{
      user, loading, addXP, logWater, logCalories,
      unlockAchievement, signOut, loadProfile,
    }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const ctx = useContext(UserContext)
  if (!ctx) throw new Error('useUser debe usarse dentro de <UserProvider>')
  return ctx
}