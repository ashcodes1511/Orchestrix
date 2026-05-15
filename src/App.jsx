import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Demo from './pages/Demo.jsx'
import LeadDetails from './pages/LeadDetails.jsx'
import SubmitForm from './pages/SubmitForm.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-[#09090f] noise">
      <Navbar />
      <main className="pt-16">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/lead/:id" element={<LeadDetails />} />
          <Route path="/submit" element={<SubmitForm />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  )
}
