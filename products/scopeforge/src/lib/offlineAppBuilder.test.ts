import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { NICHES } from '../data/niches.ts';
import { GUIDES } from '../data/guides.ts';
import { generateOfflineAppHtml } from './offlineAppBuilder.ts';

test('generateOfflineAppHtml outputs valid self-contained HTML with all niches, 12 tools, 10 guides, and OpenRouter presets', () => {
  const html = generateOfflineAppHtml(NICHES, GUIDES);

  assert.match(html, /^<!doctype html>/i);
  assert.match(html, /<\/html>\s*$/i);

  for (const niche of NICHES) {
    assert.ok(html.includes(niche.slug), `Missing niche slug in offline bundle: ${niche.slug}`);
  }

  for (const guide of GUIDES) {
    assert.ok(html.includes(guide.slug), `Missing guide slug in offline bundle: ${guide.slug}`);
  }

  for (const toolId of [
    'scope-creep',
    'rate',
    'change-order',
    'invoice',
    'retainer',
    'late-fee',
    'contract',
    'nda',
    'timeline',
    'margin',
    'milestones',
    'deposit-kill',
    'proposal',
    'tax',
    'pricing-tiers',
    'onboarding',
    'hourly-salary',
    'vat-gst',
    'quote',
    'timesheet',
  ]) {
    assert.ok(html.includes(`value="${toolId}"`), `Missing offline tool option: ${toolId}`);
  }

  for (const provider of ['openrouter', 'openai', 'anthropic', 'gemini', 'ollama', 'custom']) {
    assert.ok(html.includes(`value="${provider}"`), `Missing BYOK provider option: ${provider}`);
  }

  for (const modelId of [
    'openrouter/free',
    'google/gemma-4-31b-it:free',
    'nvidia/nemotron-3-ultra-550b-a55b:free',
    'qwen/qwen3.7-flash',
    'deepseek/deepseek-v4-flash',
    'google/gemini-2.5-flash-lite',
    'anthropic/claude-haiku-5.5',
  ]) {
    assert.ok(html.includes(modelId), `Missing verified OpenRouter preset: ${modelId}`);
  }

  for (const currencyCode of ['CAD', 'AUD', 'CHF', 'JPY', 'INR', 'BRL', 'MXN', 'PLN', 'AED', 'ZAR', 'KRW', 'SGD']) {
    assert.ok(html.includes(`value="${currencyCode}"`), `Missing global currency option in offline bundle: ${currencyCode}`);
  }

  for (const tab of ['intake', 'invoice', 'portal', 'pipeline', 'ledger', 'tools', 'guides']) {
    assert.ok(html.includes(`data-tab="${tab}"`), `Missing offline tab: ${tab}`);
  }
  for (const ctrl of [
    'btnExportPortal',
    'btnPreviewPortal',
    'portalChatWebhook',
    'portalGhRepo',
    'portalGhToken',
    'btnPublishPortalGh',
    'teamSyncUrl',
    'teamSyncKey',
    'teamSyncAuto',
    'btnCloudPush',
    'btnCloudPull',
    'bankFeedProvider',
    'bankFeedUrl',
    'bankFeedToken',
    'btnSyncBankFeed',
    'btnAddLedger',
    'importBankCsv',
    'btnExportLedgerCsv',
    'btnPrintPnl',
    'btnExportTeamSync',
    'importTeamSync',
    'pipeRepFilter',
    'dealOwnerInput',
  ]) {
    assert.ok(html.includes(ctrl), `Missing v4.1 enterprise control: ${ctrl}`);
  }
  assert.ok(html.includes('btnSyncOpenRouter'), 'Missing live OpenRouter sync button');
  assert.ok(html.includes('btnTestAi'), 'Missing BYOK connection test button');
  assert.ok(html.includes('Export Accountant CSV'), 'Missing Accountant CSV export in offline app');
  assert.ok(html.includes('mailto:'), 'Missing 1-click reminder email helper in offline app');

  // Verify the main inline <script> parses cleanly without any JS syntax error
  const scriptMatches = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.ok(scriptMatches.length >= 1, 'Expected inline application script');
  const mainScript = scriptMatches[scriptMatches.length - 1][1];
  assert.doesNotThrow(() => new vm.Script(mainScript), 'Inline offline app script must compile cleanly');

  // Must remain 100% offline / zero external fonts or analytics beacons / zero watermarks
  assert.doesNotMatch(html, /fonts\.googleapis\.com/);
  assert.doesNotMatch(html, /cloudflareinsights\.com/);
  assert.doesNotMatch(html, /DRAFT PREVIEW/);
  assert.doesNotMatch(html, /Generated with ScopeForge/);
});
