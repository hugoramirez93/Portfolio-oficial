import { useEffect, useState } from 'react'

const TZ = 'America/Bogota' // Cali, Colombia — fixed GMT-5

const timeFormat = new Intl.DateTimeFormat('en-GB', {
  timeZone: TZ,
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
})

/** Live local time in Hugo's timezone — a small "we are online" signal. */
export default function LiveClock({ label = false }) {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    // Tick on the minute boundary so the displayed time never lags behind
    // by up to a full interval. Aligning once is enough; afterwards a plain
    // one-minute interval stays in sync.
    let intervalId = null
    const msToNextMinute = 60_000 - (Date.now() % 60_000)
    const timeoutId = window.setTimeout(() => {
      setNow(new Date())
      intervalId = window.setInterval(() => setNow(new Date()), 60_000)
    }, msToNextMinute)

    return () => {
      window.clearTimeout(timeoutId)
      if (intervalId !== null) window.clearInterval(intervalId)
    }
  }, [])

  return (
    <span className="clock">
      {label && <span>Local time </span>}
      {timeFormat.format(now)}
      <span className="clock__sep">·</span>
      GMT-5
    </span>
  )
}
