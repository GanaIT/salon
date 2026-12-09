import { Navigate, Route, Routes } from 'react-router-dom'
import Landing from './Landing'
import CustomerApp from './customer/CustomerApp'
import AdminApp from './admin/AdminApp'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/app/*" element={<CustomerApp />} />
      <Route path="/admin/*" element={<AdminApp />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
