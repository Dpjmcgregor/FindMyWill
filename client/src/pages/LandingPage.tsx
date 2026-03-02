import { Link } from 'react-router-dom';
import { StepCard } from '../components/StepCard';

export function LandingPage() {
  void fetch('/api/analytics', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ event: 'page_view', page: 'landing' }) });

  return (
    <main className="container">
      <section className="hero">
        <h1>Find My Will</h1>
        <p>When someone dies, families often do not know where the will is stored. We help you run a structured search and provide a written report in 7 days.</p>
        <div className="promise">
          <strong>Our 7-day promise:</strong> We complete our defined checks and send you a written Search Report within 7 days. If we cannot locate a will from those checks, we report that it was <em>not located</em>, what was checked, and likely next steps. Third parties may still reply after day 7.
        </div>
        <div className="cta-row">
          <Link className="btn" to="/start">Start a Will Search</Link>
          <a className="btn btn-secondary" href="mailto:hello@findmywill.local">Talk to us</a>
        </div>
      </section>

      <section>
        <h2>How it works</h2>
        <div className="grid">
          <StepCard title="1) Share key details">Tell us who you are searching for, where they lived, and any organisations they may have used.</StepCard>
          <StepCard title="2) We run a standard playbook">We check known solicitors, will writers, storage providers, and relevant paperwork clues.</StepCard>
          <StepCard title="3) Updates and secure handling">Your case is tracked with a 7-day clock, secure file handling, and restricted staff access.</StepCard>
          <StepCard title="4) You receive a clear report">You get a PDF report showing what was checked, what was found, and next steps in plain English.</StepCard>
        </div>
      </section>

      <section className="trust">
        <h2>Why families choose us</h2>
        <ul>
          <li>Privacy-first process with encryption in transit and role-limited access.</li>
          <li>Soft-touch outreach templates for firms and storage providers.</li>
          <li>Clear wording: this is a search and reporting service, not legal advice.</li>
          <li>Outcome certainty about process, not certainty about third-party replies.</li>
        </ul>
      </section>
    </main>
  );
}
