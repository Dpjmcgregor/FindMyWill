import { db } from './db.js';

const count = db.prepare('SELECT COUNT(*) as count FROM cases').get() as { count: number };
if (!count.count) {
  db.prepare(`INSERT INTO cases (reference,relationship,deceasedName,previousNames,dobYear,addressArea,dateOfDeath,region,knownOrgs,possibleStorage,consent,deliveryEmail,paymentPreference,status,notes,createdAt,deadlineAt)
  VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).run(
    'FMW-2026-10001','Executor','Margaret Evans','Peggy Evans','1948','Cardiff','2025-12-01','South Wales','Evans & Co Solicitors; Barclays','Home safe and filing cabinet',1,'family@example.com','request_invoice','in_progress','Awaiting outreach replies',new Date().toISOString(),new Date(Date.now()+5*86400000).toISOString()
  );
}
console.log('Seed complete');
