import { useState } from 'react'
import { Check, Send, Zap } from 'lucide-react'
import { customers, promos } from '../data'
import { useStore } from '../store'
import { Modal } from './Calendar'

const segments = ['All customers', 'VIP', 'Lapsed 60d', 'Lapsed 90d', 'Bridal lead', 'New']

export function Marketing() {
  const { automations, toggleAutomation } = useStore()
  const [compose, setCompose] = useState(false)
  const [seg, setSeg] = useState('Lapsed 60d')
  const [msg, setMsg] = useState('Hi {name}, we miss you at Ayu Beauty! Enjoy 15% off your next visit this month with code COMEBACK15. Book here: ayu.link/book')
  const [sent, setSent] = useState(false)
  const reach = seg === 'All customers' ? customers.length : customers.filter((c) => c.tags.includes(seg)).length
  const driven = automations.reduce((s, a) => s + a.bookings, 0)

  return (
    <div className="page">
      <div className="page-head">
        <div><h1>Marketing</h1><p className="lede">Automations drove {driven} bookings in the last 30 days</p></div>
        <button className="btn" onClick={() => { setCompose(true); setSent(false) }}><Send size={15} /> New campaign</button>
      </div>

      <section className="panel flush">
        <div className="panel-head pad"><h2><Zap size={17} className="accent" /> Automations</h2><span className="sub">Set once, they run on their own</span></div>
        <table className="table">
          <thead><tr><th>Automation</th><th>When it sends</th><th>Channel</th><th className="num">Sent (30 days)</th><th className="num">Bookings driven</th><th>On</th></tr></thead>
          <tbody>
            {automations.map((a) => (
              <tr key={a.id} className={a.enabled ? '' : 'off'}>
                <td><strong>{a.name}</strong></td>
                <td className="sub-cell">{a.trigger}</td>
                <td><span className={'tag ch-' + a.channel.toLowerCase()}>{a.channel}</span></td>
                <td className="num">{a.sent}</td>
                <td className="num">{a.bookings ? <b>{a.bookings}</b> : <span className="sub inline">None yet</span>}</td>
                <td>
                  <button className={'toggle' + (a.enabled ? ' on' : '')} onClick={() => toggleAutomation(a.id)} role="switch" aria-checked={a.enabled} aria-label={a.name}><span /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className="grid-2">
        <section className="panel">
          <div className="panel-head"><h2>Active promos</h2></div>
          <div className="promo-list">
            {promos.map((p) => (
              <div key={p.id} className={'promo-c ' + p.tone}>
                <div><strong>{p.title}</strong><p>{p.text}</p></div>
                <span className="code">{p.code}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="panel">
          <div className="panel-head"><h2>Loyalty programme</h2><span className="sub">412 members</span></div>
          <dl className="kv">
            <div><dt>Earn rate</dt><dd>1 point per Rp 1.000</dd></div>
            <div><dt>Tiers</dt><dd>Silver from 0, Gold from 1.000, Platinum from 2.000 points</dd></div>
            <div><dt>Referral reward</dt><dd>200 points each</dd></div>
            <div><dt>Birthday reward</dt><dd>Rp 50.000 voucher</dd></div>
            <div><dt>Gold and Platinum</dt><dd>96 Gold, 31 Platinum</dd></div>
          </dl>
        </section>
      </div>

      {compose && (
        <Modal title="New WhatsApp campaign" onClose={() => setCompose(false)}>
          {sent ? (
            <div className="sent">
              <span className="paid-check sm"><Check size={22} strokeWidth={3} /></span>
              <p>Campaign scheduled for {reach} customers. Results will appear in Reports.</p>
              <button className="btn ghost" onClick={() => setCompose(false)}>Done</button>
            </div>
          ) : (
            <>
              <label className="field">Audience
                <select className="input" value={seg} onChange={(e) => setSeg(e.target.value)}>
                  {segments.map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>
              <p className="sub">{reach} customers in this segment</p>
              <label className="field">Message
                <textarea className="input" rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} />
              </label>
              <span className="field-label">Preview</span>
              <div className="wa"><p>{msg.replace('{name}', 'Kadek')}</p><span>10:24</span></div>
              <button className="btn" onClick={() => setSent(true)}><Send size={15} /> Send campaign</button>
            </>
          )}
        </Modal>
      )}
    </div>
  )
}
