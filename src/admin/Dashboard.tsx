import { Link } from 'react-router-dom'
import { AlertTriangle, Cake, MessageSquareWarning, Plus } from 'lucide-react'
import { TODAY, byId, customers, products, rupiah, services, stylists, weeklyRevenue } from '../data'
import { useStore } from '../store'
import { BarChart, StatusBadge, Thumb, greeting } from './ui'

export function Dashboard() {
  const { bookings } = useStore()
  const today = bookings.filter((b) => b.date === TODAY && b.status !== 'Cancelled').sort((a, b) => a.time.localeCompare(b.time))
  const revenue = today.filter((b) => b.status === 'Completed' || b.status === 'Checked in')
    .reduce((s, b) => s + byId(services, b.serviceId).price, 0)
  const expected = today.reduce((s, b) => s + byId(services, b.serviceId).price, 0)
  const lowStock = products.filter((p) => p.stock < p.min)
  const birthdays = customers.filter((c) => c.birthday.slice(5, 7) === TODAY.slice(5, 7))
  const done = today.filter((b) => b.status === 'Completed').length
  const dow = (new Date().getDay() + 6) % 7 // Mon = 0

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>{greeting()}, Wayan</h1>
          <p className="lede">{new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}, {today.length} appointments on the books</p>
        </div>
        <Link to="/admin/calendar" className="btn"><Plus size={16} /> New booking</Link>
      </div>

      <div className="kpi-strip">
        <div className="kpi">
          <span className="kpi-label">Appointments today</span>
          <span className="kpi-value">{today.length}</span>
          <span className="kpi-sub">{done} completed, {today.length - done} to go</span>
          <div className="meter" aria-hidden><div style={{ width: `${today.length ? (done / today.length) * 100 : 0}%` }} /></div>
        </div>
        <div className="kpi">
          <span className="kpi-label">Revenue today</span>
          <span className="kpi-value">{rupiah(revenue)}</span>
          <span className="kpi-sub">of {rupiah(expected)} expected</span>
          <div className="meter" aria-hidden><div style={{ width: `${expected ? (revenue / expected) * 100 : 0}%` }} /></div>
        </div>
        <div className="kpi">
          <span className="kpi-label">New customers this month</span>
          <span className="kpi-value">23</span>
          <span className="kpi-sub up">18% more than November</span>
        </div>
        <div className="kpi">
          <span className="kpi-label">Rebooking rate</span>
          <span className="kpi-value">64%</span>
          <span className="kpi-sub up">Up 6 points since reminders went on</span>
        </div>
      </div>

      <div className="grid-2">
        <section className="panel">
          <div className="panel-head"><h2>Today’s schedule</h2><Link to="/admin/calendar" className="panel-link">Open calendar</Link></div>
          <ol className="timeline">
            {today.map((b) => {
              const st = byId(stylists, b.stylistId)
              const svc = byId(services, b.serviceId)
              return (
                <li key={b.id} className={b.status === 'Completed' ? 'past' : ''}>
                  <span className="tl-time">{b.time}</span>
                  <Thumb id={svc.id} name={svc.name} size={44} />
                  <div className="grow">
                    <strong>{byId(customers, b.customerId).name}</strong>
                    <span className="sub">{svc.name}</span>
                  </div>
                  <span className="who"><span className="dot" style={{ background: st.color }} />{st.name}</span>
                  <StatusBadge status={b.status} />
                </li>
              )
            })}
          </ol>
        </section>

        <div className="stack">
          <section className="panel">
            <div className="panel-head">
              <h2>Revenue this week</h2>
              <span className="sub">Rp juta per day</span>
            </div>
            <BarChart
              data={weeklyRevenue.map((d) => ({ label: d.day, value: d.value }))}
              format={(v) => v.toFixed(1).replace('.', ',')}
              unit="jt"
              highlight={dow}
            />
            <p className="chart-note">Today is highlighted. Hover a bar for the day’s total.</p>
          </section>
          <section className="panel">
            <div className="panel-head"><h2>Needs attention</h2></div>
            <ul className="alerts">
              {lowStock.map((p) => (
                <li key={p.id}><span className="al warn"><AlertTriangle size={15} /></span><div>Low stock: <b>{p.name}</b><span className="sub">{p.stock} left, reorder at {p.min}</span></div></li>
              ))}
              {birthdays.map((c) => (
                <li key={c.id}><span className="al rose"><Cake size={15} /></span><div><b>{c.name}</b>’s birthday on {new Date(c.birthday).getDate()} Dec<span className="sub">Birthday voucher is scheduled</span></div></li>
              ))}
              <li><span className="al warn"><AlertTriangle size={15} /></span><div>2 bookings tomorrow are unconfirmed<span className="sub">Reminder goes out at 09:00</span></div></li>
              <li><span className="al warn"><MessageSquareWarning size={15} /></span><div>New 3-star review from Dewi L.<span className="sub">Reply needed</span></div></li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
