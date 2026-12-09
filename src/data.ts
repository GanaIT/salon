export type Category = 'Hair' | 'Nails' | 'Face' | 'Spa' | 'Lashes & Brows' | 'Bridal'

export interface Service {
  id: string
  name: string
  category: Category
  price: number
  duration: number // minutes
  description: string
  popular?: boolean
}

export interface Stylist {
  id: string
  name: string
  role: string
  specialties: Category[]
  rating: number
  color: string
  initials: string
}

export type BookingStatus = 'Booked' | 'Confirmed' | 'Checked in' | 'Completed' | 'No-show' | 'Cancelled'

export interface Booking {
  id: string
  customerId: string
  serviceId: string
  stylistId: string
  date: string // YYYY-MM-DD
  time: string // HH:mm
  status: BookingStatus
  note?: string
}

export interface Customer {
  id: string
  name: string
  phone: string
  tier: 'Silver' | 'Gold' | 'Platinum'
  points: number
  visits: number
  lastVisit: string
  spend: number
  tags: string[]
  birthday: string
  notes: string
}

export interface Automation {
  id: string
  name: string
  trigger: string
  channel: 'WhatsApp' | 'Push' | 'SMS'
  enabled: boolean
  sent: number
  bookings: number
}

export interface Product {
  id: string
  name: string
  type: 'Retail' | 'Back-bar'
  stock: number
  min: number
  price: number
}

export const services: Service[] = [
  { id: 's1', name: 'Haircut & Blowdry', category: 'Hair', price: 150000, duration: 60, description: 'Wash, precision cut and blowdry styling.', popular: true },
  { id: 's2', name: 'Root Touch-up Colour', category: 'Hair', price: 350000, duration: 90, description: 'Colour refresh on regrowth up to 3 cm.' },
  { id: 's3', name: 'Keratin Smoothing', category: 'Hair', price: 850000, duration: 150, description: 'Frizz control treatment lasting up to 3 months.' },
  { id: 's4', name: 'Creambath', category: 'Hair', price: 120000, duration: 60, description: 'Traditional scalp massage with nourishing cream.', popular: true },
  { id: 's5', name: 'Gel Manicure', category: 'Nails', price: 180000, duration: 60, description: 'Long-lasting gel polish with cuticle care.', popular: true },
  { id: 's6', name: 'Spa Pedicure', category: 'Nails', price: 200000, duration: 75, description: 'Soak, scrub, massage and polish.' },
  { id: 's7', name: 'Signature Facial', category: 'Face', price: 300000, duration: 75, description: 'Deep cleanse, extraction and hydrating mask.' },
  { id: 's8', name: 'Balinese Massage', category: 'Spa', price: 250000, duration: 90, description: 'Full-body traditional massage.', popular: true },
  { id: 's9', name: 'Lash Lift & Tint', category: 'Lashes & Brows', price: 275000, duration: 60, description: 'Natural curl and tint lasting 6–8 weeks.' },
  { id: 's10', name: 'Brow Shaping', category: 'Lashes & Brows', price: 90000, duration: 30, description: 'Wax or thread shaping with tint option.' },
  { id: 's11', name: 'Bridal Makeup & Hair', category: 'Bridal', price: 2500000, duration: 180, description: 'Trial session plus wedding-day makeup and hair.' },
]

export const stylists: Stylist[] = [
  { id: 'st1', name: 'Putu Ayu', role: 'Senior Stylist', specialties: ['Hair', 'Bridal'], rating: 4.9, color: '#c2577a', initials: 'PA' },
  { id: 'st2', name: 'Made Sari', role: 'Colour Specialist', specialties: ['Hair'], rating: 4.8, color: '#7a5cc2', initials: 'MS' },
  { id: 'st3', name: 'Komang Dewi', role: 'Nail Artist', specialties: ['Nails', 'Lashes & Brows'], rating: 4.7, color: '#2f8f83', initials: 'KD' },
  { id: 'st4', name: 'Nyoman Rai', role: 'Therapist', specialties: ['Spa', 'Face'], rating: 4.9, color: '#c58b2c', initials: 'NR' },
]

export const customers: Customer[] = [
  { id: 'c1', name: 'Sinta Maharani', phone: '0812-3456-7890', tier: 'Gold', points: 1240, visits: 18, lastVisit: '2026-11-21', spend: 5420000, tags: ['VIP', 'Colour client'], birthday: '1992-12-14', notes: 'Prefers Made Sari. Ash-brown 6.1 + 20 vol.' },
  { id: 'c2', name: 'Dewi Lestari', phone: '0813-2222-1111', tier: 'Silver', points: 320, visits: 4, lastVisit: '2026-12-01', spend: 980000, tags: ['New'], birthday: '1998-03-02', notes: 'Sensitive scalp.' },
  { id: 'c3', name: 'Ratna Wulandari', phone: '0817-8888-2020', tier: 'Platinum', points: 3150, visits: 42, lastVisit: '2026-12-05', spend: 14750000, tags: ['VIP', 'Monthly spa'], birthday: '1985-07-19', notes: 'Balinese massage every month, firm pressure.' },
  { id: 'c4', name: 'Ayu Pratiwi', phone: '0819-1234-0000', tier: 'Silver', points: 150, visits: 3, lastVisit: '2026-08-30', spend: 610000, tags: ['Lapsed 90d'], birthday: '2000-12-22', notes: '' },
  { id: 'c5', name: 'Kadek Anggreni', phone: '0821-4444-5555', tier: 'Gold', points: 980, visits: 12, lastVisit: '2026-10-02', spend: 3900000, tags: ['Bridal lead', 'Lapsed 60d'], birthday: '1995-05-09', notes: 'Wedding planned Feb 2027 — bridal trial pending.' },
  { id: 'c6', name: 'Maria Gunawan', phone: '0857-7777-3333', tier: 'Gold', points: 760, visits: 9, lastVisit: '2026-11-28', spend: 2650000, tags: ['Nails'], birthday: '1990-01-30', notes: 'Likes nude/pastel gel.' },
]

/** The logged-in demo customer in the customer app. */
export const ME = 'c1'

const today = new Date()
export const iso = (d: Date) => {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}
export const addDays = (n: number) => {
  const d = new Date(today)
  d.setDate(d.getDate() + n)
  return iso(d)
}
export const TODAY = iso(today)

export const seedBookings: Booking[] = [
  { id: 'b1', customerId: 'c3', serviceId: 's8', stylistId: 'st4', date: TODAY, time: '09:00', status: 'Completed' },
  { id: 'b2', customerId: 'c6', serviceId: 's5', stylistId: 'st3', date: TODAY, time: '10:00', status: 'Checked in' },
  { id: 'b3', customerId: 'c2', serviceId: 's4', stylistId: 'st1', date: TODAY, time: '11:00', status: 'Confirmed' },
  { id: 'b4', customerId: 'c5', serviceId: 's11', stylistId: 'st1', date: TODAY, time: '13:00', status: 'Confirmed', note: 'Bridal trial' },
  { id: 'b5', customerId: 'c4', serviceId: 's7', stylistId: 'st4', date: TODAY, time: '14:00', status: 'Booked' },
  { id: 'b6', customerId: 'c1', serviceId: 's2', stylistId: 'st2', date: TODAY, time: '15:00', status: 'Confirmed' },
  { id: 'b7', customerId: 'c6', serviceId: 's9', stylistId: 'st3', date: TODAY, time: '16:00', status: 'Booked' },
  { id: 'b8', customerId: 'c1', serviceId: 's5', stylistId: 'st3', date: addDays(3), time: '11:00', status: 'Confirmed' },
  { id: 'b9', customerId: 'c3', serviceId: 's7', stylistId: 'st4', date: addDays(1), time: '10:00', status: 'Booked' },
  { id: 'b10', customerId: 'c1', serviceId: 's1', stylistId: 'st1', date: addDays(-17), time: '14:00', status: 'Completed' },
  { id: 'b11', customerId: 'c1', serviceId: 's8', stylistId: 'st4', date: addDays(-40), time: '16:00', status: 'Completed' },
]

export const seedAutomations: Automation[] = [
  { id: 'a1', name: 'Booking reminder', trigger: '24 h and 2 h before appointment', channel: 'WhatsApp', enabled: true, sent: 412, bookings: 0 },
  { id: 'a2', name: 'Thank you + review request', trigger: '2 h after visit completed', channel: 'WhatsApp', enabled: true, sent: 288, bookings: 0 },
  { id: 'a3', name: 'Rebooking nudge', trigger: 'Service cycle due (e.g. 6 weeks after colour)', channel: 'Push', enabled: true, sent: 96, bookings: 31 },
  { id: 'a4', name: 'Birthday voucher', trigger: '7 days before birthday', channel: 'WhatsApp', enabled: true, sent: 22, bookings: 9 },
  { id: 'a5', name: 'Win-back offer', trigger: 'No visit for 60 days', channel: 'WhatsApp', enabled: false, sent: 0, bookings: 0 },
  { id: 'a6', name: 'Quiet-hour flash deal', trigger: 'Weekday slots < 40% booked by 9 am', channel: 'Push', enabled: false, sent: 0, bookings: 0 },
]

export const products: Product[] = [
  { id: 'p1', name: 'Argan Repair Shampoo 300ml', type: 'Retail', stock: 14, min: 6, price: 185000 },
  { id: 'p2', name: 'Keratin Leave-in Serum', type: 'Retail', stock: 3, min: 5, price: 240000 },
  { id: 'p3', name: 'Hair Colour 6.1 Ash Brown', type: 'Back-bar', stock: 7, min: 4, price: 95000 },
  { id: 'p4', name: 'Developer 20 vol 1L', type: 'Back-bar', stock: 2, min: 3, price: 120000 },
  { id: 'p5', name: 'Gel Polish — Nude Rose', type: 'Back-bar', stock: 9, min: 3, price: 150000 },
  { id: 'p6', name: 'Frangipani Massage Oil 1L', type: 'Back-bar', stock: 5, min: 2, price: 210000 },
  { id: 'p7', name: 'Hydrating Face Mask (box of 10)', type: 'Retail', stock: 11, min: 4, price: 320000 },
]

export const rewards = [
  { id: 'r1', name: 'Free brow shaping', points: 400 },
  { id: 'r2', name: 'Rp 50.000 off any service', points: 500 },
  { id: 'r3', name: 'Free creambath', points: 1000 },
  { id: 'r4', name: 'Free signature facial', points: 2500 },
]

export const promos = [
  { id: 'pr1', title: 'Weekday Glow', text: '20% off facials, Mon–Thu before 3 pm', code: 'GLOW20', tone: 'rose' },
  { id: 'pr2', title: 'Bring a friend', text: 'You both get 200 points on their first visit', code: 'SINTA200', tone: 'violet' },
  { id: 'pr3', title: 'December Spa Week', text: 'Balinese massage + creambath for Rp 320k', code: 'SPAWEEK', tone: 'gold' },
]

export const weeklyRevenue = [
  { day: 'Mon', value: 3.2 }, { day: 'Tue', value: 2.8 }, { day: 'Wed', value: 3.9 },
  { day: 'Thu', value: 4.1 }, { day: 'Fri', value: 6.3 }, { day: 'Sat', value: 8.7 }, { day: 'Sun', value: 5.4 },
]

export const rupiah = (n: number) => 'Rp ' + n.toLocaleString('id-ID')
export const shortRupiah = (n: number) =>
  n >= 1_000_000 ? `Rp ${(n / 1_000_000).toFixed(1).replace('.', ',')} jt` : `Rp ${Math.round(n / 1000)}k`

export const timeSlots = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00']

export const byId = <T extends { id: string }>(list: T[], id: string) => list.find((x) => x.id === id)!
