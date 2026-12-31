import path from 'node:path';
import os from 'node:os';
import { createCwiHandler } from '../server.mjs';

let cachedHandler = null;

export default async function handler(req, res) {
  if (!cachedHandler) {
    const tmpDir = path.join(os.tmpdir(), 'cwi-portal');
    const instance = createCwiHandler({
      dbPath: process.env.CWI_DB_PATH || path.join(tmpDir, 'cwi.db'),
      dataDir: process.env.CWI_DATA_DIR || tmpDir,
      seed: true
    });
    cachedHandler = instance.handler;
  }
  return cachedHandler(req, res);
}
