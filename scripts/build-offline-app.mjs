import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { NICHES } from '../products/scopeforge/src/data/niches.ts';
import { GUIDES } from '../products/scopeforge/src/data/guides.ts';
import { generateOfflineAppHtml } from '../products/scopeforge/src/lib/offlineAppBuilder.ts';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(rootDir, 'releases', 'ScopeForge-Pro-Offline');
fs.mkdirSync(outDir, { recursive: true });

const html = generateOfflineAppHtml(NICHES, GUIDES);
fs.writeFileSync(path.join(outDir, 'ScopeForge-Pro-Offline.html'), html, 'utf8');

const winBat = `@echo off
setlocal
set "APP_FILE=%~dp0ScopeForge-Pro-Offline.html"
if exist "%ProgramFiles(x86)%\\Microsoft\\Edge\\Application\\msedge.exe" (
  start "" "%ProgramFiles(x86)%\\Microsoft\\Edge\\Application\\msedge.exe" --app="%APP_FILE%"
  exit /b
)
if exist "%ProgramFiles%\\Google\\Chrome\\Application\\chrome.exe" (
  start "" "%ProgramFiles%\\Google\\Chrome\\Application\\chrome.exe" --app="%APP_FILE%"
  exit /b
)
start "" "%APP_FILE%"
`;
fs.writeFileSync(path.join(outDir, 'Launch-Windows.bat'), winBat, 'utf8');

const macCmd = `#!/bin/bash
DIR="$(cd "$(dirname "$0")" && pwd)"
open "$DIR/ScopeForge-Pro-Offline.html"
`;
fs.writeFileSync(path.join(outDir, 'Launch-Mac-Linux.command'), macCmd, 'utf8');

const readme = `ScopeForge Pro — Offline Desktop Studio (${NICHES.length} Templates + BYOK AI)
====================================================================

1. Quick Start (100% Offline):
   - Windows: Double-click Launch-Windows.bat (opens as a clean desktop window) or ScopeForge-Pro-Offline.html.
   - macOS/Linux: Double-click ScopeForge-Pro-Offline.html (or Launch-Mac-Linux.command).

2. Bring Your Own API Key (AI Tab):
   - Supports OpenAI, Anthropic Claude, Google Gemini, OpenRouter, Local Ollama (offline!), or any Custom OpenAI-compatible API.
   - Your key stays strictly in your own browser storage—zero calls to ScopeForge servers.
`;
fs.writeFileSync(path.join(outDir, 'README-OFFLINE.txt'), readme, 'utf8');

console.log(`Built ScopeForge Pro Offline bundle (${NICHES.length} templates, ${(Buffer.byteLength(html) / 1024).toFixed(1)} KB) in ${outDir}`);
