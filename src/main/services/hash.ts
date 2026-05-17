import * as crypto from 'crypto';
import * as fs from 'fs';

export interface HashResult {
  hash: string;
  fileSize: number;
  fileName: string;
  algorithm: string;
}

export async function hashFile(filePath: string): Promise<HashResult> {
  return new Promise((resolve, reject) => {
    const hash = crypto.createHash('sha256');
    const stream = fs.createReadStream(filePath);
    const fileName = filePath.split('/').pop() || filePath.split('\\').pop() || 'unknown';
    
    stream.on('data', (data) => {
      hash.update(data);
    });

    stream.on('end', () => {
      const stats = fs.statSync(filePath);
      resolve({
        hash: hash.digest('hex'),
        fileSize: stats.size,
        fileName: fileName,
        algorithm: 'SHA-256'
      });
    });

    stream.on('error', reject);
  });
}

export function hashString(data: string): string {
  return crypto.createHash('sha256').update(data).digest('hex');
}
