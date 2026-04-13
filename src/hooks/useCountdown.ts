import { useState, useEffect } from 'react'

function getNextSunday(): Date {
  const now = new Date()
  const next = new Date(now)
  const day = now.getDay()
  const daysUntilSunday = day === 0 ? 7 : 7 - day
  next.setDate(now.getDate() + daysUntilSunday)
  next.setHours(9, 0, 0, 0)
  return next
}

export function useCountdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hrs: 0, mins: 0, secs: 0 })

  useEffect(() => {
    const tick = () => {
      const diff = getNextSunday().getTime() - Date.now()
      if (diff <= 0) return
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hrs:  Math.floor((diff / (1000 * 60 * 60)) % 24),
        mins: Math.floor((diff / (1000 * 60)) % 60),
        secs: Math.floor((diff / 1000) % 60),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return timeLeft
}
