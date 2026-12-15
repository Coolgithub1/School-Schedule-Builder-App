import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react"
import { todayIndex, weekDates, weekKey, WEEKDAYS } from "../lib/dates"
import { t } from "../lib/i18n"
import { useStore } from "../lib/store"
import { LanguageSwitch } from "../components/Language"
import { Logo, ThemeToggle } from "../components/ui"

export function WelcomeScreen() {
  const { startAuth } = useStore()
  const wk = weekKey(0)
  const dates = weekDates(wk)
  const today = todayIndex()

  return (
    <main className="welcome-page">
      <nav className="welcome-nav">
        <Logo onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} />
        <div className="welcome-nav-actions">
          <ThemeToggle />
          <LanguageSwitch compact />
        </div>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <Sparkles size={14} /> {t("Your calmer semester starts here")}
          </div>
          <h1>
            {t("Make time for what")} <span>{t("matters.")}</span>
          </h1>
          <p>
            {t("Turn classes, study goals, and campus life into one balanced weekly plan. Less planning. More progress.")}
          </p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={() => startAuth("register")}>
              {t("Sign up")} <ArrowRight size={17} />
            </button>
          </div>
          <p className="hero-signin">
            {t("Already have an account?")}{" "}
            <button type="button" onClick={() => startAuth("login")}>
              {t("Sign in")}
            </button>
          </p>
          <div className="social-proof">
            <div className="avatar-stack">
              <span>AM</span>
              <span>JK</span>
              <span>LS</span>
              <span>+2k</span>
            </div>
            <p>{t("Helping students find their flow every week")}</p>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          {/* Bauhaus composition: primitives in the YuStudy palette, echoing a week grid */}
          <div className="bauhaus-art">
            <span className="tile t-sun"><i /></span>
            <span className="tile t-half"><i /></span>
            <span className="tile t-num">
              <b>{String(dates[Math.min(today, 4)].getDate()).padStart(2, "0")}</b>
            </span>
            <span className="tile t-quarter"><i /></span>
            <span className="tile t-arrow">
              <ArrowUpRight size={44} strokeWidth={2.6} />
            </span>
            <span className="tile t-dots">
              {Array.from({ length: 25 }, (_, k) => (
                <i key={k} className={k === 12 ? "on" : ""} />
              ))}
            </span>
            <span className="tile t-week">
              {WEEKDAYS.map((day, index) => (
                <i key={index} className={index === Math.min(today, 4) ? "on" : ""}>
                  {day.letter}
                </i>
              ))}
            </span>
            <span className="tile t-ring"><i /></span>
          </div>
        </div>
      </section>
    </main>
  )
}
