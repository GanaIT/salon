import { BarChart, Thumb } from './ui'

const monthly = [
  { label: 'Jul', value: 78 }, { label: 'Aug', value: 84 }, { label: 'Sep', value: 81 },
  { label: 'Oct', value: 92 }, { label: 'Nov', value: 106 }, { label: 'Dec*', value: 61 },
]
const topServices = [
  ['s1', 'Haircut & Blowdry', 142, 21300000], ['s5', 'Gel Manicure', 118, 21240000], ['s8', 'Balinese Massage', 74, 18500000],
  ['s2', 'Root Touch-up Colour', 51, 17850000], ['s4', 'Creambath', 96, 11520000],
] as const
const peak = [
  { label: '09', value: 22 }, { label: '10', value: 41 }, { label: '11', value: 48 }, { label: '12', value: 30 },
  { label: '13', value: 35 }, { label: '14', value: 44 }, { label: '15', value: 57 }, { label: '16', value: 63 }, { label: '17', value: 52 },
]
const topRev = Math.max(...topServices.map((t) => t[3]))
const jt = (r: number) => `Rp ${(r / 1e6).toFixed(1).replace('.', ',')} jt`

export function Reports() {
  return (
    <div className="page">
      <div className="page-head">
        <div><h1>Reports</h1><p className="lede">November, compared with October</p></div>
        <button className="btn ghost">Export to Excel</button>
      </div>
      <div className="kpi-strip">
        <div className="kpi"><span className="kpi-label">Revenue</span><span className="kpi-value">Rp 106 jt</span><span className="kpi-sub up">15% more than October</span></div>
        <div className="kpi"><span className="kpi-label">Returning customers</span><span className="kpi-value">72%</span><span className="kpi-sub up">Up 5 points</span></div>
        <div className="kpi"><span className="kpi-label">No-show rate</span><span className="kpi-value">3,1%</span><span className="kpi-sub up">Down from 9% before reminders</span></div>
        <div className="kpi"><span className="kpi-label">Average ticket</span><span className="kpi-value">Rp 287k</span><span className="kpi-sub">per visit</span></div>
      </div>
      <div className="grid-2 even">
        <section className="panel">
          <div className="panel-head"><h2>Monthly revenue</h2><span className="sub">Rp juta, December to date</span></div>
          <BarChart data={monthly} unit="jt" highlight={4} />
        </section>
        <section className="panel">
          <div className="panel-head"><h2>Busiest hours</h2><span className="sub">Bookings started, last 30 days</span></div>
          <BarChart data={peak.map((p) => ({ label: p.label + ':00', value: p.value }))} unit="bookings" />
        </section>
      </div>
      <section className="panel">
        <div className="panel-head"><h2>Top services</h2><span className="sub">Last 90 days, by revenue</span></div>
        <div className="ranked">
          {topServices.map(([id, n, b, r]) => (
            <div key={id} className="ranked-row">
              <Thumb id={id} name={n} size={40} />
              <div className="ranked-main">
                <div className="ranked-top"><strong>{n}</strong><span><b>{jt(r)}</b> <span className="sub inline">from {b} bookings</span></span></div>
                <div className="meter"><div style={{ width: `${(r / topRev) * 100}%` }} /></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
