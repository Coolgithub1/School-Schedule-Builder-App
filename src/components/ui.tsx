import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"
import { Check, Moon, Sun, X } from "lucide-react"
import { t } from "../lib/i18n"
import { setTheme, useTheme } from "../lib/theme"
import { useStore } from "../lib/store"

/** The YuStudy mark: calendar + clock (tangerine), milestones (marigold), recommendations (periwinkle). */
export function LogoMark({ size = 30 }: { size?: number }) {
  return (
    <svg className="logo-mark" width={size} height={size} viewBox="-2 -2 104 104" aria-hidden="true">
      <g fill="#F2542D">
        <rect x="21" y="0" width="14.4" height="18" rx="7.2" />
        <rect x="44.6" y="0" width="14.4" height="18" rx="7.2" />
        <rect x="68.2" y="0" width="14.4" height="18" rx="7.2" />
        <path d="M0 33C0 20 9 11.7 22 11.7H84C93 11.7 100 19 100 28V52A29.5 29.5 0 0 1 44.5 56C37 46 30 43 22 43C12 43 5 46 0 50Z" />
      </g>
      <circle cx="71.1" cy="42.2" r="22.2" fill="#FFFFFF" />
      <path d="M71.1 30V43.6H83" fill="none" stroke="#2B2A2A" strokeWidth="6.6" strokeLinecap="round" strokeLinejoin="round" />
      <path fill="#F5B731" d="M0 56C5 51 12 48.5 22 48.5C32 48.5 40 54 44 61C47.5 66 46.5 71 42.5 74C36 79 31 88 31 97Q31 100 28 100H7C3 100 0 97 0 93Z" />
      <path fill="#6C5CE7" d="M36.5 100C36.5 88 43 79 54 77.5C62 76.5 70 77.5 78 77C88 76.5 95 70 99.5 63.5V88C100 95 95 100 88 100Z" />
    </svg>
  )
}

export function Logo({ onClick }: { onClick?: () => void }) {
  const inner = (
    <>
      <LogoMark />
      <span className="brand-word" aria-hidden="true">
        <b>YU</b>Study
      </span>
    </>
  )
  return onClick ? (
    <button className="brand" type="button" onClick={onClick} aria-label="YuStudy home">
      {inner}
    </button>
  ) : (
    <span className="brand" role="img" aria-label="YuStudy">
      {inner}
    </span>
  )
}

/** Bauhaus donut: tangerine progress on a neutral ring, number set in the display face. */
export function ProgressRing({ value, large = false }: { value: number; large?: boolean }) {
  const pct = Math.max(0, Math.min(100, Math.round(value)))
  return (
    <div
      className={`progress-ring ${large ? "large" : ""}`}
      style={{ "--pct": `${pct}%` } as CSSProperties}
      role="img"
      aria-label={`${pct}% complete`}
    >
      <b>
        {pct}
        <span>%</span>
      </b>
    </div>
  )
}

/** Dark-mode toggle (M3 standard icon button). Shows the mode you would switch to. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useTheme()
  const dark = theme === "dark"
  return (
    <button
      type="button"
      className={`icon-button theme-toggle ${className}`}
      onClick={() => setTheme(dark ? "light" : "dark")}
      aria-label={dark ? t("Switch to light mode") : t("Switch to dark mode")}
      title={dark ? t("Switch to light mode") : t("Switch to dark mode")}
      aria-pressed={dark}
    >
      {dark ? <Sun size={19} /> : <Moon size={19} />}
    </button>
  )
}

/** Adds the Material 3 ripple + focus ring to a custom control (host needs position: relative). */
export function Ripple() {
  return (
    <>
      <md-ripple aria-hidden="true" />
      <md-focus-ring aria-hidden="true" />
    </>
  )
}

/** Listens to a DOM event on a Material Web element (React only knows native element events). */
function useElementEvent<T extends HTMLElement>(event: string, handler: (el: T) => void) {
  const ref = useRef<T>(null)
  const latest = useRef(handler)
  latest.current = handler
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const listener = () => latest.current(el)
    el.addEventListener(event, listener)
    return () => el.removeEventListener(event, listener)
  }, [event])
  return ref
}

/** Material 3 switch (md-switch). */
export function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (next: boolean) => void
  label: string
}) {
  const ref = useElementEvent<HTMLElement & { selected: boolean }>("change", (el) => onChange(el.selected))
  return <md-switch ref={ref} selected={checked} icons aria-label={label} />
}

/** Material 3 slider (md-slider) with value label. */
export function Slider({
  value,
  min,
  max,
  step = 1,
  label,
  onChange,
}: {
  value: number
  min: number
  max: number
  step?: number
  label: string
  onChange: (next: number) => void
}) {
  const ref = useElementEvent<HTMLElement & { value: number }>("input", (el) => onChange(Number(el.value)))
  return (
    <md-slider
      ref={ref}
      class="m3-slider"
      value={value}
      min={min}
      max={max}
      step={step}
      labeled
      aria-label={label}
    />
  )
}

export function Modal({
  title,
  kicker,
  onClose,
  children,
  footer,
}: {
  title: string
  kicker?: string
  onClose: () => void
  children: ReactNode
  footer?: ReactNode
}) {
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header>
          <div>
            {kicker && <span>{kicker}</span>}
            <h2>{title}</h2>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </header>
        <div className="modal-body">{children}</div>
        {footer && <footer>{footer}</footer>}
      </section>
    </div>
  )
}

export function Toasts() {
  const { toasts, dismissToast } = useStore()
  return (
    <div className="toast-stack" aria-live="polite">
      {toasts.map((t) => (
        <div className="toast" key={t.id}>
          <Check size={15} />
          <span>{t.message}</span>
          {t.actionLabel && (
            <button
              onClick={() => {
                t.onAction?.()
                dismissToast(t.id)
              }}
            >
              {t.actionLabel}
            </button>
          )}
          <button
            className="toast-close"
            onClick={() => dismissToast(t.id)}
            aria-label="Dismiss"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  )
}
