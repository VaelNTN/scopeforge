import type { CurrencyCode, DeliverableItem, MilestoneItem } from '../data/types.ts';
import { getCurrencyMeta } from '../data/currencies.ts';

export type DealStage = 'draft' | 'sent' | 'approved' | 'paid';

export interface ProposalState {
  nicheSlug: string;
  projectTitle: string;
  providerName: string;
  providerEmail: string;
  clientName: string;
  clientCompany: string;
  clientEmail?: string;
  bookingUrl?: string;
  paymentDetails?: string;
  invoiceNumber?: string;
  intakeQuestions?: string[];
  issueDate: string;
  validDays: number;
  currency: CurrencyCode;
  taxPercent: number;
  rushFeePercent: number;
  revisionRounds: number;
  deliverables: DeliverableItem[];
  milestones: MilestoneItem[];
  outOfScope: string[];
  paymentTerms: string;
  notes: string;
  brandAccentColor: string;
  brandLogoDataUrl: string;
  isPro: boolean;
}

export interface DealRecord {
  id: string;
  projectTitle: string;
  clientName: string;
  clientCompany: string;
  clientEmail: string;
  currency: CurrencyCode;
  amount: number;
  stage: DealStage;
  invoiceNumber: string;
  updatedAt: string;
  state: ProposalState;
}

export interface MilestoneAmount {
  id: string;
  label: string;
  percentage: number;
  timing: string;
  amount: number;
}

export interface ProposalTotals {
  includedCount: number;
  totalHours: number;
  subtotal: number;
  rushFeeAmount: number;
  taxableAmount: number;
  taxAmount: number;
  grandTotal: number;
  milestonePercentageTotal: number;
  milestoneAmounts: MilestoneAmount[];
}

export function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function formatCurrency(amount: number, currency: CurrencyCode = 'USD'): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  const code = (currency || 'USD').trim().toUpperCase();
  const meta = getCurrencyMeta(code);
  const locale = meta?.locale || 'en-US';
  const decimals = meta?.zeroDecimal ? 0 : 2;
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: code,
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(safeAmount);
  } catch {
    return `${code} ${safeAmount.toFixed(decimals)}`;
  }
}

export function calculateTotals(state: ProposalState): ProposalTotals {
  const included = state.deliverables.filter((item) => item.included);
  const totalHours = roundMoney(
    included.reduce((sum, item) => sum + Math.max(0, Number(item.hours) || 0), 0),
  );
  const subtotal = roundMoney(
    included.reduce(
      (sum, item) => sum + Math.max(0, Number(item.hours) || 0) * Math.max(0, Number(item.rate) || 0),
      0,
    ),
  );

  const rushPct = Math.max(0, Number(state.rushFeePercent) || 0);
  const taxPct = Math.max(0, Number(state.taxPercent) || 0);

  const rushFeeAmount = roundMoney(subtotal * (rushPct / 100));
  const taxableAmount = roundMoney(subtotal + rushFeeAmount);
  const taxAmount = roundMoney(taxableAmount * (taxPct / 100));
  const grandTotal = roundMoney(taxableAmount + taxAmount);

  const milestonePercentageTotal = roundMoney(
    state.milestones.reduce((sum, m) => sum + Math.max(0, Number(m.percentage) || 0), 0),
  );

  let allocated = 0;
  const milestoneAmounts: MilestoneAmount[] = state.milestones.map((m, idx) => {
    const pct = Math.max(0, Number(m.percentage) || 0);
    const isLastFull = idx === state.milestones.length - 1 && Math.abs(milestonePercentageTotal - 100) < 0.01;
    const amount = isLastFull
      ? roundMoney(grandTotal - allocated)
      : roundMoney(grandTotal * (pct / 100));
    allocated = roundMoney(allocated + amount);
    return {
      id: m.id,
      label: m.label,
      percentage: pct,
      timing: m.timing,
      amount,
    };
  });

  return {
    includedCount: included.length,
    totalHours,
    subtotal,
    rushFeeAmount,
    taxableAmount,
    taxAmount,
    grandTotal,
    milestonePercentageTotal,
    milestoneAmounts,
  };
}

export function escapeHtml(raw: string): string {
  return String(raw ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function sanitizeHttpUrl(raw?: string): string {
  const trimmed = String(raw ?? '').trim();
  if (!/^https?:\/\/\S+$/i.test(trimmed)) return '';
  return trimmed;
}

export function getDefaultIntakeQuestions(projectTitle: string): string[] {
  const label = projectTitle.trim() || 'this project';
  return [
    `What primary business outcome or measurable KPI makes ${label} a win 90 days after launch?`,
    'What is your target launch window, and are there any fixed external deadlines or campaign dates?',
    'Who is the single primary decision-maker responsible for consolidated milestone approvals?',
    'Which brand guidelines, technical logins, analytics accounts, or existing assets are ready at kickoff?',
    'Are there any specific features, integrations, or legacy items explicitly excluded from Phase 1?',
    'Who handles Accounts Payable / invoice settlement, and which payment method (ACH, card, wire) do you prefer?',
  ];
}

export function computeValidUntil(issueDate: string, validDays: number): string {
  const base = issueDate ? new Date(`${issueDate}T00:00:00Z`) : new Date();
  if (Number.isNaN(base.getTime())) return '';
  base.setUTCDate(base.getUTCDate() + Math.max(1, Number(validDays) || 14));
  return base.toISOString().slice(0, 10);
}

export function generateMarkdown(state: ProposalState): string {
  const totals = calculateTotals(state);
  const included = state.deliverables.filter((item) => item.included);
  const validUntil = computeValidUntil(state.issueDate, state.validDays);
  const bookingUrl = sanitizeHttpUrl(state.bookingUrl);

  const lines: string[] = [
    `# Scope of Work: ${state.projectTitle || 'Client Project'}`,
    '',
    `- **Prepared by:** ${state.providerName || 'Your Studio'}${state.providerEmail ? ` (${state.providerEmail})` : ''}`,
    `- **Prepared for:** ${state.clientName || 'Client Name'}${state.clientCompany ? ` — ${state.clientCompany}` : ''}`,
    `- **Issue Date:** ${state.issueDate || 'TBD'}`,
    `- **Valid Until:** ${validUntil || 'TBD'}`,
    ...(bookingUrl ? [`- **Schedule Kickoff Call:** ${bookingUrl}`] : []),
    '',
    '## 1. Included Deliverables & Estimate',
    '',
    '| Deliverable | Hours | Rate | Line Total |',
    '| --- | ---: | ---: | ---: |',
  ];

  for (const item of included) {
    const lineTotal = roundMoney(Math.max(0, item.hours) * Math.max(0, item.rate));
    const desc = item.description ? ` — ${item.description}` : '';
    lines.push(
      `| **${item.title}**${desc} | ${item.hours}h | ${formatCurrency(item.rate, state.currency)} | ${formatCurrency(lineTotal, state.currency)} |`,
    );
  }

  lines.push('');
  lines.push(`- **Estimated Hours:** ${totals.totalHours}h`);
  lines.push(`- **Subtotal:** ${formatCurrency(totals.subtotal, state.currency)}`);
  if (totals.rushFeeAmount > 0) {
    lines.push(`- **Rush Fee (${state.rushFeePercent}%):** ${formatCurrency(totals.rushFeeAmount, state.currency)}`);
  }
  if (totals.taxAmount > 0) {
    lines.push(`- **Tax / VAT (${state.taxPercent}%):** ${formatCurrency(totals.taxAmount, state.currency)}`);
  }
  lines.push(`- **Total Investment:** **${formatCurrency(totals.grandTotal, state.currency)}**`);
  lines.push('');
  lines.push('## 2. Payment Schedule & Milestones');
  lines.push('');

  for (const m of totals.milestoneAmounts) {
    lines.push(`- **${m.label} (${m.percentage}%):** ${formatCurrency(m.amount, state.currency)} — *${m.timing}*`);
  }

  lines.push('');
  lines.push('## 3. Revision Policy & Out-of-Scope Protections');
  lines.push('');
  lines.push(
    `- **Included Revisions:** Up to **${state.revisionRounds} consolidated revision round(s)** per milestone. Additional revisions or scope changes are billed via written Change Order.`,
  );

  for (const clause of state.outOfScope.filter((c) => c.trim().length > 0)) {
    lines.push(`- **Excluded:** ${clause.trim()}`);
  }

  lines.push('');
  lines.push('## 4. Payment & General Terms');
  lines.push('');
  lines.push(state.paymentTerms || 'Invoices are payable within 14 days of issue.');

  if (state.notes.trim()) {
    lines.push('');
    lines.push('## 5. Additional Notes');
    lines.push('');
    lines.push(state.notes.trim());
  }

  if (!state.isPro) {
    lines.push('');
    lines.push('---');
    lines.push('*Generated with ScopeForge — https://scopeforge.app*');
  }

  return lines.join('\n');
}

export function generateWordHtml(state: ProposalState): string {
  const totals = calculateTotals(state);
  const included = state.deliverables.filter((item) => item.included);
  const validUntil = computeValidUntil(state.issueDate, state.validDays);
  const accent = state.isPro && /^#[0-9a-fA-F]{6}$/.test(state.brandAccentColor)
    ? state.brandAccentColor
    : '#0F766E';
  const bookingUrl = sanitizeHttpUrl(state.bookingUrl);

  const deliverableRows = included
    .map((item) => {
      const lineTotal = roundMoney(Math.max(0, item.hours) * Math.max(0, item.rate));
      return `<tr>
        <td style="padding:10px 8px;border-bottom:1px solid #E5E2DC;">
          <strong>${escapeHtml(item.title)}</strong>
          ${item.description ? `<div style="color:#526071;font-size:12px;margin-top:3px;">${escapeHtml(item.description)}</div>` : ''}
        </td>
        <td style="padding:10px 8px;border-bottom:1px solid #E5E2DC;text-align:right;">${item.hours}h</td>
        <td style="padding:10px 8px;border-bottom:1px solid #E5E2DC;text-align:right;">${escapeHtml(formatCurrency(item.rate, state.currency))}</td>
        <td style="padding:10px 8px;border-bottom:1px solid #E5E2DC;text-align:right;font-weight:600;">${escapeHtml(formatCurrency(lineTotal, state.currency))}</td>
      </tr>`;
    })
    .join('');

  const milestoneRows = totals.milestoneAmounts
    .map(
      (m) => `<tr>
        <td style="padding:8px;border-bottom:1px solid #E5E2DC;"><strong>${escapeHtml(m.label)}</strong></td>
        <td style="padding:8px;border-bottom:1px solid #E5E2DC;">${escapeHtml(m.timing)}</td>
        <td style="padding:8px;border-bottom:1px solid #E5E2DC;text-align:right;">${m.percentage}%</td>
        <td style="padding:8px;border-bottom:1px solid #E5E2DC;text-align:right;font-weight:600;">${escapeHtml(formatCurrency(m.amount, state.currency))}</td>
      </tr>`,
    )
    .join('');

  const outOfScopeList = state.outOfScope
    .filter((c) => c.trim().length > 0)
    .map((c) => `<li style="margin-bottom:5px;">${escapeHtml(c.trim())}</li>`)
    .join('');

  const logoBlock =
    state.isPro && state.brandLogoDataUrl.startsWith('data:image/')
      ? `<img src="${state.brandLogoDataUrl}" alt="Studio Logo" style="max-height:44px;max-width:180px;margin-bottom:12px;display:block;" />`
      : '';

  const footerBlock = state.isPro
    ? ''
    : `<p style="margin-top:28px;font-size:11px;color:#64748B;text-align:center;">Generated with ScopeForge — scopeforge.app</p>`;

  return `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(state.projectTitle || 'Scope of Work')}</title>
</head>
<body style="font-family:Segoe UI, Arial, sans-serif;color:#14181F;line-height:1.5;max-width:780px;margin:0 auto;padding:32px;">
  <div style="border-bottom:3px solid ${accent};padding-bottom:16px;margin-bottom:24px;">
    ${logoBlock}
    <div style="font-size:12px;text-transform:uppercase;letter-spacing:1.2px;color:${accent};font-weight:700;">Scope of Work &amp; Proposal</div>
    <h1 style="margin:6px 0 8px 0;font-size:24px;">${escapeHtml(state.projectTitle || 'Client Project')}</h1>
    <table style="width:100%;font-size:13px;color:#526071;">
      <tr>
        <td><strong>Prepared by:</strong> ${escapeHtml(state.providerName || 'Your Studio')}${state.providerEmail ? ` (${escapeHtml(state.providerEmail)})` : ''}</td>
        <td style="text-align:right;"><strong>Issue Date:</strong> ${escapeHtml(state.issueDate || 'TBD')}</td>
      </tr>
      <tr>
        <td><strong>Prepared for:</strong> ${escapeHtml(state.clientName || 'Client Name')}${state.clientCompany ? ` — ${escapeHtml(state.clientCompany)}` : ''}</td>
        <td style="text-align:right;"><strong>Valid Until:</strong> ${escapeHtml(validUntil || 'TBD')}</td>
      </tr>
      ${bookingUrl ? `<tr><td colspan="2"><strong>Schedule Kickoff Call:</strong> <a href="${escapeHtml(bookingUrl)}">${escapeHtml(bookingUrl)}</a></td></tr>` : ''}
    </table>
  </div>

  <h2 style="font-size:16px;color:${accent};margin-bottom:10px;">1. Deliverables &amp; Investment</h2>
  <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:16px;">
    <thead>
      <tr style="background:#F3F1EC;">
        <th style="text-align:left;padding:8px;">Deliverable</th>
        <th style="text-align:right;padding:8px;">Hours</th>
        <th style="text-align:right;padding:8px;">Rate</th>
        <th style="text-align:right;padding:8px;">Total</th>
      </tr>
    </thead>
    <tbody>${deliverableRows}</tbody>
  </table>

  <table style="width:320px;margin-left:auto;font-size:13px;border-collapse:collapse;margin-bottom:24px;">
    <tr><td style="padding:4px 0;">Estimated Hours</td><td style="text-align:right;">${totals.totalHours}h</td></tr>
    <tr><td style="padding:4px 0;">Subtotal</td><td style="text-align:right;">${escapeHtml(formatCurrency(totals.subtotal, state.currency))}</td></tr>
    ${totals.rushFeeAmount > 0 ? `<tr><td style="padding:4px 0;">Rush Fee (${state.rushFeePercent}%)</td><td style="text-align:right;">${escapeHtml(formatCurrency(totals.rushFeeAmount, state.currency))}</td></tr>` : ''}
    ${totals.taxAmount > 0 ? `<tr><td style="padding:4px 0;">Tax / VAT (${state.taxPercent}%)</td><td style="text-align:right;">${escapeHtml(formatCurrency(totals.taxAmount, state.currency))}</td></tr>` : ''}
    <tr style="border-top:2px solid ${accent};font-size:16px;font-weight:700;">
      <td style="padding:8px 0;">Total Investment</td>
      <td style="text-align:right;padding:8px 0;color:${accent};">${escapeHtml(formatCurrency(totals.grandTotal, state.currency))}</td>
    </tr>
  </table>

  <h2 style="font-size:16px;color:${accent};margin-bottom:10px;">2. Payment Milestones</h2>
  <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:24px;">
    <thead>
      <tr style="background:#F3F1EC;">
        <th style="text-align:left;padding:8px;">Milestone</th>
        <th style="text-align:left;padding:8px;">Timing</th>
        <th style="text-align:right;padding:8px;">Share</th>
        <th style="text-align:right;padding:8px;">Amount</th>
      </tr>
    </thead>
    <tbody>${milestoneRows}</tbody>
  </table>

  <h2 style="font-size:16px;color:${accent};margin-bottom:10px;">3. Revision Policy &amp; Exclusions</h2>
  <p style="font-size:13px;margin-bottom:8px;"><strong>Included Revisions:</strong> Up to ${state.revisionRounds} consolidated revision round(s) per deliverable milestone. Requests beyond included scope require a written Change Order.</p>
  <ul style="font-size:13px;padding-left:20px;margin-bottom:24px;">${outOfScopeList}</ul>

  <h2 style="font-size:16px;color:${accent};margin-bottom:8px;">4. Payment &amp; Terms</h2>
  <p style="font-size:13px;margin-bottom:20px;">${escapeHtml(state.paymentTerms)}</p>
  ${state.notes.trim() ? `<h2 style="font-size:16px;color:${accent};margin-bottom:8px;">5. Notes</h2><p style="font-size:13px;margin-bottom:24px;">${escapeHtml(state.notes)}</p>` : ''}

  <div style="margin-top:32px;padding-top:16px;border-top:1px solid #D6D3CD;">
    <h2 style="font-size:14px;color:${accent};margin-bottom:16px;">Acceptance &amp; Signatures</h2>
    <table style="width:100%;font-size:13px;">
      <tr>
        <td style="width:48%;padding-right:16px;vertical-align:top;">
          <div style="border-bottom:1px solid #14181F;height:34px;margin-bottom:6px;"></div>
          <strong>${escapeHtml(state.providerName || 'Service Provider')}</strong><br/>
          <span style="color:#526071;">Provider Signature &amp; Date</span>
        </td>
        <td style="width:48%;padding-left:16px;vertical-align:top;">
          <div style="border-bottom:1px solid #14181F;height:34px;margin-bottom:6px;"></div>
          <strong>${escapeHtml(state.clientName || 'Client Representative')}</strong><br/>
          <span style="color:#526071;">Client Signature &amp; Date</span>
        </td>
      </tr>
    </table>
  </div>
  ${footerBlock}
</body>
</html>`;
}

export interface InvoiceOptions {
  invoiceNumber?: string;
  dueDays?: number;
  paymentDetails?: string;
  milestoneLabel?: string;
  milestoneAmount?: number;
}

/** Generate a white-label print/Word-ready Client Invoice derived from a Scope of Work. */
export function generateInvoiceHtml(state: ProposalState, options: InvoiceOptions = {}): string {
  const totals = calculateTotals(state);
  const included = state.deliverables.filter((item) => item.included);
  const issueDate = state.issueDate || new Date().toISOString().slice(0, 10);
  const dueDate = computeValidUntil(issueDate, Math.max(1, Number(options.dueDays) || 14));
  const invoiceNumber = (options.invoiceNumber || state.invoiceNumber || 'INV-2026-001').trim();
  const paymentDetails = (
    options.paymentDetails ??
    state.paymentDetails ??
    state.paymentTerms ??
    'Payable via ACH, Wire, or card link within terms.'
  ).trim();
  const accent =
    state.isPro && /^#[0-9a-fA-F]{6}$/.test(state.brandAccentColor) ? state.brandAccentColor : '#0F766E';
  const isMilestone = Boolean(options.milestoneLabel) && Number.isFinite(options.milestoneAmount);
  const amountDue = isMilestone ? roundMoney(Math.max(0, Number(options.milestoneAmount))) : totals.grandTotal;

  const lineItemsHtml = isMilestone
    ? `<tr>
        <td style="padding:10px 8px;border-bottom:1px solid #E5E2DC;">
          <strong>${escapeHtml(options.milestoneLabel || 'Milestone Payment')} — ${escapeHtml(state.projectTitle || 'Client Project')}</strong>
          <div style="color:#526071;font-size:12px;margin-top:3px;">Progress milestone billing per agreed Scope of Work (Total Contract: ${escapeHtml(formatCurrency(totals.grandTotal, state.currency))})</div>
        </td>
        <td style="padding:10px 8px;border-bottom:1px solid #E5E2DC;text-align:right;">1</td>
        <td style="padding:10px 8px;border-bottom:1px solid #E5E2DC;text-align:right;font-weight:600;">${escapeHtml(formatCurrency(amountDue, state.currency))}</td>
      </tr>`
    : included
        .map((item) => {
          const lineTotal = roundMoney(Math.max(0, item.hours) * Math.max(0, item.rate));
          return `<tr>
            <td style="padding:10px 8px;border-bottom:1px solid #E5E2DC;">
              <strong>${escapeHtml(item.title)}</strong>
              ${item.description ? `<div style="color:#526071;font-size:12px;margin-top:3px;">${escapeHtml(item.description)}</div>` : ''}
            </td>
            <td style="padding:10px 8px;border-bottom:1px solid #E5E2DC;text-align:right;">${item.hours}h @ ${escapeHtml(formatCurrency(item.rate, state.currency))}</td>
            <td style="padding:10px 8px;border-bottom:1px solid #E5E2DC;text-align:right;font-weight:600;">${escapeHtml(formatCurrency(lineTotal, state.currency))}</td>
          </tr>`;
        })
        .join('');

  const logoBlock =
    state.isPro && state.brandLogoDataUrl.startsWith('data:image/')
      ? `<img src="${state.brandLogoDataUrl}" alt="Studio Logo" style="max-height:44px;max-width:180px;margin-bottom:12px;display:block;" />`
      : '';

  const footerBlock = state.isPro
    ? ''
    : `<p style="margin-top:28px;font-size:11px;color:#64748B;text-align:center;">Generated with ScopeForge — scopeforge.app</p>`;

  return `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" lang="en">
<head>
  <meta charset="utf-8" />
  <title>Invoice ${escapeHtml(invoiceNumber)} — ${escapeHtml(state.projectTitle || 'Client Project')}</title>
</head>
<body style="font-family:Segoe UI, Arial, sans-serif;color:#14181F;line-height:1.5;max-width:780px;margin:0 auto;padding:32px;">
  <div style="border-bottom:3px solid ${accent};padding-bottom:16px;margin-bottom:24px;">
    ${logoBlock}
    <div style="font-size:12px;text-transform:uppercase;letter-spacing:1.2px;color:${accent};font-weight:700;">Commercial Invoice</div>
    <h1 style="margin:6px 0 8px 0;font-size:24px;">Invoice #${escapeHtml(invoiceNumber)}</h1>
    <table style="width:100%;font-size:13px;color:#526071;">
      <tr>
        <td><strong>From:</strong> ${escapeHtml(state.providerName || 'Your Studio')}${state.providerEmail ? ` (${escapeHtml(state.providerEmail)})` : ''}</td>
        <td style="text-align:right;"><strong>Issue Date:</strong> ${escapeHtml(issueDate)}</td>
      </tr>
      <tr>
        <td><strong>Bill To:</strong> ${escapeHtml(state.clientName || 'Client Name')}${state.clientCompany ? ` — ${escapeHtml(state.clientCompany)}` : ''}${state.clientEmail ? ` (${escapeHtml(state.clientEmail)})` : ''}</td>
        <td style="text-align:right;"><strong>Due Date:</strong> ${escapeHtml(dueDate || 'Upon Receipt')}</td>
      </tr>
      <tr>
        <td colspan="2"><strong>Project Reference:</strong> ${escapeHtml(state.projectTitle || 'Client Project')}</td>
      </tr>
    </table>
  </div>

  <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:18px;">
    <thead>
      <tr style="background:#F3F1EC;">
        <th style="text-align:left;padding:8px;">Description</th>
        <th style="text-align:right;padding:8px;">Qty / Rate</th>
        <th style="text-align:right;padding:8px;">Amount</th>
      </tr>
    </thead>
    <tbody>${lineItemsHtml}</tbody>
  </table>

  <table style="width:320px;margin-left:auto;font-size:13px;border-collapse:collapse;margin-bottom:24px;">
    ${
      !isMilestone
        ? `<tr><td style="padding:4px 0;">Subtotal</td><td style="text-align:right;">${escapeHtml(formatCurrency(totals.subtotal, state.currency))}</td></tr>
           ${totals.rushFeeAmount > 0 ? `<tr><td style="padding:4px 0;">Rush Fee (${state.rushFeePercent}%)</td><td style="text-align:right;">${escapeHtml(formatCurrency(totals.rushFeeAmount, state.currency))}</td></tr>` : ''}
           ${totals.taxAmount > 0 ? `<tr><td style="padding:4px 0;">Tax / VAT (${state.taxPercent}%)</td><td style="text-align:right;">${escapeHtml(formatCurrency(totals.taxAmount, state.currency))}</td></tr>` : ''}`
        : ''
    }
    <tr style="border-top:2px solid ${accent};font-size:16px;font-weight:700;">
      <td style="padding:8px 0;">Amount Due</td>
      <td style="text-align:right;padding:8px 0;color:${accent};">${escapeHtml(formatCurrency(amountDue, state.currency))}</td>
    </tr>
  </table>

  <div style="background:#F8FAFC;border-left:3px solid ${accent};padding:12px 14px;border-radius:0 8px 8px 0;margin-bottom:20px;">
    <div style="font-size:12px;font-weight:700;text-transform:uppercase;color:${accent};margin-bottom:4px;">Payment Instructions</div>
    <p style="font-size:13px;margin:0;color:#334155;">${escapeHtml(paymentDetails)}</p>
  </div>
  ${footerBlock}
</body>
</html>`;
}

/** Generate a print/Word-ready Client Intake Questionnaire & Kickoff Brief. */
export function generateIntakeBriefHtml(state: ProposalState, questions?: string[]): string {
  const list = (questions && questions.length ? questions : state.intakeQuestions || getDefaultIntakeQuestions(state.projectTitle))
    .map((q) => q.trim())
    .filter(Boolean);
  const bookingUrl = sanitizeHttpUrl(state.bookingUrl);
  const accent =
    state.isPro && /^#[0-9a-fA-F]{6}$/.test(state.brandAccentColor) ? state.brandAccentColor : '#0F766E';

  const logoBlock =
    state.isPro && state.brandLogoDataUrl.startsWith('data:image/')
      ? `<img src="${state.brandLogoDataUrl}" alt="Studio Logo" style="max-height:44px;max-width:180px;margin-bottom:12px;display:block;" />`
      : '';

  const questionsHtml = list
    .map(
      (q, i) => `
      <div style="margin-bottom:16px;padding:12px 14px;border:1px solid #E2E8F0;border-radius:8px;">
        <div style="font-size:13px;font-weight:700;color:#0F172A;margin-bottom:8px;">${i + 1}. ${escapeHtml(q)}</div>
        <div style="border-bottom:1px dashed #CBD5E1;height:22px;margin-bottom:6px;"></div>
        <div style="border-bottom:1px dashed #CBD5E1;height:22px;"></div>
      </div>`,
    )
    .join('');

  const footerBlock = state.isPro
    ? ''
    : `<p style="margin-top:28px;font-size:11px;color:#64748B;text-align:center;">Generated with ScopeForge — scopeforge.app</p>`;

  return `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" lang="en">
<head>
  <meta charset="utf-8" />
  <title>Client Intake Brief — ${escapeHtml(state.projectTitle || 'Client Project')}</title>
</head>
<body style="font-family:Segoe UI, Arial, sans-serif;color:#14181F;line-height:1.5;max-width:780px;margin:0 auto;padding:32px;">
  <div style="border-bottom:3px solid ${accent};padding-bottom:16px;margin-bottom:24px;">
    ${logoBlock}
    <div style="font-size:12px;text-transform:uppercase;letter-spacing:1.2px;color:${accent};font-weight:700;">Client Onboarding &amp; Discovery</div>
    <h1 style="margin:6px 0 8px 0;font-size:24px;">Intake Questionnaire: ${escapeHtml(state.projectTitle || 'Client Project')}</h1>
    <table style="width:100%;font-size:13px;color:#526071;">
      <tr>
        <td><strong>Studio:</strong> ${escapeHtml(state.providerName || 'Your Studio')}${state.providerEmail ? ` (${escapeHtml(state.providerEmail)})` : ''}</td>
        <td style="text-align:right;"><strong>Date:</strong> ${escapeHtml(state.issueDate || 'TBD')}</td>
      </tr>
      <tr>
        <td><strong>Client:</strong> ${escapeHtml(state.clientName || 'Client Name')}${state.clientCompany ? ` — ${escapeHtml(state.clientCompany)}` : ''}</td>
        <td style="text-align:right;">${bookingUrl ? `<strong>Kickoff Call:</strong> <a href="${escapeHtml(bookingUrl)}">${escapeHtml(bookingUrl)}</a>` : ''}</td>
      </tr>
    </table>
  </div>

  <p style="font-size:13px;color:#475569;margin-bottom:18px;">
    Please complete these kickoff questions before our first sprint starts so deliverables, timelines, and access permissions are locked cleanly.
  </p>

  ${questionsHtml}
  ${footerBlock}
</body>
</html>`;
}

function escapeCsvCell(raw: string | number): string {
  const str = String(raw ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replaceAll('"', '""')}"`;
  }
  return str;
}

/** Export local deal pipeline records to an accountant-ready CSV string. */
export function generateDealsCsv(deals: DealRecord[]): string {
  const header = ['Invoice #', 'Project', 'Client', 'Company', 'Email', 'Stage', 'Currency', 'Amount', 'Updated'];
  const rows = deals.map((d) =>
    [
      d.invoiceNumber,
      d.projectTitle,
      d.clientName,
      d.clientCompany,
      d.clientEmail,
      d.stage,
      d.currency,
      roundMoney(d.amount).toFixed(2),
      d.updatedAt.slice(0, 10),
    ]
      .map(escapeCsvCell)
      .join(','),
  );
  return [header.join(','), ...rows].join('\n');
}

/** Build a 1-click mailto: payment reminder link for an open invoice or deal. */
export function buildReminderMailtoUrl(
  deal: Pick<DealRecord, 'clientEmail' | 'clientName' | 'projectTitle' | 'invoiceNumber' | 'amount' | 'currency'>,
  paymentDetails?: string,
): string {
  const recipient = encodeURIComponent((deal.clientEmail || '').trim());
  const inv = deal.invoiceNumber || 'INV-2026-001';
  const formatted = formatCurrency(deal.amount, deal.currency);
  const subject = encodeURIComponent(`Friendly reminder: Invoice ${inv} (${deal.projectTitle})`);
  const detailsLine = paymentDetails?.trim() ? `\n\nPayment details: ${paymentDetails.trim()}` : '';
  const body = encodeURIComponent(
    `Hi ${deal.clientName || 'there'},\n\nQuick friendly bump on Invoice ${inv} (${formatted}) for "${deal.projectTitle}". Please let me know once payment is scheduled so we stay right on timeline.${detailsLine}\n\nThanks so much!`,
  );
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}
