import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { NICHES } from '../products/scopeforge/src/data/niches.ts';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const statePath = path.join(rootDir, 'STATE.json');
const distSitemap = path.join(rootDir, 'products', 'scopeforge', 'dist', 'sitemap-index.xml');

const state = JSON.parse(fs.readFileSync(statePath, 'utf8'));
const built = fs.existsSync(distSitemap);

console.log('=== ScopeForge Workspace Status ===');
console.log(`Project:         ${state.project} v${state.version}`);
console.log(`Phase:           ${state.phase}`);
console.log(`Niches Ready:    ${NICHES.length}`);
console.log(`MoR / Price:     ${state.monetizationProvider} ($${state.priceUsdOneTime} one-time)`);
console.log(`Static Build:    ${built ? 'READY (dist/sitemap-index.xml present)' : 'NOT BUILT YET'}`);
console.log(`Monthly Revenue: EUR ${state.revenueMonthlyEur}`);
console.log('Next Autonomous Task:', state.nextAutonomousTasks?.[0] ?? 'None');
