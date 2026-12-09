import { Plus, Star } from 'lucide-react'
import { products, rupiah, services, stylists } from '../data'
import { Thumb } from './ui'

export function ServicesPage() {
  return (
    <div className="page">
      <div className="page-head">
        <div><h1>Services and pricing</h1><p className="lede">What customers see and book in the app</p></div>
        <button className="btn"><Plus size={16} /> Add service</button>
      </div>
      <section className="panel flush">
        <table className="table">
          <thead><tr><th>Service</th><th>Category</th><th className="num">Duration</th><th className="num">Price</th><th>Performed by</th></tr></thead>
          <tbody>
            {services.map((s) => (
              <tr key={s.id}>
                <td>
                  <div className="person">
                    <Thumb id={s.id} name={s.name} size={52} />
                    <div><strong>{s.name}</strong>{s.popular && <span className="pop">Popular</span>}<span className="sub">{s.description}</span></div>
                  </div>
                </td>
                <td><span className="tag">{s.category}</span></td>
                <td className="num">{s.duration} min</td>
                <td className="num"><b>{rupiah(s.price)}</b></td>
                <td>
                  <div className="faces">
                    {stylists.filter((st) => st.specialties.includes(s.category)).map((st) => (
                      <span key={st.id} className="avatar xs" style={{ background: st.color }} title={st.name}>{st.initials}</span>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  )
}

const perf: Record<string, { revenue: number; clients: number; rebook: number; commission: number }> = {
  st1: { revenue: 18400000, clients: 96, rebook: 71, commission: 2760000 },
  st2: { revenue: 15100000, clients: 64, rebook: 78, commission: 2265000 },
  st3: { revenue: 9800000, clients: 88, rebook: 62, commission: 1470000 },
  st4: { revenue: 12600000, clients: 59, rebook: 69, commission: 1890000 },
}
const topRevenue = Math.max(...Object.values(perf).map((p) => p.revenue))

export function Staff() {
  return (
    <div className="page">
      <div className="page-head">
        <div><h1>Staff</h1><p className="lede">November performance</p></div>
        <button className="btn"><Plus size={16} /> Add staff</button>
      </div>
      <div className="staff-grid">
        {stylists.map((s) => {
          const p = perf[s.id]
          return (
            <section key={s.id} className="panel staff" style={{ ['--c' as string]: s.color }}>
              <div className="staff-head">
                <span className="avatar lg" style={{ background: s.color }}>{s.initials}</span>
                <div className="grow">
                  <h2>{s.name}</h2>
                  <span className="sub">{s.role}</span>
                </div>
                <span className="rating"><Star size={13} fill="currentColor" /> {s.rating}</span>
              </div>
              <div className="staff-rev">
                <span className="sub">Revenue</span>
                <b>{rupiah(p.revenue)}</b>
                <div className="meter"><div style={{ width: `${(p.revenue / topRevenue) * 100}%`, background: s.color }} /></div>
              </div>
              <dl className="kv">
                <div><dt>Clients</dt><dd>{p.clients}</dd></div>
                <div><dt>Rebooking rate</dt><dd>{p.rebook}%</dd></div>
                <div><dt>Commission (15%)</dt><dd>{rupiah(p.commission)}</dd></div>
                <div><dt>Shift</dt><dd>Tue to Sun, 09:00–18:00</dd></div>
              </dl>
              <div className="tags">{s.specialties.map((c) => <span key={c} className="tag">{c}</span>)}</div>
            </section>
          )
        })}
      </div>
    </div>
  )
}

export function Inventory() {
  return (
    <div className="page">
      <div className="page-head">
        <div><h1>Inventory</h1><p className="lede">Back-bar stock is deducted per service, for example 30 ml of colour per root touch-up.</p></div>
        <button className="btn">Create purchase order</button>
      </div>
      <section className="panel flush">
        <table className="table">
          <thead><tr><th>Product</th><th>Type</th><th>Stock level</th><th className="num">Price</th><th>Status</th></tr></thead>
          <tbody>
            {products.map((p) => {
              const low = p.stock < p.min
              const scale = Math.max(p.stock, p.min * 3)
              return (
                <tr key={p.id}>
                  <td><div className="person"><Thumb id={p.id} name={p.name} size={44} /><strong>{p.name}</strong></div></td>
                  <td><span className="tag">{p.type}</span></td>
                  <td>
                    <div className="stock">
                      <div className={'stock-bar' + (low ? ' low' : '')}>
                        <div style={{ width: `${(p.stock / scale) * 100}%` }} />
                        <i style={{ left: `${(p.min / scale) * 100}%` }} title={`Reorder at ${p.min}`} />
                      </div>
                      <span><b>{p.stock}</b> <span className="sub inline">/ reorder at {p.min}</span></span>
                    </div>
                  </td>
                  <td className="num">{rupiah(p.price)}</td>
                  <td>{low ? <span className="status no-show">Reorder</span> : <span className="status completed">In stock</span>}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </section>
    </div>
  )
}
