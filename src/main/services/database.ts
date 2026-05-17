import Database from 'better-sqlite3';
import * as path from 'path';
import { app } from 'electron';

export interface Record {
  id?: number;
  fileName: string;
  hash: string;
  blockchain: string;
  transactionId: string;
  timestamp: string;
  fileSize: number;
  metadata?: string;
}

export class DatabaseService {
  private db: Database.Database;

  constructor() {
    const dbPath = path.join(app.getPath('userData'), 'tawtheeq.db');
    this.db = new Database(dbPath);
    this.initializeSchema();
  }

  initializeSchema(): void {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS records (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        fileName TEXT NOT NULL,
        hash TEXT NOT NULL,
        blockchain TEXT NOT NULL,
        transactionId TEXT NOT NULL,
        timestamp TEXT NOT NULL,
        fileSize INTEGER NOT NULL,
        metadata TEXT,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
  }

  saveRecord(record: Record): number {
    const stmt = this.db.prepare(`
      INSERT INTO records (fileName, hash, blockchain, transactionId, timestamp, fileSize, metadata)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    
    const result = stmt.run(
      record.fileName,
      record.hash,
      record.blockchain,
      record.transactionId,
      record.timestamp,
      record.fileSize,
      record.metadata ? JSON.stringify(record.metadata) : null
    );
    
    return result.lastInsertRowid as number;
  }

  getAllRecords(): Record[] {
    const stmt = this.db.prepare('SELECT * FROM records ORDER BY createdAt DESC');
    const records = stmt.all() as any[];
    
    return records.map(record => ({
      ...record,
      metadata: record.metadata ? JSON.parse(record.metadata) : null
    }));
  }

  getRecordById(id: number): Record | null {
    const stmt = this.db.prepare('SELECT * FROM records WHERE id = ?');
    const record = stmt.get(id) as any;
    
    if (!record) return null;
    
    return {
      ...record,
      metadata: record.metadata ? JSON.parse(record.metadata) : null
    };
  }

  deleteRecord(id: number): boolean {
    const stmt = this.db.prepare('DELETE FROM records WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  }

  close(): void {
    this.db.close();
  }
}

// Singleton instance
let dbInstance: DatabaseService | null = null;

export function getDatabase(): DatabaseService {
  if (!dbInstance) {
    dbInstance = new DatabaseService();
  }
  return dbInstance;
}
