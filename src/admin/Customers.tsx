import { useState } from 'react'
import { MessageCircle, Search } from 'lucide-react'
import { byId, customers, rupiah, services, stylists } from '../data'
import { useStore } from '../store'
import { StatusBadge, Thumb } from './ui'

const segments = ['All', 'VIP', 'New', 'Lapsed 60d', 'Lapsed 90d', 'Bridal lead']
const initials = (n: string) => n.split(' ').map((p) => p[0]).join('').slice(0, 2)
const tierColor = { Silver: '#8c8f99', Gold: '#c8973a', Platinum: '#6a4fa8' }
const fmt = (d: string) => new Date(d + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

export function Customers() {
  const [seg, setSeg] = useState('All')
  const [q, setQ] = useState('')
  const [sel, setSel] = useState('c1')
  const { bookings } = useStore()
  const list = customers.filter((c) => (seg === 'All' || c.tags.includes(seg)) && c.name.toLowerCase().includes(q.toLowerCase()))
  const c = byId(customers, sel)
  const history = bookings.filter((b) => b.customerId === sel).sort((a, b) => b.date.localeCompare(a.date))

  return (
    <div className="page">
      <div className="page-head">
        <div><h1>Customers</h1><p className="lede">{customers.length} customers in the demo data</p></div>
        <button className="btn ghost">Import from Excel</button>
      </div>
      <div className="toolbar">
        <div className="chips">
          {segments.map((s) => <button key={s} className={'chip' + (seg === s ? ' on' : '')} onClick={() => setSeg(s)} aria-pressed={seg === s}>{s}</button>)}
        </div>
        <label className="search sm"><Search size={15} /><input placeholder="Search by name" value={q} onChange={(e) => setQ(e.target.value)} /></label>
      </div>
      <div className="grid-2 wide-left">
        <section className="panel flush">
          <table className="table clickable">
            <thead><tr><th>Name</th><th>Tier</th><th className="num">Visits</th><th>Last visit</th><th className="num">Lifetime spend</th><th>Tags</th></tr></thead>
            <tbody>
              {list.map((x) => (
                <tr key={x.id} className={x.id === sel ? 'sel' : ''} onClick={() => setSel(x.id)}>
                  <td>
                    <div className="person">
                      <span className="avatar sm" style={{ background: tierColor[x.tier] }}>{initials(x.name)}</span>
                      <div><strong>{x.name}</strong><span className="sub">{x.phone}</span></div>
                    </div>
                  </td>
                  <td><span className={'tier-tag ' + x.tier.toLowerCase()}>{x.tier}</span></td>
                  <td className="num">{x.visits}</td>
                  <td className="nowrap">{new Date(x.lastVisit + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</td>
                  <td className="num">{rupiah(x.spend)}</td>
                  <td className="tag-cell">{x.tags.map((t) => <span key={t} className="tag">{t}</span>)}</td>
                </tr>
              ))}
              {list.length === 0 && <tr><td colSpan={6} className="empty-note">No customers match. Try another segment or clear the search.</td></tr>}
            </tbody>
          </table>
        </section>
        <section className="panel profile-panel">
          <div className="profile-head">
            <span className="avatar lg" style={{ background: tierColor[c.tier] }}>{initials(c.name)}</span>
            <div className="grow">
              <h2>{c.name}</h2>
              <span className={'tier-tag ' + c.tier.toLowerCase()}>{c.tier}</span>
            </div>
            <button className="btn small wa"><MessageCircle size={14} /> WhatsApp</button>
          </div>
          <div className="mini-stats">
            <div><b>{c.points.toLocaleString('id-ID')}</b><span>points</span></div>
            <div><b>{c.visits}</b><span>visits</span></div>
            <div><b>{rupiah(Math.round(c.spend / c.visits))}</b><span>average ticket</span></div>
          </div>
          <dl className="kv">
            <div><dt>Birthday</dt><dd>{new Date(c.birthday).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}</dd></div>
            <div><dt>Phone</dt><dd>{c.phone}</dd></div>
          </dl>
          <h3>Client notes</h3>
          <p className="note">{c.notes || 'No notes yet.'}</p>
          <h3>Visit history</h3>
          {history.length === 0 && <p className="empty-note">No bookings in the demo data yet.</p>}
          <div className="history">
            {history.map((b) => {
              const svc = byId(services, b.serviceId)
              return (
                <div key={b.id} className="history-row">
                  <Thumb id={svc.id} name={svc.name} size={38} />
                  <div className="grow"><strong>{svc.name}</strong><span className="sub">{fmt(b.date)}, {byId(stylists, b.stylistId).name}</span></div>
                  <StatusBadge status={b.status} />
                </div>
              )
            })}
          </div>
        </section>
      </div>
    </div>
  )
}
