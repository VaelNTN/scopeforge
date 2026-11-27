import test from 'node:test';
import assert from 'node:assert/strict';
import { NICHES } from '../data/niches.ts';
import { generateOfflineAppHtml } from './offlineAppBuilder.ts';

test('generateOfflineAppHtml outputs valid self-contained HTML with all 40 niches and BYOK providers', () => {
  const html = generateOfflineAppHtml(NICHES);

  assert.match(html, /^<!doctype html>/i);
  assert.match(html, /<\/html>\s*$/i);

  for (const niche of NICHES) {
    assert.ok(html.includes(niche.slug), `Missing niche slug in offline bundle: ${niche.slug}`);
  }

  for (const provider of ['openai', 'anthropic', 'gemini', 'openrouter', 'ollama', 'custom']) {
    assert.ok(html.includes(`value="${provider}"`), `Missing BYOK provider option: ${provider}`);
  }

  // Must remain 100% offline / zero external fonts or analytics beacons / zero watermarks
  assert.doesNotMatch(html, /fonts\.googleapis\.com/);
  assert.doesNotMatch(html, /cloudflareinsights\.com/);
  assert.doesNotMatch(html, /DRAFT PREVIEW/);
  assert.doesNotMatch(html, /Generated with ScopeForge/);
});
