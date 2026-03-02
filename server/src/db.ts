import Database from 'better-sqlite3';

export const db = new Database('server/findmywill.db');

db.exec(`
CREATE TABLE IF NOT EXISTS cases (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  reference TEXT UNIQUE,
  relationship TEXT,
  deceasedName TEXT,
  previousNames TEXT,
  dobYear TEXT,
  addressArea TEXT,
  dateOfDeath TEXT,
  region TEXT,
  knownOrgs TEXT,
  possibleStorage TEXT,
  consent INTEGER,
  deliveryEmail TEXT,
  paymentPreference TEXT,
  status TEXT,
  notes TEXT,
  createdAt TEXT,
  deadlineAt TEXT
);
CREATE TABLE IF NOT EXISTS timelines (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  caseId INTEGER,
  event TEXT,
  createdAt TEXT
);
CREATE TABLE IF NOT EXISTS analytics (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  event TEXT,
  payload TEXT,
  createdAt TEXT
);
`);
