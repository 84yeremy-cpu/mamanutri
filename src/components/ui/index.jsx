export function Button({ children, variant = "primary", fullWidth = false, disabled = false, onClick, type = "button", className = "" }) {
  const VARIANTS = {
    primary:   "btn-primary",
    secondary: "btn-secondary",
    ghost:     "inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-sage-600 hover:bg-sage-50 transition-colors duration-200",
  }
  const base = VARIANTS[variant] ?? VARIANTS.primary
  return (
    <button type={type} disabled={disabled} onClick={onClick}
      className={`${base} ${fullWidth ? 'w-full' : ''} ${className}`}>
      {children}
    </button>
  )
}

export function Card({ children, className = "", onClick }) {
  return (
    <div className={`card ${className} ${onClick ? 'cursor-pointer hover:shadow-md transition-shadow duration-200' : ''}`} onClick={onClick}>
      {children}
    </div>
  )
}

export function Badge({ children, variant = "sage", className = "" }) {
  const VARIANTS = {
    sage:  "bg-sage-50 text-sage-600 border-sage-200",
    honey: "bg-honey-100 text-honey-600 border-honey-200",
    sky:   "bg-sky-50 text-sky-600 border-sky-200",
    blush: "bg-blush-50 text-blush-500 border-blush-200",
    gray:  "bg-gray-100 text-gray-500 border-gray-200",
  }
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold border ${VARIANTS[variant] ?? VARIANTS.sage} ${className}`}>
      {children}
    </span>
  )
}

export function ProgressBar({ value, max = 100, label, sublabel, color = "sage", height = "h-2.5", showPercentage = false, animate = true, className = "" }) {
  const BAR_COLORS = {
    sage:  "bg-sage-500",
    honey: "bg-honey-400",
    sky:   "bg-sky-400",
    blush: "bg-blush-400",
  }
  const percent   = Math.min(Math.round((value / max) * 100), 100)
  const fillColor = BAR_COLORS[color] ?? BAR_COLORS.sage
  const animCls   = animate ? "transition-all duration-1000 ease-out" : ""
  return (
    <div className={`w-full ${className}`}>
      {(label || showPercentage) && (
        <div className="flex items-center justify-between mb-1.5">
          {label && <span className="text-xs font-semibold text-sage-700">{label}</span>}
          {showPercentage && <span className="text-xs text-sage-400">{percent}%</span>}
        </div>
      )}
      <div className={`w-full bg-sage-100 rounded-full overflow-hidden ${height}`}>
        <div
          className={`${height} ${fillColor} ${animCls} rounded-full`}
          style={{ width: `${percent}%` }}
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={max}
        />
      </div>
      {sublabel && <p className="text-xs text-sage-400 mt-1">{sublabel}</p>}
    </div>
  )
}