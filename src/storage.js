import fs from 'fs-extra';
import { config } from './config.js';

export async function saveJSON(data) {
    await fs.ensureFile(config.outputJson);
    await fs.writeJson(config.outputJson, data, { spaces: 2 });
}