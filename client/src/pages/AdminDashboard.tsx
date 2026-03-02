import { useEffect, useState } from 'react';

type Case = {
  id: number;
  reference: string;
  deceasedName: string;
  status: string;
  deadlineAt: string;
  createdAt: string;
  notes: string;
};

export function AdminDashboard() {
  const [token, setToken] = useState('');
  const [user, setUser] = useState('admin');
  const [pass, setPass] = useState('password');
  const [cases, setCases] = useState<Case[]>([]);

  async function load() {
    const res = await fetch('/api/admin/cases', { headers: { Authorization: `Basic ${btoa(`${user}:${pass}`)}` } });
    if (!res.ok) return;
    const data = await res.json();
    setCases(data);
    setToken('ok');
  }

  useEffect(() => {
    if (token) load();
  }, [token]);

  async function generateReport(id: number) {
    await fetch(`/api/admin/cases/${id}/report`, { method: 'POST', headers: { Authorization: `Basic ${btoa(`${user}:${pass}`)}` } });
    await load();
  }

  return (
    <main className="container">
      <h1>Admin dashboard</h1>
      {!token ? (
        <div className="card">
          <h2>Sign in</h2>
          <label>Username<input value={user} onChange={(e) => setUser(e.target.value)} /></label>
          <label>Password<input type="password" value={pass} onChange={(e) => setPass(e.target.value)} /></label>
          <button className="btn" onClick={load}>Login</button>
        </div>
      ) : (
        <div className="grid">
          {cases.map((item) => (
            <article key={item.id} className="card">
              <h3>{item.reference} — {item.deceasedName}</h3>
              <p>Status: <strong>{item.status}</strong></p>
              <p>Deadline: {new Date(item.deadlineAt).toLocaleString()}</p>
              <p>Notes: {item.notes || 'No notes yet.'}</p>
              <button onClick={() => generateReport(item.id)}>Generate Search Report</button>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
