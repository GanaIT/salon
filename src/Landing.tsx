import { Link } from 'react-router-dom'
import { LayoutDashboard, RotateCcw, Smartphone, Sparkles } from 'lucide-react'
import { useStore } from './store'

export default function Landing() {
  const { reset } = useStore()
  return (
    <div className="landing">
      <div className="landing-inner">
        <div className="brand-mark big">
          <Sparkles size={28} />
        </div>
        <h1>Ayu Beauty Studio</h1>
        <p className="lead">
          Clickable prototype of the salon platform. Book an appointment in the customer app and you'll see it on
          the admin calendar.
        </p>
        <div className="landing-cards">
          <Link to="/app" className="landing-card">
            <Smartphone size={28} />
            <h3>Customer app</h3>
            <p>Browse services, book a stylist, collect points, redeem rewards, refer friends.</p>
            <span className="link-arrow">Open customer app →</span>
          </Link>
          <Link to="/admin" className="landing-card">
            <LayoutDashboard size={28} />
            <h3>Admin panel</h3>
            <p>Dashboard, calendar, POS checkout, customers, staff, marketing automations, stock, reports.</p>
            <span className="link-arrow">Open admin panel →</span>
          </Link>
        </div>
        <button className="btn ghost small" onClick={reset}>
          <RotateCcw size={14} /> Reset demo data
        </button>
        <p className="muted tiny">Prototype only. All names and data are fictional; nothing is sent anywhere.</p>
      </div>
    </div>
  )
}
