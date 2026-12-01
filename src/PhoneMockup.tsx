import { useEffect, useLayoutEffect, useState } from "react"

// Samsung Galaxy S25: 1080 × 2340 px display at density 3 → a 360 × 780 dp viewport
// (the size Android Chrome reports to web pages). Thin, even bezels around a flat frame.
const DEVICE = "Samsung Galaxy S25"
const SCREEN_W = 360
const SCREEN_H = 780
const BEZEL = 9
const FRAME_W = SCREEN_W + BEZEL * 2
const FRAME_H = SCREEN_H + BEZEL * 2
const CAPTION_SPACE = 84

function useFitScale() {
  const [scale, setScale] = useState(1)
  useLayoutEffect(() => {
    const fit = () => {
      const byHeight = (window.innerHeight - 48 - CAPTION_SPACE) / FRAME_H
      const byWidth = (window.innerWidth - 48) / FRAME_W
      setScale(Math.max(0.45, Math.min(1, byHeight, byWidth)))
    }
    fit()
    window.addEventListener("resize", fit)
    return () => window.removeEventListener("resize", fit)
  }, [])
  return scale
}

function useClock() {
  // One UI shows a plain 24-hour clock in the status bar
  const format = () => new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
  const [time, setTime] = useState(format)
  useEffect(() => {
    const id = window.setInterval(() => setTime(format()), 15_000)
    return () => window.clearInterval(id)
  }, [])
  return time
}

/** Android / One UI status icons: Wi-Fi, mobile signal, battery with percentage. */
function StatusIcons() {
  return (
    <span className="mockup-status-icons" aria-hidden="true">
      <svg width="15" height="12" viewBox="0 0 24 19">
        <path d="M12 19 0 4.5A17.4 17.4 0 0 1 12 0c4.6 0 8.8 1.7 12 4.5L12 19Z" />
      </svg>
      <svg width="13" height="13" viewBox="0 0 16 16">
        <path d="M16 0v16H0L16 0Z" />
      </svg>
      <span className="mockup-battery">
        <svg width="9" height="14" viewBox="0 0 9 15">
          <rect x="2.5" y="0" width="4" height="2" rx=".6" />
          <rect x=".7" y="1.7" width="7.6" height="12.6" rx="1.6" fill="none" stroke="currentColor" strokeWidth="1.3" />
          <rect x="2" y="5" width="5" height="8" rx=".6" />
        </svg>
        86%
      </span>
    </span>
  )
}

export function PhoneMockup() {
  const scale = useFitScale()
  const time = useClock()
  const appUrl = `${import.meta.env.BASE_URL}?embed=1`

  return (
    <div className="mockup-page">
      <div className="mockup-stage" style={{ width: FRAME_W * scale, height: FRAME_H * scale }}>
        <div
          className="mockup-phone"
          style={{ width: FRAME_W, height: FRAME_H, transform: `scale(${scale})` }}
        >
          {/* Galaxy keys sit on the right edge: volume rocker above the side (power) key */}
          <span className="mockup-button mockup-volume" />
          <span className="mockup-button mockup-power" />
          <div className="mockup-screen" style={{ width: SCREEN_W, height: SCREEN_H }}>
            <div className="mockup-status">
              <span className="mockup-time">{time}</span>
              <span className="mockup-camera" aria-hidden="true" />
              <StatusIcons />
            </div>
            <iframe className="mockup-app" src={appUrl} title="YuStudy app preview" />
            {/* Android gesture navigation handle */}
            <div className="mockup-home">
              <span />
            </div>
          </div>
        </div>
      </div>
      <p className="mockup-caption">
        <span>
          <strong>YuStudy</strong> · interactive preview — tap around, it’s the real app.
        </span>
        <span className="mockup-device">
          {DEVICE} · {SCREEN_W} × {SCREEN_H} dp · 1080 × 2340 px
        </span>
      </p>
    </div>
  )
}
