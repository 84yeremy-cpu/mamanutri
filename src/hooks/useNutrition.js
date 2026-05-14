import { useState, useCallback } from 'react'
import {
  calculateNutritionPlan,
  weekToTrimester,
  ACTIVITY_FACTORS,
} from '@/utils/nutritionCalc'

const INITIAL_FORM = {
  weight:        '',
  height:        '',
  age:           '',
  week:          '',
  activityLevel: 'light',
}

const VALIDATORS = {
  weight: v => v >= 30  && v <= 200,
  height: v => v >= 100 && v <= 220,
  age:    v => v >= 14  && v <= 55,
  week:   v => v >= 1   && v <= 40,
}

const ERROR_MESSAGES = {
  weight: 'El peso debe estar entre 30 y 200 kg.',
  height: 'La altura debe estar entre 100 y 220 cm.',
  age:    'La edad debe estar entre 14 y 55 años.',
  week:   'La semana debe estar entre 1 y 40.',
}

export default function useNutrition() {
  const [form,    setForm]    = useState(INITIAL_FORM)
  const [errors,  setErrors]  = useState({})
  const [result,  setResult]  = useState(null)
  const [loading, setLoading] = useState(false)

  const handleChange = useCallback((field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }))
  }, [errors])

  const validate = useCallback(() => {
    const newErrors = {}
    const numericFields = ['weight', 'height', 'age', 'week']
    numericFields.forEach(field => {
      const val = parseFloat(form[field])
      if (!form[field] || isNaN(val)) {
        newErrors[field] = 'Este campo es obligatorio.'
      } else if (!VALIDATORS[field](val)) {
        newErrors[field] = ERROR_MESSAGES[field]
      }
    })
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }, [form])

  const handleSubmit = useCallback((e) => {
    e?.preventDefault()
    if (!validate()) return
    setLoading(true)
    setTimeout(() => {
      const trimester = weekToTrimester(parseInt(form.week, 10))
      const plan = calculateNutritionPlan({
        weightKg:      parseFloat(form.weight),
        heightCm:      parseFloat(form.height),
        age:           parseInt(form.age, 10),
        trimester,
        activityLevel: form.activityLevel,
      })
      setResult(plan)
      setLoading(false)
    }, 600)
  }, [form, validate])

  const handleReset = useCallback(() => {
    setForm(INITIAL_FORM)
    setErrors({})
    setResult(null)
  }, [])

  return {
    form, errors, result, loading,
    handleChange, handleSubmit, handleReset,
    activityOptions: ACTIVITY_FACTORS,
  }
}