// lang.db tables (BACKEND_STRUCTURE › Data model), migrated with PRAGMA user_version.
// Add a migration by appending to MIGRATIONS; never edit one that has shipped.
import type { Db } from './db';

const V1 = `
CREATE TABLE keys (
  id INTEGER PRIMARY KEY,
  hash TEXT NOT NULL UNIQUE CHECK (length(hash) = 64),
  kind TEXT NOT NULL CHECK (kind IN ('drop')),
  name TEXT NOT NULL,
  paired_at INTEGER NOT NULL
);
CREATE TABLE schedules (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 30),
  days INTEGER NOT NULL CHECK (days BETWEEN 1 AND 127),
  start_min INTEGER NOT NULL CHECK (start_min BETWEEN 0 AND 1439),
  end_min INTEGER NOT NULL CHECK (end_min BETWEEN 0 AND 1439 AND end_min <> start_min),
  enabled INTEGER NOT NULL DEFAULT 1 CHECK (enabled IN (0, 1)),
  skip_until INTEGER
);
CREATE TABLE blocks (
  id INTEGER PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('session', 'schedule')),
  schedule_id INTEGER REFERENCES schedules (id) ON DELETE SET NULL,
  started_at INTEGER NOT NULL,
  planned_end_at INTEGER,
  ended_at INTEGER,
  ended_by TEXT CHECK (ended_by IN ('key', 'code', 'time', 'emergency', 'screen_time_off')),
  CHECK ((ended_at IS NULL) = (ended_by IS NULL))
);
CREATE INDEX blocks_by_time ON blocks (started_at, ended_at);
CREATE TABLE emergency_uses (
  id INTEGER PRIMARY KEY,
  used_at INTEGER NOT NULL,
  block_id INTEGER REFERENCES blocks (id) ON DELETE SET NULL
);
CREATE TABLE goal_changes (
  id INTEGER PRIMARY KEY,
  changed_at INTEGER NOT NULL,
  goal_min INTEGER NOT NULL CHECK (goal_min BETWEEN 60 AND 480 AND goal_min % 60 = 0)
);
CREATE TABLE settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  mode TEXT NOT NULL DEFAULT 'toi' CHECK (mode IN ('toi', 'nha')),
  setup_done_at INTEGER,
  streak_broken_at INTEGER,
  list_apps INTEGER NOT NULL DEFAULT 0,
  list_categories INTEGER NOT NULL DEFAULT 0,
  list_websites INTEGER NOT NULL DEFAULT 0
);
INSERT INTO settings (id) VALUES (1);
`;

const MIGRATIONS: readonly string[] = [V1];

export const SCHEMA_VERSION = MIGRATIONS.length;

/** 0 for a lang.db that was just made (a new install), else the version it was migrated to. */
export async function schemaVersion(db: Db): Promise<number> {
  const row = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version', []);
  return row?.user_version ?? 0;
}

export async function migrate(db: Db): Promise<void> {
  const from = await schemaVersion(db);
  if (from > SCHEMA_VERSION) {
    throw new Error(`lang.db is at version ${from}, newer than this app's ${SCHEMA_VERSION}`);
  }
  for (let v = from; v < SCHEMA_VERSION; v++) {
    await db.withTransactionAsync(async () => {
      await db.execAsync(MIGRATIONS[v]!);
      await db.execAsync(`PRAGMA user_version = ${v + 1}`);
    });
  }
}
