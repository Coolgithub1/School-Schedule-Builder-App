import { useState } from "react"
import { ChevronRight, LogOut, RotateCcw } from "lucide-react"
import { t } from "../lib/i18n"
import { initials } from "../lib/seed"
import { useStore } from "../lib/store"
import type { FocusPref } from "../lib/types"
import { LanguageSwitch } from "./Language"
import { Modal, Switch } from "./ui"
import { setTheme, useTheme } from "../lib/theme"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Settings apply the moment they change (Material 3 settings pattern), so there is no
 * Save/Cancel pair: name and email commit when the field loses focus, if valid.
 * The weekly study goal is edited in one place only — the Goals page.
 */
export function SettingsModal() {
  const { profile, updateProfile, setSettingsOpen, signOut, resetDemo, navigate } = useStore()
  const [name, setName] = useState(profile.name)
  const [email, setEmail] = useState(profile.email)
  const [error, setError] = useState("")
  const [confirmReset, setConfirmReset] = useState(false)
  const close = () => setSettingsOpen(false)
  const theme = useTheme()

  const commitName = () => {
    if (!name.trim()) return setError(t("Your name can’t be empty."))
    setError("")
    if (name.trim() !== profile.name) updateProfile({ name: name.trim() })
  }
  const commitEmail = () => {
    if (!EMAIL_RE.test(email.trim())) return setError(t("Enter a valid email address."))
    setError("")
    if (email.trim() !== profile.email) updateProfile({ email: email.trim() })
  }

  return (
    <Modal kicker={t("SETTINGS")} title={t("Your profile")} onClose={close}>
      <p className="settings-autosave">{t("Changes save automatically.")}</p>
      <section className="profile-card" aria-label={t("Your profile")}>
        <span className="profile-card-avatar">{initials(profile.name)}</span>
        <div className="profile-card-id">
          <strong>{profile.name}</strong>
          <small>{profile.email}</small>
        </div>
        <button className="button button-ghost button-small profile-logout" onClick={signOut}>
          <LogOut size={15} /> {t("Sign out")}
        </button>
      </section>

      <div className="toggle-row">
        <div>
          <strong>{t("Dark mode")}</strong>
          <small>{t("Easier on the eyes at night")}</small>
        </div>
        <Switch checked={theme === "dark"} label={t("Dark mode")} onChange={(dark) => setTheme(dark ? "dark" : "light")} />
      </div>

      <div className="field">
        {t("App language")}
        <LanguageSwitch />
      </div>

      <div className="form-row">
        <label className="field">
          {t("Full name")}
          <input
            className="text-input"
            value={name}
            autoComplete="name"
            onChange={(e) => setName(e.target.value)}
            onBlur={commitName}
            onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
          />
        </label>
        <label className="field">
          {t("Email")}
          <input
            className="text-input"
            type="email"
            value={email}
            autoComplete="email"
            onChange={(e) => setEmail(e.target.value)}
            onBlur={commitEmail}
            onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
          />
        </label>
      </div>
      {error && <p className="form-error">{error}</p>}

      <button
        type="button"
        className="toggle-row settings-link"
        onClick={() => {
          close()
          navigate("goals")
        }}
      >
        <div>
          <strong>{t("Weekly study goal")}</strong>
          <small>{t("{n} hours", { n: profile.studyGoal })} · {t("Change on Goals")}</small>
        </div>
        <ChevronRight size={18} />
      </button>

      <div className="field">
        {t("Best time to focus")}
        <div className="segmented two">
          {(["morning", "evening"] as FocusPref[]).map((pref) => (
            <button
              key={pref}
              type="button"
              className={profile.focusPref === pref ? "active" : ""}
              onClick={() => updateProfile({ focusPref: pref })}
            >
              {pref === "morning" ? t("Morning · before noon") : t("Evening · after classes")}
            </button>
          ))}
        </div>
      </div>

      <div className="toggle-row">
        <div>
          <strong>{t("Reminders")}</strong>
          <small>{t("Heads-up before classes and upcoming deadlines")}</small>
        </div>
        <Switch checked={profile.reminders} label={t("Reminders")} onChange={(reminders) => updateProfile({ reminders })} />
      </div>
      <div className="toggle-row">
        <div>
          <strong>{t("Weekly email digest")}</strong>
          <small>{t("A Sunday summary of the week ahead")}</small>
        </div>
        <Switch
          checked={profile.emailDigest}
          label={t("Weekly email digest")}
          onChange={(emailDigest) => updateProfile({ emailDigest })}
        />
      </div>

      <div className="danger-zone">
        <div>
          <strong>{t("Restore sample schedule")}</strong>
          <small>{t("Replaces your classes, study time and deadlines with the demo week.")}</small>
        </div>
        <button
          className="button button-danger"
          onClick={() => {
            if (!confirmReset) return setConfirmReset(true)
            resetDemo()
            close()
          }}
        >
          <RotateCcw size={14} /> {confirmReset ? t("Click to confirm") : t("Restore")}
        </button>
      </div>
    </Modal>
  )
}
