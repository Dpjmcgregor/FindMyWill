import { Link, Route, Routes } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { IntakeWizard } from './pages/IntakeWizard';
import { AdminDashboard } from './pages/AdminDashboard';

export function App() {
  return (
    <div>
      <header className="top-nav">
        <Link to="/" className="logo">Find My Will</Link>
        <nav>
          <Link to="/start">Start a Will Search</Link>
          <a href="mailto:hello@findmywill.local" onClick={() => fetch('/api/analytics', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ event: 'lead_contact_clicked' }) })}>Talk to us</a>
          <Link to="/admin">Admin</Link>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/start" element={<IntakeWizard />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </div>
  );
}
