import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { seedAutomations, seedBookings, type Automation, type Booking, type BookingStatus } from './data'

interface Store {
  bookings: Booking[]
  automations: Automation[]
  points: number
  addBooking: (b: Omit<Booking, 'id' | 'status'>) => Booking
  setStatus: (id: string, status: BookingStatus) => void
  toggleAutomation: (id: string) => void
  redeem: (cost: number) => void
  reset: () => void
}

const Ctx = createContext<Store | null>(null)
const KEY = 'ayu-salon-demo-v1'

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw) as { bookings: Booking[]; automations: Automation[]; points: number }
  } catch {
    /* storage unavailable — fall back to seed data */
  }
  return null
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const saved = load()
  const [bookings, setBookings] = useState<Booking[]>(saved?.bookings ?? seedBookings)
  const [automations, setAutomations] = useState<Automation[]>(saved?.automations ?? seedAutomations)
  const [points, setPoints] = useState<number>(saved?.points ?? 1240)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ bookings, automations, points }))
    } catch {
      /* ignore */
    }
  }, [bookings, automations, points])

  const store: Store = {
    bookings,
    automations,
    points,
    addBooking: (b) => {
      const nb: Booking = { ...b, id: 'b' + Date.now(), status: 'Booked' }
      setBookings((prev) => [...prev, nb])
      return nb
    },
    setStatus: (id, status) => setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b))),
    toggleAutomation: (id) =>
      setAutomations((prev) => prev.map((a) => (a.id === id ? { ...a, enabled: !a.enabled } : a))),
    redeem: (cost) => setPoints((p) => p - cost),
    reset: () => {
      setBookings(seedBookings)
      setAutomations(seedAutomations)
      setPoints(1240)
    },
  }
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore() {
  const s = useContext(Ctx)
  if (!s) throw new Error('useStore outside provider')
  return s
}
