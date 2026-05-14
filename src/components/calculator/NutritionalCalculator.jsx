import { useRef, useEffect } from 'react'
import {
  Calculator, Loader2, RotateCcw, CheckCircle2,
  Flame, Wheat, Drumstick, Droplets,
  Info, ChevronDown, AlertCircle,
} from 'lucide-react'
import useNutrition from '@/hooks/useNutrition'
import { getTrimesterMessage, weekToTrimester } from '@/utils/nutritionCalc'

function FormField({ label, id, value, onChange, error, placeholder, min, max, unit, hint }) {
  return (
    <div>
      <label htmlFor={id} className="form-label">
        {label}
        {unit && <span className="ml-1 text-sage-400 font-normal">({unit})</span>}
      </label>
      <div className="relative">
        <input
          id={id} type="number" value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder} min={min} max={max}
          inputMode="decimal"
          className={`form-input pr-10 ${error ? 'border-blush-400 focus:ring-blush-300' : ''}`}
          aria-invalid={!!error}
        />
        {error && <AlertCircle size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-blush-400" />}
        {!error && value && <CheckCircle2 size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-sage-400" />}
      </div>
      {error && <p className="mt-1 text-xs text-blush-500 flex items-center gap-1" role="alert"><AlertCircle size={12} />{error}</p>}
      {hint && !error && <p className="mt-1 text-xs text-sage-400">{hint}</p>}
    </div>
  )
}

function MacroCard({ icon: Icon, label, value, unit, color, percent, bgColor }) {
  return (
    <div className={`${bgColor} rounded-xl p-3 border border-white/80`}>
      <div className="flex items-center gap-2 mb-1.5">
        <Icon size={16} className={color} />
        <span className="text-xs font-semibold text-gray-600">{label}</span>
      </div>
      <p className={`text-2xl font-extrabold ${color}`}>
        {value}<span className="text-sm font-semibold ml-1">{unit}</span>
      </p>
      <p className="text-xs text-gray-400 mt-0.5">{percent}% de las calorías</p>
    </div>
  )
}

function NutrientRow({ label, value, unit, color }) {
  return (
    <div className="py-2.5 border-b border-sage-50 last:border-0">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-semibold text-gray-700">{label}</span>
        <span className="text-xs font-bold text-gray-800">
          {value}<span className="text-gray-400 font-normal"> {unit}</span>
        </span>
      </div>
      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full`} style={{ width: '100%' }} />
      </div>
    </div>
  )
}

export default function NutritionalCalculator() {
  const {
    form, errors, result, loading,
    handleChange, handleSubmit, handleReset,
    activityOptions,
  } = useNutrition()

  const resultRef = useRef(null)
  useEffect(() => {
    if (result && resultRef.current) {
      setTimeout(() => resultRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100)
    }
  }, [result])

  const liveTrimester = form.week ? weekToTrimester(parseInt(form.week, 10)) : null
  const trimesterLabels = { 1: '1.er trimestre', 2: '2.do trimestre', 3: '3.er trimestre' }

  return (
    <div className="page-container py-6 section-enter">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-sage-500 rounded-xl flex items-center justify-center shadow-soft">
          <Calculator size={20} className="text-white" />
        </div>
        <div>
          <h1 className="text-xl font-extrabold text-sage-700">Calculadora Nutricional</h1>
          <p className="text-xs text-sage-400">Basada en la ecuación de Mifflin-St Jeor + OMS</p>
        </div>
      </div>

      <div className="flex gap-2 bg-sky-50 border border-sky-200 rounded-xl p-3 mb-6">
        <Info size={16} className="text-sky-500 shrink-0 mt-0.5" />
        <p className="text-xs text-sky-700 leading-relaxed">
          Esta calculadora estima tus necesidades calóricas según tu trimestre.
          Los resultados son <strong>orientativos</strong>. Consulta siempre con tu nutricionista.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="card mb-6">
        <h2 className="text-base font-bold text-sage-700 mb-4">📋 Tus datos</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <FormField id="weight" label="Peso pre-gestacional" unit="kg"
            value={form.weight} onChange={v => handleChange('weight', v)}
            error={errors.weight} placeholder="ej. 62" min={30} max={200}
            hint="Tu peso antes del embarazo" />
          <FormField id="height" label="Altura" unit="cm"
            value={form.height} onChange={v => handleChange('height', v)}
            error={errors.height} placeholder="ej. 163" min={100} max={220} />
          <FormField id="age" label="Edad" unit="años"
            value={form.age} onChange={v => handleChange('age', v)}
            error={errors.age} placeholder="ej. 28" min={14} max={55} />
          <FormField id="week" label="Semana de embarazo"
            value={form.week} onChange={v => handleChange('week', v)}
            error={errors.week} placeholder="ej. 22" min={1} max={40}
            hint={liveTrimester ? `→ ${trimesterLabels[liveTrimester]}` : 'Semana 1 a 40'} />
        </div>

        <div className="mb-5">
          <label htmlFor="activityLevel" className="form-label">Nivel de actividad física</label>
          <div className="relative">
            <select id="activityLevel" value={form.activityLevel}
              onChange={e => handleChange('activityLevel', e.target.value)}
              className="form-input appearance-none pr-10 cursor-pointer">
              {Object.entries(activityOptions).map(([key, { label }]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
            <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-sage-400 pointer-events-none" />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center">
            {loading ? <><Loader2 size={16} className="animate-spin" /> Calculando...</> : <><Calculator size={16} /> Calcular mi plan</>}
          </button>
          {result && (
            <button type="button" onClick={handleReset} className="btn-secondary flex-1 justify-center">
              <RotateCcw size={16} /> Nueva consulta
            </button>
          )}
        </div>
      </form>

      {result && (
        <div ref={resultRef} className="space-y-4 section-enter">
          <div className="bg-sage-50 border border-sage-200 rounded-xl p-4">
            <p className="text-sm text-sage-700 leading-relaxed">
              <span className="font-bold text-sage-600">{trimesterLabels[result.trimester]} · </span>
              {getTrimesterMessage(result.trimester)}
            </p>
          </div>

          <div className="card bg-gradient-to-br from-sage-500 to-sage-600 border-0 text-white">
            <p className="text-sm font-semibold opacity-80 mb-1">🔥 Calorías diarias recomendadas</p>
            <p className="text-5xl font-extrabold tracking-tight mb-1">
              {result.totalCalories.toLocaleString()}
              <span className="text-2xl font-semibold opacity-70 ml-2">kcal/día</span>
            </p>
            <div className="flex flex-wrap gap-3 mt-3 text-xs opacity-80">
              <span>GEB: {result.bmr} kcal</span>
              <span>·</span>
              <span>TDEE: {result.tdee} kcal</span>
              <span>·</span>
              <span>Extra gestación: +{result.extraCalories} kcal</span>
            </div>
          </div>

          <div className="card">
            <h3 className="text-sm font-bold text-sage-700 mb-3 flex items-center gap-2">
              <Flame size={16} className="text-honey-500" /> Distribución de macronutrientes
            </h3>
            <div className="grid grid-cols-3 gap-3">
              <MacroCard icon={Wheat}     label="Carbohidratos" value={result.macros.carbohydrates} unit="g" percent={50} color="text-honey-600" bgColor="bg-honey-50" />
              <MacroCard icon={Drumstick} label="Proteínas"     value={result.macros.proteins}      unit="g" percent={20} color="text-sky-600"   bgColor="bg-sky-50"   />
              <MacroCard icon={Droplets}  label="Grasas"        value={result.macros.fats}          unit="g" percent={30} color="text-blush-500" bgColor="bg-blush-50" />
            </div>
          </div>

          <div className="card">
            <h3 className="text-sm font-bold text-sage-700 mb-2">💊 Micronutrientes clave</h3>
            <NutrientRow label="Hierro"       value={result.micronutrients.iron}      unit="mg"  color="bg-blush-400" />
            <NutrientRow label="Ácido fólico" value={result.micronutrients.folate}    unit="mcg" color="bg-sage-400"  />
            <NutrientRow label="Calcio"       value={result.micronutrients.calcium}   unit="mg"  color="bg-sky-400"   />
            <NutrientRow label="Vitamina D"   value={result.micronutrients.vitaminD}  unit="UI"  color="bg-honey-400" />
            <NutrientRow label="Proteína"     value={result.micronutrients.protein}   unit="g"   color="bg-purple-400"/>
          </div>

          <div className="card bg-cream-50 border-cream-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 mb-0.5">IMC pre-gestacional (informativo)</p>
                <p className="text-3xl font-extrabold text-gray-700">{result.bmi}</p>
              </div>
              <div className="text-3xl">📊</div>
            </div>
            <p className="text-xs text-gray-400 mt-2">El IMC durante el embarazo no es un indicador de salud. Solo de referencia.</p>
          </div>

          <p className="text-xs text-center text-gray-400 pb-4">
            ⚕️ Estos valores son estimados. Para un plan personalizado, consulta con tu nutricionista.
          </p>
        </div>
      )}
    </div>
  )
}