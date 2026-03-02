import express from 'express';
import cors from 'cors';
import { db } from './db.js';
import { buildReport } from './report.js';

const app = express();
app.use(cors());
app.use(express.json());

const adminUser = process.env.ADMIN_USER || 'admin';
const adminPass = process.env.ADMIN_PASS || 'password';

function auth(req: express.Request, res: express.Response, next: express.NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Basic ')) return res.status(401).json({ message: 'Unauthorized' });
  const [u, p] = Buffer.from(header.slice(6), 'base64').toString().split(':');
  if (u !== adminUser || p !== adminPass) return res.status(401).json({ message: 'Unauthorized' });
  next();
}

app.post('/api/analytics', (req, res) => {
  const { event, ...payload } = req.body;
  db.prepare('INSERT INTO analytics (event,payload,createdAt) VALUES (?,?,?)').run(event, JSON.stringify(payload), new Date().toISOString());
  console.log('analytics stub', event, payload);
  res.json({ ok: true });
});

app.post('/api/cases', (req, res) => {
  const now = new Date();
  const deadline = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const reference = `FMW-${now.getFullYear()}-${Math.floor(Math.random() * 100000)}`;
  const stmt = db.prepare(`INSERT INTO cases (reference,relationship,deceasedName,previousNames,dobYear,addressArea,dateOfDeath,region,knownOrgs,possibleStorage,consent,deliveryEmail,paymentPreference,status,notes,createdAt,deadlineAt)
    VALUES (@reference,@relationship,@deceasedName,@previousNames,@dobYear,@addressArea,@dateOfDeath,@region,@knownOrgs,@possibleStorage,@consent,@deliveryEmail,@paymentPreference,@status,@notes,@createdAt,@deadlineAt)`);
  stmt.run({ ...req.body, reference, consent: req.body.consent ? 1 : 0, status: 'in_progress', notes: 'Case opened, playbook started.', createdAt: now.toISOString(), deadlineAt: deadline.toISOString() });
  db.prepare('INSERT INTO timelines (caseId,event,createdAt) VALUES ((SELECT id FROM cases WHERE reference=?),?,?)').run(reference, 'Case created from intake wizard', now.toISOString());
  console.log('email stub', `Case ${reference} created for ${req.body.deliveryEmail}`);
  db.prepare('INSERT INTO analytics (event,payload,createdAt) VALUES (?,?,?)').run('case_created', JSON.stringify({ reference }), now.toISOString());
  res.json({ reference });
});

app.get('/api/admin/cases', auth, (_req, res) => {
  const rows = db.prepare('SELECT * FROM cases ORDER BY createdAt DESC').all();
  res.json(rows);
});

app.post('/api/admin/cases/:id/report', auth, (req, res) => {
  const row = db.prepare('SELECT * FROM cases WHERE id=?').get(req.params.id);
  if (!row) return res.status(404).json({ message: 'Not found' });
  const reportPath = buildReport(row);
  db.prepare('UPDATE cases SET notes=?, status=? WHERE id=?').run(`Report generated at ${reportPath}`, row.status === 'located' ? 'located' : 'not_located', req.params.id);
  db.prepare('INSERT INTO analytics (event,payload,createdAt) VALUES (?,?,?)').run('report_generated', JSON.stringify({ caseId: req.params.id }), new Date().toISOString());
  res.json({ reportPath });
});

app.listen(4000, () => console.log('API listening on 4000'));
