import fs from 'fs';
import path from 'path';
import csv from 'csv-parser';
import fetch from 'node-fetch';
import { Readable } from 'stream';

export async function getData() {
  const results = [];

  // Local CSV varsa kullan
  if (process.env.CSV_PATH && fs.existsSync(path.join(process.cwd(), process.env.CSV_PATH))) {
    const filePath = path.join(process.cwd(), process.env.CSV_PATH);
    return new Promise((resolve, reject) => {
      fs.createReadStream(filePath)
        .pipe(csv())
        .on('data', (row) => results.push(row))
        .on('end', () => resolve(results))
        .on('error', (err) => reject(err));
    });
  }

  // Local yoksa remote CSV’den çek
  if (process.env.AI_TOOLS_CSV) {
    const response = await fetch(process.env.AI_TOOLS_CSV);
    const text = await response.text();
    return new Promise((resolve, reject) => {
      const stream = Readable.from([text]);
      stream
        .pipe(csv())
        .on('data', (row) => results.push(row))
        .on('end', () => resolve(results))
        .on('error', (err) => reject(err));
    });
  }

  return results; // Hiç CSV yoksa boş array döner
}
