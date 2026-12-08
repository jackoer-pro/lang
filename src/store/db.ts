// The store's only view of SQLite. expo-sqlite's database fits it on the phone (open.ts checks
// that at compile time); tests use testing/nodeDb.ts over Node's built-in SQLite, so the rules
// run against a real database without the phone.
export type Bind = string | number | null;

export interface Db {
  execAsync(sql: string): Promise<void>;
  runAsync(sql: string, params: Bind[]): Promise<{ lastInsertRowId: number; changes: number }>;
  getFirstAsync<T>(sql: string, params: Bind[]): Promise<T | null>;
  getAllAsync<T>(sql: string, params: Bind[]): Promise<T[]>;
  withTransactionAsync(task: () => Promise<void>): Promise<void>;
}
