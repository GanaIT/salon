import { useMemo, useState } from 'react'
import { Link, NavLink, Route, Routes, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft, Bell, CalendarDays, Check, ChevronRight, Clock, Copy, Gift, Home, MapPin, Repeat, Scissors, Star, User,
} from 'lucide-react'
import {
  ME, TODAY, byId, customers, products, promos, rewards, rupiah, services, stylists, timeSlots, type Category,
} from '../data'
import { useStore } from '../store'
import { categoryImg, productImg, rewardImg, serviceImg } from '../images'
import './customer.css'

const me = byId(customers, ME)
const categories: Category[] = ['Hair', 'Nails', 'Face', 'Spa', 'Lashes & Brows', 'Bridal']
const TIER_TARGET = 2000

function fmtDate(d: string) {
  return new Date(d + 'T00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
}

function greeting() {
  const h = new Date().getHours()
  return h < 11 ? 'Good morning' : h < 15 ? 'Good afternoon' : h < 19 ? 'Good evening' : 'Good night'
}

function hours(min: number) {
  if (min < 60) return `${min} min`
  const h = Math.floor(min / 60), m = min % 60
  return m ? `${h} h ${m} min` : `${h} h`
}

export default function CustomerApp() {
  return (
    <div className="phone-stage cx">
      <Link to="/" className="stage-back"><ArrowLeft size={14} /> Prototype home</Link>
      <div className="phone">
        <div className="phone-notch" />
        <div className="phone-screen">
          <Routes>
            <Route index element={<HomeScreen />} />
            <Route path="services" element={<ServicesScreen />} />
            <Route path="book/:serviceId" element={<BookScreen />} />
            <Route path="bookings" element={<BookingsScreen />} />
            <Route path="rewards" element={<RewardsScreen />} />
            <Route path="profile" element={<ProfileScreen />} />
          </Routes>
        </div>
        <TabBar />
      </div>
    </div>
  )
}

function TabBar() {
  const tabs = [
    { to: '/app', icon: Home, label: 'Home', end: true },
    { to: '/app/services', icon: Scissors, label: 'Book' },
    { to: '/app/bookings', icon: CalendarDays, label: 'Visits' },
    { to: '/app/rewards', icon: Gift, label: 'Rewards' },
    { to: '/app/profile', icon: User, label: 'Me' },
  ]
  return (
    <nav className="tabbar">
      {tabs.map((t) => (
        <NavLink key={t.to} to={t.to} end={t.end} className={({ isActive }) => 'tab' + (isActive ? ' active' : '')}>
          <t.icon size={20} strokeWidth={1.8} />
          <span>{t.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}

function MemberCard({ points, to }: { points: number; to?: string }) {
  const body = (
    <>
      <div className="mc-top">
        <span className="mc-tier"><Star size={12} fill="currentColor" /> {me.tier} member</span>
        <span className="mc-brand">Ayu Beauty Studio</span>
      </div>
      <div className="mc-points">{points.toLocaleString('id-ID')}<small>points</small></div>
      <div className="mc-progress" aria-hidden><div style={{ width: `${Math.min(100, (points / TIER_TARGET) * 100)}%` }} /></div>
      <p className="mc-foot">
        {points >= TIER_TARGET ? 'You’ve reached Platinum' : `${(TIER_TARGET - points).toLocaleString('id-ID')} points to Platinum`}
      </p>
    </>
  )
  return to ? <Link to={to} className="member-card">{body}</Link> : <div className="member-card">{body}</div>
}

function HomeScreen() {
  const { bookings, points } = useStore()
  const next = bookings
    .filter((b) => b.customerId === ME && b.date >= TODAY && !['Cancelled', 'Completed', 'No-show'].includes(b.status))
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))[0]
  const lastCut = bookings.find((b) => b.customerId === ME && b.serviceId === 's1' && b.status === 'Completed')
  const retail = products.filter((p) => p.type === 'Retail' && productImg[p.id])

  return (
    <div className="screen">
      <header className="c-header">
        <div>
          <p className="hello">{greeting()},</p>
          <h1 className="display">{me.name.split(' ')[0]}</h1>
        </div>
        <button className="round-btn" aria-label="Notifications"><Bell size={19} /><span className="dot" /></button>
      </header>

      <MemberCard points={points} to="/app/rewards" />

      {next && (
        <section>
          <h2 className="sec">Your next visit</h2>
          <Link to="/app/bookings" className="visit">
            <img src={serviceImg[next.serviceId]} alt="" />
            <div className="grow">
              <strong>{byId(services, next.serviceId).name}</strong>
              <span className="sub">with {byId(stylists, next.stylistId).name}</span>
              <span className="when"><CalendarDays size={13} /> {fmtDate(next.date)}, {next.time}</span>
            </div>
            <span className={'status ' + next.status.toLowerCase().replace(' ', '-')}>{next.status}</span>
          </Link>
        </section>
      )}

      {lastCut && (
        <div className="nudge">
          <Repeat size={18} />
          <div className="grow">
            <strong>Ready for a fresh cut?</strong>
            <span className="sub">Your last haircut with Putu Ayu was {Math.round((new Date(TODAY).getTime() - new Date(lastCut.date).getTime()) / 864e5)} days ago.</span>
          </div>
          <Link to="/app/book/s1" className="pill-btn">Rebook</Link>
        </div>
      )}

      <section>
        <h2 className="sec">Browse by category</h2>
        <div className="cat-row">
          {categories.map((c) => (
            <Link key={c} to={`/app/services?cat=${encodeURIComponent(c)}`} className="cat">
              <img src={categoryImg[c]} alt="" />
              <span>{c}</span>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="sec-row">
          <h2 className="sec">Popular this week</h2>
          <Link to="/app/services" className="see-all">See all</Link>
        </div>
        <div className="carousel">
          {services.filter((s) => s.popular).map((s) => (
            <Link key={s.id} to={`/app/book/${s.id}`} className="feature">
              <img src={serviceImg[s.id]} alt="" />
              <strong>{s.name}</strong>
              <span className="meta"><span>{hours(s.duration)}</span><b>{rupiah(s.price)}</b></span>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="sec">Offers for you</h2>
        <div className="carousel">
          {promos.map((p) => (
            <div key={p.id} className={'offer ' + p.tone}>
              <strong>{p.title}</strong>
              <p>{p.text}</p>
              <span className="code">{p.code}</span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="sec">Take the salon home</h2>
        <div className="grid-2c">
          {retail.map((p) => (
            <div key={p.id} className="product">
              <img src={productImg[p.id]} alt="" />
              <strong>{p.name}</strong>
              <b className="price">{rupiah(p.price)}</b>
            </div>
          ))}
        </div>
        <p className="hint">Gold members get 5% off retail. Pick up at your next visit.</p>
      </section>
    </div>
  )
}

function ServiceCard({ id }: { id: string }) {
  const s = byId(services, id)
  return (
    <Link to={`/app/book/${s.id}`} className="svc">
      <div className="svc-img">
        <img src={serviceImg[s.id]} alt="" />
        {s.popular && <span className="flag">Popular</span>}
      </div>
      <strong>{s.name}</strong>
      <span className="meta"><span><Clock size={11} /> {hours(s.duration)}</span></span>
      <b className="price">{rupiah(s.price)}</b>
    </Link>
  )
}

function ServicesScreen() {
  const [params, setParams] = useSearchParams()
  const cat = params.get('cat') as Category | null
  const list = cat ? services.filter((s) => s.category === cat) : services
  return (
    <div className="screen">
      <header className="c-header">
        <h1 className="display">Book a service</h1>
      </header>
      <div className="chips sticky">
        <button className={'chip' + (!cat ? ' on' : '')} onClick={() => setParams({})}>All</button>
        {categories.map((c) => (
          <button key={c} className={'chip' + (cat === c ? ' on' : '')} onClick={() => setParams({ cat: c })}>{c}</button>
        ))}
      </div>
      <div className="grid-2c">
        {list.map((s) => <ServiceCard key={s.id} id={s.id} />)}
      </div>
    </div>
  )
}

function next7() {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() + i)
    const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, '0'), day = String(d.getDate()).padStart(2, '0')
    return `${y}-${m}-${day}`
  })
}

function BookScreen() {
  const { serviceId = 's1' } = useParams()
  const service = byId(services, serviceId)
  const nav = useNavigate()
  const { bookings, addBooking } = useStore()
  const able = stylists.filter((s) => s.specialties.includes(service.category))
  const [stylistId, setStylistId] = useState<string>(able[0]?.id ?? stylists[0].id)
  const days = useMemo(next7, [])
  const [date, setDate] = useState(days[1])
  const [time, setTime] = useState<string | null>(null)
  const [note, setNote] = useState('')
  const [done, setDone] = useState(false)

  const taken = new Set(
    bookings.filter((b) => b.stylistId === stylistId && b.date === date && b.status !== 'Cancelled').map((b) => b.time),
  )
  const stylist = byId(stylists, stylistId)

  if (done) {
    return (
      <div className="screen done">
        <div className="done-art">
          <img src={serviceImg[service.id]} alt="" />
          <span className="done-check"><Check size={22} strokeWidth={3} /></span>
        </div>
        <h1 className="display">You’re booked</h1>
        <p className="done-what">
          <strong>{service.name}</strong> with {stylist.name}
          <br />{fmtDate(date)} at {time}
        </p>
        <p className="hint">We’ll send a WhatsApp reminder 24 hours and 2 hours before.</p>
        <button className="cta" onClick={() => nav('/app/bookings')}>See my visits</button>
        <Link to="/admin/calendar" className="cta ghost">Open admin calendar</Link>
        <p className="hint">Demo tip: the new booking shows up on the admin calendar.</p>
      </div>
    )
  }

  return (
    <div className="book">
      <div className="hero">
        <img src={serviceImg[service.id]} alt="" />
        <button className="round-btn float" onClick={() => nav(-1)} aria-label="Back"><ArrowLeft size={19} /></button>
      </div>
      <div className="sheet">
        <span className="eyebrow-cat">{service.category}</span>
        <h1 className="display">{service.name}</h1>
        <p className="desc">{service.description}</p>
        <div className="facts">
          <span><Clock size={14} /> {hours(service.duration)}</span>
          <span><MapPin size={14} /> Seminyak studio</span>
        </div>

        <h2 className="sec">Choose your stylist</h2>
        <div className="stylists">
          {able.map((s) => (
            <button
              key={s.id}
              className={'stylist' + (stylistId === s.id ? ' on' : '')}
              onClick={() => { setStylistId(s.id); setTime(null) }}
              aria-pressed={stylistId === s.id}
            >
              <span className="avatar" style={{ background: s.color }}>{s.initials}</span>
              <strong>{s.name.split(' ')[0]}</strong>
              <span className="role">{s.role}</span>
              <span className="rating"><Star size={11} fill="currentColor" /> {s.rating}</span>
            </button>
          ))}
        </div>

        <h2 className="sec">Date</h2>
        <div className="chips">
          {days.map((d) => {
            const dt = new Date(d + 'T00:00')
            return (
              <button key={d} className={'day' + (date === d ? ' on' : '')} onClick={() => { setDate(d); setTime(null) }} aria-pressed={date === d}>
                <span>{dt.toLocaleDateString('en-GB', { weekday: 'short' })}</span>
                <strong>{dt.getDate()}</strong>
              </button>
            )
          })}
        </div>

        <h2 className="sec">Time</h2>
        <div className="slots">
          {timeSlots.map((t) => (
            <button key={t} disabled={taken.has(t)} className={'slot' + (time === t ? ' on' : '')} onClick={() => setTime(t)} aria-pressed={time === t}>
              {t}
            </button>
          ))}
        </div>
        {taken.size > 0 && (
          <p className="hint">Crossed-out times are taken. <button className="linkish">Join the waitlist</button></p>
        )}

        <h2 className="sec">Note for {stylist.name.split(' ')[0]}</h2>
        <textarea className="field" rows={2} placeholder="Reference photo, allergies, anything we should know" value={note} onChange={(e) => setNote(e.target.value)} />
        <p className="hint">Pay at the salon or online. Free cancellation up to 12 hours before.</p>
      </div>

      <div className="confirm-bar">
        <div>
          <span className="hint">{time ? `${fmtDate(date)}, ${time}` : 'Pick a time'}</span>
          <strong>{rupiah(service.price)}</strong>
        </div>
        <button
          className="cta"
          disabled={!time}
          onClick={() => {
            addBooking({ customerId: ME, serviceId, stylistId, date, time: time!, note })
            setDone(true)
          }}
        >
          Book now
        </button>
      </div>
    </div>
  )
}

function BookingsScreen() {
  const { bookings, setStatus } = useStore()
  const mine = bookings.filter((b) => b.customerId === ME).sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time))
  const upcoming = mine.filter((b) => b.date >= TODAY && !['Completed', 'Cancelled', 'No-show'].includes(b.status)).reverse()
  const past = mine.filter((b) => !upcoming.includes(b))
  return (
    <div className="screen">
      <header className="c-header"><h1 className="display">My visits</h1></header>
      <h2 className="sec">Upcoming</h2>
      {upcoming.length === 0 && (
        <div className="empty">
          <p>No visits booked yet.</p>
          <Link to="/app/services" className="pill-btn">Book a service</Link>
        </div>
      )}
      {upcoming.map((b) => (
        <div key={b.id} className="visit-card">
          <div className="visit">
            <img src={serviceImg[b.serviceId]} alt="" />
            <div className="grow">
              <strong>{byId(services, b.serviceId).name}</strong>
              <span className="sub">with {byId(stylists, b.stylistId).name}</span>
              <span className="when"><CalendarDays size={13} /> {fmtDate(b.date)}, {b.time}</span>
            </div>
            <span className={'status ' + b.status.toLowerCase().replace(' ', '-')}>{b.status}</span>
          </div>
          <div className="visit-actions">
            <Link to={`/app/book/${b.serviceId}`} className="pill-btn ghost" onClick={() => setStatus(b.id, 'Cancelled')}>Reschedule</Link>
            <button className="pill-btn ghost danger" onClick={() => setStatus(b.id, 'Cancelled')}>Cancel</button>
          </div>
        </div>
      ))}

      <h2 className="sec">History</h2>
      {past.map((b) => (
        <div key={b.id} className="visit-card">
          <div className="visit">
            <img src={serviceImg[b.serviceId]} alt="" />
            <div className="grow">
              <strong>{byId(services, b.serviceId).name}</strong>
              <span className="sub">{byId(stylists, b.stylistId).name}, {fmtDate(b.date)}</span>
            </div>
            {b.status === 'Completed' ? (
              <Link to={`/app/book/${b.serviceId}`} className="pill-btn">Rebook</Link>
            ) : (
              <span className={'status ' + b.status.toLowerCase().replace(' ', '-')}>{b.status}</span>
            )}
          </div>
          {b.status === 'Completed' && <RateRow />}
        </div>
      ))}
    </div>
  )
}

function RateRow() {
  const [stars, setStars] = useState(0)
  return (
    <div className="rate-row">
      <span className="hint">{stars ? 'Thanks for rating' : 'Rate this visit'}</span>
      <span className="stars">
        {[1, 2, 3, 4, 5].map((i) => (
          <button key={i} onClick={() => setStars(i)} aria-label={`${i} star${i > 1 ? 's' : ''}`}>
            <Star size={18} fill={i <= stars ? 'currentColor' : 'none'} />
          </button>
        ))}
      </span>
    </div>
  )
}

function RewardsScreen() {
  const { points, redeem } = useStore()
  const [redeemed, setRedeemed] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  return (
    <div className="screen">
      <header className="c-header"><h1 className="display">Rewards</h1></header>
      <MemberCard points={points} />
      <p className="hint">Earn 1 point for every Rp 1.000 you spend. Gold perks: 5% off retail and priority booking.</p>

      <div className="tiers">
        {[['Silver', '0'], ['Gold', '1.000'], ['Platinum', '2.000']].map(([t, p]) => (
          <div key={t} className={'tier' + (t === me.tier ? ' on' : '')}>
            <strong>{t}</strong><span>{p} pts</span>
          </div>
        ))}
      </div>

      <h2 className="sec">Redeem your points</h2>
      <div className="grid-2c">
        {rewards.map((r) => {
          const img = rewardImg[r.id]
          const can = points >= r.points
          return (
            <div key={r.id} className="reward">
              {img ? <img src={img} alt="" /> : <div className="reward-voucher"><span>Rp 50k</span>off</div>}
              <strong>{r.name}</strong>
              <span className="pts">{r.points.toLocaleString('id-ID')} pts</span>
              <button
                className="pill-btn"
                disabled={!can || redeemed === r.id}
                onClick={() => { redeem(r.points); setRedeemed(r.id) }}
              >
                {redeemed === r.id ? 'Redeemed' : can ? 'Redeem' : `${(r.points - points).toLocaleString('id-ID')} more`}
              </button>
            </div>
          )
        })}
      </div>

      <h2 className="sec">Manicure stamp card</h2>
      <div className="panel-c">
        <p className="hint">Your 6th gel manicure is free.</p>
        <div className="stamps">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <span key={i} className={'stamp' + (i <= 4 ? ' on' : '') + (i === 6 ? ' gift' : '')}>
              {i <= 4 ? <Check size={16} strokeWidth={3} /> : i === 6 ? <Gift size={16} /> : null}
            </span>
          ))}
        </div>
      </div>

      <h2 className="sec">Invite a friend</h2>
      <div className="panel-c">
        <p>When a friend finishes their first visit, you both get <b>200 points</b>.</p>
        <div className="ref-row">
          <span className="code big">SINTA200</span>
          <button className="pill-btn ghost" onClick={() => setCopied(true)}><Copy size={14} /> {copied ? 'Copied' : 'Copy code'}</button>
        </div>
      </div>
    </div>
  )
}

function ProfileScreen() {
  return (
    <div className="screen">
      <header className="c-header"><h1 className="display">Me</h1></header>
      <div className="profile">
        <span className="avatar lg" style={{ background: '#b23f63' }}>SM</span>
        <div className="grow">
          <strong>{me.name}</strong>
          <span className="sub">{me.phone}</span>
          <span className="sub">{me.visits} visits, member since 2023</span>
        </div>
      </div>
      <h2 className="sec">Beauty profile</h2>
      <div className="panel-c kv">
        <div><span>Hair type</span><span>Wavy, medium thickness</span></div>
        <div><span>Skin type</span><span>Combination</span></div>
        <div><span>Allergies</span><span>None noted</span></div>
        <div><span>Favourite stylist</span><span>Made Sari</span></div>
        <div><span>Birthday</span><span>14 December</span></div>
      </div>
      <h2 className="sec">Settings</h2>
      <div className="panel-c list">
        {['Notification preferences', 'Payment methods', 'Family members', 'Gift cards', 'Help & contact salon'].map((x) => (
          <button key={x} className="list-item"><span>{x}</span><ChevronRight size={16} /></button>
        ))}
      </div>
    </div>
  )
}
