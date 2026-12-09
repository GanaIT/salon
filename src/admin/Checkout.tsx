import { useState } from 'react'
import { Check, Minus, Plus } from 'lucide-react'
import { byId, customers, products, rupiah, services, type Category } from '../data'
import { productImg, serviceImg } from '../images'

type Line = { id: string; name: string; price: number; qty: number }
const cats: (Category | 'Retail')[] = ['Hair', 'Nails', 'Face', 'Spa', 'Lashes & Brows', 'Bridal', 'Retail']

export function Checkout() {
  const [customerId, setCustomerId] = useState('c1')
  const [lines, setLines] = useState<Line[]>([{ id: 's2', name: 'Root Touch-up Colour', price: 350000, qty: 1 }])
  const [usePoints, setUsePoints] = useState(false)
  const [voucher, setVoucher] = useState('')
  const [method, setMethod] = useState('QRIS')
  const [paid, setPaid] = useState(false)
  const [cat, setCat] = useState<Category | 'Retail' | 'All'>('All')
  const cust = byId(customers, customerId)

  const add = (id: string, name: string, price: number) =>
    setLines((ls) => (ls.find((l) => l.id === id) ? ls.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l)) : [...ls, { id, name, price, qty: 1 }]))
  const qty = (id: string, d: number) => setLines((ls) => ls.map((l) => (l.id === id ? { ...l, qty: l.qty + d } : l)).filter((l) => l.qty > 0))

  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0)
  const voucherOff = voucher.toUpperCase() === 'GLOW20' ? Math.round(subtotal * 0.2) : 0
  const pointsOff = usePoints ? Math.min(50000, subtotal - voucherOff) : 0
  const total = subtotal - voucherOff - pointsOff

  const items = [
    ...services.filter((s) => cat === 'All' || s.category === cat).map((s) => ({ id: s.id, name: s.name, price: s.price, img: serviceImg[s.id], sub: `${s.duration} min` })),
    ...(cat === 'All' || cat === 'Retail'
      ? products.filter((p) => p.type === 'Retail').map((p) => ({ id: p.id, name: p.name, price: p.price, img: productImg[p.id], sub: `${p.stock} in stock` }))
      : []),
  ]

  if (paid) {
    return (
      <div className="page paid">
        <div className="paid-check"><Check size={34} strokeWidth={3} /></div>
        <h1>Paid {rupiah(total)}</h1>
        <p className="lede">Receipt sent to {cust.name} on WhatsApp. {Math.floor(total / 1000)} points added to their account.</p>
        <button className="btn" onClick={() => { setPaid(false); setLines([]); setVoucher(''); setUsePoints(false) }}>Start a new sale</button>
      </div>
    )
  }

  return (
    <div className="page">
      <div className="page-head"><h1>Checkout</h1></div>
      <div className="pos">
        <section className="panel">
          <div className="chips">
            {(['All', ...cats] as const).map((c) => (
              <button key={c} className={'chip' + (cat === c ? ' on' : '')} onClick={() => setCat(c)} aria-pressed={cat === c}>{c}</button>
            ))}
          </div>
          <div className="tiles">
            {items.map((it) => {
              const inBill = lines.find((l) => l.id === it.id)
              return (
                <button key={it.id} className={'tile' + (inBill ? ' in' : '')} onClick={() => add(it.id, it.name, it.price)}>
                  {it.img ? <img src={it.img} alt="" /> : <span className="tile-blank">{it.name[0]}</span>}
                  {inBill && <span className="tile-qty">{inBill.qty}</span>}
                  <strong>{it.name}</strong>
                  <span className="tile-meta"><span>{it.sub}</span><b>{rupiah(it.price)}</b></span>
                </button>
              )
            })}
          </div>
        </section>

        <section className="panel receipt">
          <label className="field">Customer
            <select className="input" value={customerId} onChange={(e) => setCustomerId(e.target.value)}>
              {customers.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.tier})</option>)}
            </select>
          </label>
          <div className="bill">
            {lines.length === 0 && <p className="empty-note">Tap a service or product to add it to the bill.</p>}
            {lines.map((l) => (
              <div key={l.id} className="bill-line">
                <div className="grow"><strong>{l.name}</strong><span className="sub">{rupiah(l.price)}</span></div>
                <div className="stepper">
                  <button onClick={() => qty(l.id, -1)} aria-label={`Remove one ${l.name}`}><Minus size={14} /></button>
                  <span>{l.qty}</span>
                  <button onClick={() => qty(l.id, 1)} aria-label={`Add one ${l.name}`}><Plus size={14} /></button>
                </div>
              </div>
            ))}
          </div>
          <input className="input" placeholder="Voucher code (try GLOW20)" value={voucher} onChange={(e) => setVoucher(e.target.value)} />
          <label className="check">
            <input type="checkbox" checked={usePoints} onChange={(e) => setUsePoints(e.target.checked)} />
            Use 500 points for Rp 50.000 off <span className="sub">{cust.points.toLocaleString('id-ID')} available</span>
          </label>
          <div className="totals">
            <div><span>Subtotal</span><span>{rupiah(subtotal)}</span></div>
            {voucherOff > 0 && <div className="disc"><span>Voucher GLOW20</span><span>−{rupiah(voucherOff)}</span></div>}
            {pointsOff > 0 && <div className="disc"><span>Points</span><span>−{rupiah(pointsOff)}</span></div>}
            <div className="grand"><span>Total</span><span>{rupiah(total)}</span></div>
          </div>
          <span className="field-label">Payment method</span>
          <div className="seg">
            {['Cash', 'QRIS', 'Card', 'E-wallet', 'Transfer'].map((m) => (
              <button key={m} className={method === m ? 'on' : ''} onClick={() => setMethod(m)} aria-pressed={method === m}>{m}</button>
            ))}
          </div>
          <button className="btn block" disabled={lines.length === 0} onClick={() => setPaid(true)}>Charge {rupiah(total)}</button>
        </section>
      </div>
    </div>
  )
}
