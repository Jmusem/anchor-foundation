import { useEffect, useState } from 'react'

// null on the server and on the first render (so prerendered HTML matches), then the current time.
export default function useNow(every = 1000, initial = null) {
  const [now, setNow] = useState(initial)
  useEffect(() => {
    const tick = () => setNow(Date.now())
    tick()
    const t = setInterval(tick, every)
    return () => clearInterval(t)
  }, [every])
  return now
}
