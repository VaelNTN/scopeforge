import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildReminderMailtoUrl,
  calculateTotals,
  computeValidUntil,
  formatCurrency,
  generateDealsCsv,
  generateIntakeBriefHtml,
  generateInvoiceHtml,
  generateMarkdown,
  generateWordHtml,
  getDefaultIntakeQuestions,
} from './calculator.ts';
import { CURRENCIES } from '../data/currencies.ts';
import type { ProposalState } from './calculator.ts';

function buildFixture(overrides: Partial<ProposalState> = {}): ProposalState {
  return {
    nicheSlug: 'shopify-store-setup',
    projectTitle: 'Shopify Store Launch',
    providerName: 'Northstar Studio',
    providerEmail: 'hello@northstar.example',
    clientName: 'Alex Morgan',
    clientCompany: 'Bright Goods LLC',
    issueDate: '2026-11-27',
    validDays: 14,
    currency: 'USD',
    taxPercent: 10,
    rushFeePercent: 20,
    revisionRounds: 2,
    deliverables: [
      { id: 'd1', title: 'Theme Setup', description: 'Configure OS 2.0 theme', hours: 10, rate: 100, included: true },
      { id: 'd2', title: 'Product Import', description: 'Import 50 SKUs', hours: 5, rate: 100, included: true },
      { id: 'd3', title: 'Custom App', description: 'Excluded optional scope', hours: 20, rate: 150, included: false },
    ],
    milestones: [
      { id: 'm1', label: 'Deposit', percentage: 50, timing: 'Upon signing' },
      { id: 'm2', label: 'Staging Sign-Off', percentage: 30, timing: 'Before launch' },
      { id: 'm3', label: 'Final Launch', percentage: 20, timing: 'Upon go-live' },
    ],
    outOfScope: ['Paid Shopify app subscriptions', 'Original product photography'],
    paymentTerms: 'Net 14 days via ACH or card.',
    notes: 'Timeline assumes timely client assets.',
    brandAccentColor: '#1D4ED8',
    brandLogoDataUrl: '',
    isPro: false,
    ...overrides,
  };
}

test('calculateTotals excludes unchecked deliverables and compounds rush fee before tax', () => {
  const totals = calculateTotals(buildFixture());
  assert.equal(totals.includedCount, 2);
  assert.equal(totals.totalHours, 15);
  assert.equal(totals.subtotal, 1500);
  assert.equal(totals.rushFeeAmount, 300);
  assert.equal(totals.taxableAmount, 1800);
  assert.equal(totals.taxAmount, 180);
  assert.equal(totals.grandTotal, 1980);
});

test('calculateTotals splits milestones accurately and reconciles rounding on final milestone', () => {
  const totals = calculateTotals(
    buildFixture({
      taxPercent: 0,
      rushFeePercent: 0,
      deliverables: [{ id: 'd1', title: 'Audit', description: '', hours: 1, rate: 100, included: true }],
      milestones: [
        { id: 'm1', label: 'One', percentage: 33.33, timing: 'Start' },
        { id: 'm2', label: 'Two', percentage: 33.33, timing: 'Mid' },
        { id: 'm3', label: 'Three', percentage: 33.34, timing: 'End' },
      ],
    }),
  );
  const sum = totals.milestoneAmounts.reduce((acc, m) => acc + m.amount, 0);
  assert.equal(Math.round(sum * 100) / 100, 100);
  assert.equal(totals.milestonePercentageTotal, 100);
});

test('generateMarkdown includes checked items, omits unchecked items, and handles Pro watermark', () => {
  const freeMd = generateMarkdown(buildFixture({ isPro: false }));
  assert.match(freeMd, /Theme Setup/);
  assert.match(freeMd, /Product Import/);
  assert.doesNotMatch(freeMd, /Custom App/);
  assert.match(freeMd, /Paid Shopify app subscriptions/);
  assert.match(freeMd, /Generated with ScopeForge/);

  const proMd = generateMarkdown(buildFixture({ isPro: true }));
  assert.doesNotMatch(proMd, /Generated with ScopeForge/);
});

test('generateWordHtml outputs clean signature block and removes branding for Pro', () => {
  const freeHtml = generateWordHtml(buildFixture({ isPro: false }));
  assert.match(freeHtml, /Acceptance &amp; Signatures/);
  assert.match(freeHtml, /Generated with ScopeForge/);

  const proHtml = generateWordHtml(buildFixture({ isPro: true, brandAccentColor: '#1D4ED8' }));
  assert.match(proHtml, /#1D4ED8/);
  assert.doesNotMatch(proHtml, /Generated with ScopeForge/);
});

test('formatCurrency and computeValidUntil return expected strings', () => {
  assert.equal(formatCurrency(1250.5, 'USD'), '$1,250.50');
  assert.equal(computeValidUntil('2026-11-27', 14), '2026-12-11');
});

test('getDefaultIntakeQuestions and generateIntakeBriefHtml include booking link and Pro white-labeling', () => {
  const questions = getDefaultIntakeQuestions('Shopify Store Launch');
  assert.equal(questions.length, 6);
  const html = generateIntakeBriefHtml(
    buildFixture({
      isPro: true,
      bookingUrl: 'https://cal.com/northstar/kickoff',
      intakeQuestions: questions,
    }),
  );
  assert.match(html, /Client Onboarding/);
  assert.match(html, /https:\/\/cal\.com\/northstar\/kickoff/);
  assert.match(html, /Shopify Store Launch/);
  assert.doesNotMatch(html, /Generated with ScopeForge/);
});

test('generateInvoiceHtml supports both full quote and single milestone deposit billing', () => {
  const fullInv = generateInvoiceHtml(
    buildFixture({ isPro: true, invoiceNumber: 'INV-2026-042', clientEmail: 'ap@brightgoods.example' }),
    { dueDays: 14, paymentDetails: 'ACH Routing 123456' },
  );
  assert.match(fullInv, /Invoice #INV-2026-042/);
  assert.match(fullInv, /\$1,980\.00/);
  assert.match(fullInv, /ACH Routing 123456/);
  assert.match(fullInv, /2026-12-11/);

  const msInv = generateInvoiceHtml(buildFixture({ isPro: false }), {
    invoiceNumber: 'INV-2026-043',
    milestoneLabel: 'Deposit (50%)',
    milestoneAmount: 990,
  });
  assert.match(msInv, /Deposit \(50%\)/);
  assert.match(msInv, /\$990\.00/);
  assert.match(msInv, /Generated with ScopeForge/);
});

test('generateDealsCsv escapes fields per RFC-4180 and buildReminderMailtoUrl encodes parameters', () => {
  const deal = {
    id: 'deal-1',
    projectTitle: 'Shopify, Phase "One"',
    clientName: 'Alex Morgan',
    clientCompany: 'Bright Goods LLC',
    clientEmail: 'alex@brightgoods.example',
    currency: 'USD' as const,
    amount: 1980,
    stage: 'sent' as const,
    invoiceNumber: 'INV-99',
    updatedAt: '2026-11-28T00:00:00Z',
    state: buildFixture(),
  };
  const csv = generateDealsCsv([deal]);
  assert.match(csv, /^Invoice #,Project,Client/);
  assert.match(csv, /INV-99,"Shopify, Phase ""One""",Alex Morgan,Bright Goods LLC,alex@brightgoods\.example,sent,USD,1980\.00,2026-11-28/);

  const mailto = buildReminderMailtoUrl(deal, 'IBAN NL99INGB0000123456');
  assert.ok(mailto.startsWith('mailto:alex%40brightgoods.example?subject='));
  assert.match(mailto, /INV-99/);
  assert.match(mailto, /1%2C980\.00/);
});

test('CURRENCIES catalog covers 145+ unique ISO codes and formatCurrency handles global & zero-decimal currencies safely', () => {
  assert.ok(CURRENCIES.length >= 145, `Expected >= 145 currencies, got ${CURRENCIES.length}`);
  const codes = new Set(CURRENCIES.map((c) => c.code));
  assert.equal(codes.size, CURRENCIES.length, 'Expected zero duplicate ISO currency codes');

  assert.equal(formatCurrency(1250.5, 'USD'), '$1,250.50');
  assert.match(formatCurrency(1250.5, 'EUR'), /€/);
  assert.equal(formatCurrency(1250.5, 'GBP'), '£1,250.50');
  assert.match(formatCurrency(15000, 'JPY'), /15,000$/);
  assert.doesNotMatch(formatCurrency(15000, 'JPY'), /\.00$/);

  for (const code of ['INR', 'BRL', 'CAD', 'CHF', 'AED', 'PLN']) {
    const out = formatCurrency(100, code);
    assert.ok(out.length > 0 && out.includes('100'), `Expected valid formatted output for ${code}, got ${out}`);
  }

  assert.equal(formatCurrency(42, 'INVALIDCODE'), 'INVALIDCODE 42.00');
});
