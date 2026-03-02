import { FormEvent, useState } from 'react';

type IntakeData = {
  relationship: string;
  deceasedName: string;
  previousNames: string;
  dobYear?: string;
  addressArea: string;
  dateOfDeath?: string;
  region: string;
  knownOrgs: string;
  possibleStorage: string;
  consent: boolean;
  deliveryEmail: string;
  paymentPreference: string;
};

const initialData: IntakeData = {
  relationship: '',
  deceasedName: '',
  previousNames: '',
  dobYear: '',
  addressArea: '',
  dateOfDeath: '',
  region: '',
  knownOrgs: '',
  possibleStorage: '',
  consent: false,
  deliveryEmail: '',
  paymentPreference: 'request_invoice'
};

export function IntakeWizard() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<IntakeData>(initialData);
  const [status, setStatus] = useState('');

  const update = (key: keyof IntakeData, value: string | boolean) => setForm((old) => ({ ...old, [key]: value }));

  async function submit(e: FormEvent) {
    e.preventDefault();
    setStatus('Submitting...');
    await fetch('/api/analytics', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ event: 'intake_completed' }) });
    const res = await fetch('/api/cases', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    const payload = await res.json();
    setStatus(`Case created: ${payload.reference}. We may contact you if we need extra evidence.`);
    setForm(initialData);
    setStep(1);
  }

  return (
    <main className="container">
      <h1>Start a Will Search</h1>
      <p className="muted">Please share what you know. Optional fields can be left blank.</p>
      <div className="steps">Step {step} of 4</div>
      <form className="card" onSubmit={submit}>
        {step === 1 && (
          <>
            <label>Relationship to the person
              <input required value={form.relationship} onChange={(e) => update('relationship', e.target.value)} />
            </label>
            <label>Full name(s)
              <input required value={form.deceasedName} onChange={(e) => update('deceasedName', e.target.value)} />
            </label>
            <label>Previous names (optional)
              <input value={form.previousNames} onChange={(e) => update('previousNames', e.target.value)} />
            </label>
            <button type="button" className="btn" onClick={() => { fetch('/api/analytics', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ event: 'intake_started' }) }); setStep(2); }}>Continue</button>
          </>
        )}
        {step === 2 && (
          <>
            <label>Approximate year of birth (optional)
              <input value={form.dobYear} onChange={(e) => update('dobYear', e.target.value)} />
            </label>
            <label>Last known address area
              <input required value={form.addressArea} onChange={(e) => update('addressArea', e.target.value)} />
            </label>
            <label>Date of death (optional)
              <input type="date" value={form.dateOfDeath} onChange={(e) => update('dateOfDeath', e.target.value)} />
            </label>
            <label>Region they lived in (England/Wales)
              <input required value={form.region} onChange={(e) => update('region', e.target.value)} />
            </label>
            <div className="row"><button type="button" onClick={() => setStep(1)}>Back</button><button type="button" className="btn" onClick={() => setStep(3)}>Continue</button></div>
          </>
        )}
        {step === 3 && (
          <>
            <label>Known solicitors, banks, employers, insurers
              <textarea value={form.knownOrgs} onChange={(e) => update('knownOrgs', e.target.value)} />
            </label>
            <label>Likely storage locations (home safe, online provider, etc.)
              <textarea value={form.possibleStorage} onChange={(e) => update('possibleStorage', e.target.value)} />
            </label>
            <p className="muted">Uploads are optional in MVP and can be requested securely by email.</p>
            <div className="row"><button type="button" onClick={() => setStep(2)}>Back</button><button type="button" className="btn" onClick={() => setStep(4)}>Continue</button></div>
          </>
        )}
        {step === 4 && (
          <>
            <label>Email for report delivery
              <input type="email" required value={form.deliveryEmail} onChange={(e) => update('deliveryEmail', e.target.value)} />
            </label>
            <label>Payment option
              <select value={form.paymentPreference} onChange={(e) => { fetch('/api/analytics', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ event: 'payment_started' }) }); update('paymentPreference', e.target.value); }}>
                <option value="request_invoice">Request invoice</option>
                <option value="pay_later">Pay later</option>
              </select>
            </label>
            <label className="checkbox"><input type="checkbox" checked={form.consent} required onChange={(e) => update('consent', e.target.checked)} />I confirm I have authority to request this search, and details are accurate to the best of my knowledge.</label>
            <p className="muted">By submitting you agree to GDPR processing for will-search operations. This service is not legal advice.</p>
            <div className="row"><button type="button" onClick={() => setStep(3)}>Back</button><button className="btn" type="submit">Submit case</button></div>
          </>
        )}
      </form>
      {status && <p>{status}</p>}
    </main>
  );
}
