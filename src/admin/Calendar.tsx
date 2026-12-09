import { useState } from 'react'
import { ChevronLeft, ChevronRight, Plus, X } from 'lucide-react'
import { TODAY, byId, customers, iso, services, stylists, timeSlots, type BookingStatus } from '../data'
import { useStore } from '../store'
import { StatusBadge, Thumb } from './ui'

const statuses: BookingStatus[] = ['Booked', 'Confirmed', 'Checked in', 'Completed', 'No-show', 'Cancelled']

export function Calendar() {
  const { bookings, setStatus, addBooking } = useStore()
  const [date, setDate] = useState(TODAY)
  const [selected, setSelected] = useState<string | null>(null)
  const [newSlot, setNewSlot] = useState<{ stylistId: string; time: string } | null>(null)

  const shift = (n: number) => {
    const d = new Date(date + 'T00:00')
    d.setDate(d.getDate() + n)
    setDate(iso(d))
  }
  const day = bookings.filter((b) => b.date === date && b.status !== 'Cancelled')
  const sel = selected ? bookings.find((b) => b.id === selected) : null
  const nowHour = String(new Date().getHours()).padStart(2, '0') + ':00'

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Calendar</h1>
          <p className="lede">Click an empty slot to add a walk-in or phone booking. Click a booking to update it.</p>
        </div>
        <div className="day-nav">
          <button className="ghost-icon" onClick={() => shift(-1)} aria-label="Previous day"><ChevronLeft size={18} /></button>
          <strong>{new Date(date + 'T00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' })}</strong>
          <button className="ghost-icon" onClick={() => shift(1)} aria-label="Next day"><ChevronRight size={18} /></button>
          <button className="btn ghost small" onClick={() => setDate(TODAY)} disabled={date === TODAY}>Today</button>
        </div>
      </div>

      <div className="cal" style={{ gridTemplateColumns: `68px repeat(${stylists.length}, minmax(170px, 1fr))` }}>
        <div className="cal-h corner" />
        {stylists.map((s) => (
          <div key={s.id} className="cal-h">
            <span className="avatar sm" style={{ background: s.color }}>{s.initials}</span>
            <div><strong>{s.name}</strong><span className="sub">{s.role}</span></div>
          </div>
        ))}
        {timeSlots.map((t) => (
          <Row key={t} t={t} now={date === TODAY && t === nowHour}>
            {stylists.map((s) => {
              const b = day.find((x) => x.stylistId === s.id && x.time === t)
              if (b) {
                const svc = byId(services, b.serviceId)
                return (
                  <button key={s.id} className={'cal-cell booked ' + b.status.toLowerCase().replace(' ', '-')} style={{ ['--c' as string]: s.color }} onClick={() => setSelected(b.id)}>
                    <Thumb id={svc.id} name={svc.name} size={34} />
                    <span className="grow">
                      <strong>{byId(customers, b.customerId).name}</strong>
                      <span className="sub">{svc.name}</span>
                      <StatusBadge status={b.status} />
                    </span>
                  </button>
                )
              }
              return (
                <button key={s.id} className="cal-cell empty" onClick={() => setNewSlot({ stylistId: s.id, time: t })} aria-label={`Add booking with ${s.name} at ${t}`}>
                  <Plus size={16} />
                </button>
              )
            })}
          </Row>
        ))}
      </div>

      {sel && (() => {
        const c = byId(customers, sel.customerId)
        const svc = byId(services, sel.serviceId)
        return (
          <Modal onClose={() => setSelected(null)} title={c.name}>
            <div className="modal-svc">
              <Thumb id={svc.id} name={svc.name} size={64} />
              <div>
                <strong>{svc.name}</strong>
                <span className="sub">with {byId(stylists, sel.stylistId).name}</span>
                <span className="sub">{new Date(sel.date + 'T00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })} at {sel.time}, {svc.duration} min</span>
              </div>
            </div>
            <dl className="kv">
              <div><dt>Phone</dt><dd>{c.phone}</dd></div>
              {sel.note && <div><dt>Booking note</dt><dd>{sel.note}</dd></div>}
              <div><dt>Client notes</dt><dd>{c.notes || 'None yet'}</dd></div>
            </dl>
            <span className="field-label">Status</span>
            <div className="seg">
              {statuses.map((s) => (
                <button key={s} className={sel.status === s ? 'on' : ''} onClick={() => setStatus(sel.id, s)} aria-pressed={sel.status === s}>{s}</button>
              ))}
            </div>
          </Modal>
        )
      })()}

      {newSlot && (
        <NewBooking
          slot={newSlot}
          onClose={() => setNewSlot(null)}
          onSave={(customerId, serviceId) => {
            addBooking({ customerId, serviceId, stylistId: newSlot.stylistId, date, time: newSlot.time })
            setNewSlot(null)
          }}
        />
      )}
    </div>
  )
}

function Row({ t, now, children }: { t: string; now: boolean; children: React.ReactNode }) {
  return (
    <>
      <div className={'cal-time' + (now ? ' now' : '')}>{t}</div>
      {children}
    </>
  )
}

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" role="dialog" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <div className="modal-head"><h2>{title}</h2><button className="ghost-icon" onClick={onClose} aria-label="Close"><X size={18} /></button></div>
        {children}
      </div>
    </div>
  )
}

function NewBooking({ slot, onClose, onSave }: { slot: { stylistId: string; time: string }; onClose: () => void; onSave: (c: string, s: string) => void }) {
  const st = byId(stylists, slot.stylistId)
  const able = services.filter((s) => st.specialties.includes(s.category))
  const [c, setC] = useState(customers[0].id)
  const [s, setS] = useState(able[0].id)
  return (
    <Modal title="New booking" onClose={onClose}>
      <p className="sub">With {st.name} at {slot.time}</p>
      <label className="field">Customer
        <select className="input" value={c} onChange={(e) => setC(e.target.value)}>
          {customers.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
        </select>
      </label>
      <span className="field-label">Service</span>
      <div className="pick-grid">
        {able.map((x) => (
          <button key={x.id} className={'pick' + (s === x.id ? ' on' : '')} onClick={() => setS(x.id)} aria-pressed={s === x.id}>
            <Thumb id={x.id} name={x.name} size={36} />
            <span><strong>{x.name}</strong><span className="sub">{x.duration} min</span></span>
          </button>
        ))}
      </div>
      <button className="btn" onClick={() => onSave(c, s)}>Save booking</button>
    </Modal>
  )
}
