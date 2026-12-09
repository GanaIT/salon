import { useState } from 'react'
import { Link, NavLink, Route, Routes } from 'react-router-dom'
import {
  BarChart3, Boxes, CalendarDays, CreditCard, LayoutDashboard, Megaphone, Menu, Scissors, Search, Smartphone, UserCog, Users,
} from 'lucide-react'
import { Dashboard } from './Dashboard'
import { Calendar } from './Calendar'
import { Checkout } from './Checkout'
import { Customers } from './Customers'
import { ServicesPage, Staff, Inventory } from './Catalog'
import { Marketing } from './Marketing'
import { Reports } from './Reports'
import './admin.css'

const groups = [
  {
    label: 'Today',
    items: [
      { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
      { to: '/admin/calendar', label: 'Calendar', icon: CalendarDays },
      { to: '/admin/checkout', label: 'Checkout', icon: CreditCard },
    ],
  },
  {
    label: 'Clients',
    items: [
      { to: '/admin/customers', label: 'Customers', icon: Users },
      { to: '/admin/marketing', label: 'Marketing', icon: Megaphone },
    ],
  },
  {
    label: 'Salon',
    items: [
      { to: '/admin/services', label: 'Services', icon: Scissors },
      { to: '/admin/staff', label: 'Staff', icon: UserCog },
      { to: '/admin/inventory', label: 'Inventory', icon: Boxes },
      { to: '/admin/reports', label: 'Reports', icon: BarChart3 },
    ],
  },
]

export default function AdminApp() {
  const [open, setOpen] = useState(false)
  return (
    <div className={'ax admin' + (open ? ' nav-open' : '')}>
      <aside className="sidebar" onClick={() => setOpen(false)}>
        <Link to="/" className="brand">
          <span className="brand-a">A</span>
          <span>Ayu Beauty Studio<small>Seminyak</small></span>
        </Link>
        <nav>
          {groups.map((g) => (
            <div key={g.label} className="nav-group">
              <span className="nav-label">{g.label}</span>
              {g.items.map((n) => (
                <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
                  <n.icon size={17} strokeWidth={1.8} /> {n.label}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <div className="sidebar-foot">
          <span className="avatar sm" style={{ background: '#b23f63' }}>WK</span>
          <div><strong>Wayan Kartini</strong><span>Owner</span></div>
        </div>
      </aside>
      {open && <div className="scrim" onClick={() => setOpen(false)} />}
      <div className="admin-main">
        <header className="topbar">
          <button className="ghost-icon mobile-only" onClick={() => setOpen(!open)} aria-label="Open menu"><Menu size={20} /></button>
          <label className="search">
            <Search size={16} />
            <input placeholder="Search customers or bookings" />
          </label>
          <Link to="/app" className="top-link"><Smartphone size={15} /> Customer app</Link>
        </header>
        <main className="admin-content">
          <Routes>
            <Route index element={<Dashboard />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="customers" element={<Customers />} />
            <Route path="marketing" element={<Marketing />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="staff" element={<Staff />} />
            <Route path="inventory" element={<Inventory />} />
            <Route path="reports" element={<Reports />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
