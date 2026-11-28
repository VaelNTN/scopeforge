import type { NicheTemplate } from '../data/types.ts';
import type { PillarGuide } from '../data/guides.ts';
import { CURRENCIES, OTHER_CURRENCIES, POPULAR_CURRENCIES } from '../data/currencies.ts';

function safeJsonEmbed(data: unknown): string {
  return JSON.stringify(data).replaceAll('</script', '<\\/script');
}

function escapeOptionHtml(str: string): string {
  return str.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

export function generateOfflineAppHtml(niches: NicheTemplate[], guides: PillarGuide[] = []): string {
  const embeddedNiches = safeJsonEmbed(niches);
  const embeddedGuides = safeJsonEmbed(guides);
  const zeroDecCodes = CURRENCIES.filter((c) => c.zeroDecimal).map((c) => c.code);
  const currencyOptionsHtml =
    '<optgroup label="Popular Currencies">' +
    POPULAR_CURRENCIES.map((c) => `<option value="${escapeOptionHtml(c.code)}">${escapeOptionHtml(c.code)} (${escapeOptionHtml(c.symbol)}) — ${escapeOptionHtml(c.name)}</option>`).join('') +
    '</optgroup><optgroup label="All World Currencies (ISO 4217)">' +
    OTHER_CURRENCIES.map((c) => `<option value="${escapeOptionHtml(c.code)}">${escapeOptionHtml(c.code)} (${escapeOptionHtml(c.symbol)}) — ${escapeOptionHtml(c.name)}</option>`).join('') +
    '</optgroup>';

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>ScopeForge Pro — Offline Desktop Studio (${niches.length} Templates, 20 Tools, ${guides.length} Guides + BYOK AI)</title>
  <style>
    :root {
      --bg: #07090e;
      --panel: #0e131e;
      --glass: rgba(17, 23, 36, 0.86);
      --input: #090d15;
      --border: rgba(255, 255, 255, 0.1);
      --border-strong: rgba(255, 255, 255, 0.2);
      --ink: #f4f7fb;
      --muted: #9aa7b8;
      --emerald: #10b981;
      --emerald-bright: #34d399;
      --gold: #f5c778;
      --danger: #f87171;
      --font-sans: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
      --font-serif: Georgia, Cambria, 'Times New Roman', serif;
      --font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    }
    *, *::before, *::after { box-sizing: border-box; }
    body { margin: 0; background: var(--bg); color: var(--ink); font-family: var(--font-sans); line-height: 1.5; }
    .mono { font-family: var(--font-mono); font-variant-numeric: tabular-nums; }
    .topbar {
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem;
      padding: 0.75rem 1.25rem; background: #0b0f17; border-bottom: 1px solid var(--border);
      position: sticky; top: 0; z-index: 30;
    }
    .brand { display: flex; align-items: center; gap: 0.65rem; font-weight: 800; font-size: 1rem; }
    .badge-pro {
      padding: 0.2rem 0.58rem; border-radius: 999px; font-size: 0.72rem; font-weight: 700;
      background: rgba(245, 199, 120, 0.14); color: var(--gold); border: 1px solid rgba(245, 199, 120, 0.35);
    }
    .badge-offline {
      padding: 0.2rem 0.58rem; border-radius: 999px; font-size: 0.72rem; font-weight: 700;
      background: rgba(16, 185, 129, 0.14); color: var(--emerald-bright); border: 1px solid rgba(16, 185, 129, 0.34);
    }
    .controls { display: flex; flex-wrap: wrap; gap: 0.45rem; align-items: center; }
    select, input, textarea {
      background: var(--input); color: var(--ink); border: 1px solid var(--border-strong);
      border-radius: 8px; padding: 0.46rem 0.65rem; font-family: inherit; font-size: 0.85rem; max-width: 100%;
    }
    select:focus, input:focus, textarea:focus { outline: none; border-color: var(--emerald); }
    .btn {
      display: inline-flex; align-items: center; gap: 0.35rem; padding: 0.45rem 0.82rem;
      border-radius: 8px; border: 1px solid var(--border-strong); background: rgba(255,255,255,0.06);
      color: var(--ink); font-size: 0.8rem; font-weight: 600; cursor: pointer; font-family: inherit;
    }
    .btn:hover { background: rgba(255,255,255,0.12); }
    .btn-primary { background: var(--emerald); color: #031f16; border-color: var(--emerald); font-weight: 700; }
    .btn-primary:hover { background: var(--emerald-bright); }
    .btn-amber { background: rgba(245, 199, 120, 0.15); color: var(--gold); border-color: rgba(245, 199, 120, 0.4); }
    .workspace { display: grid; grid-template-columns: minmax(0, 1.04fr) minmax(0, 0.96fr); min-height: calc(100vh - 60px); }
    .editor { background: #0b0f17; border-right: 1px solid var(--border); display: flex; flex-direction: column; justify-content: space-between; min-width: 0; max-width: 100%; }
    .tabs { display: flex; flex-wrap: wrap; gap: 0.28rem; padding: 0.65rem 0.95rem; border-bottom: 1px solid var(--border); }
    .tab {
      border: 1px solid transparent; background: transparent; color: var(--muted); padding: 0.36rem 0.6rem;
      border-radius: 7px; font-size: 0.77rem; font-weight: 600; cursor: pointer; white-space: nowrap; font-family: inherit;
    }
    .pipe-kpi-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.5rem; margin-bottom: 0.75rem; }
    .pipe-kpi { background: rgba(255,255,255,0.03); border: 1px solid var(--border); border-radius: 8px; padding: 0.5rem 0.65rem; }
    .pipe-card { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; padding: 0.55rem 0.7rem; border: 1px solid var(--border); border-radius: 8px; margin-bottom: 0.4rem; }
    .tab.active { background: rgba(16, 185, 129, 0.15); color: var(--emerald-bright); border-color: rgba(16, 185, 129, 0.34); }
    .tab-body { padding: 1.1rem; flex: 1; overflow-y: auto; min-width: 0; max-width: 100%; }
    .pane { display: none; min-width: 0; max-width: 100%; }
    .pane.active { display: block; }
    .grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.7rem; }
    .grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0.6rem; }
    .field { min-width: 0; max-width: 100%; }
    .field label { display: block; font-size: 0.68rem; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); font-weight: 700; margin-bottom: 0.25rem; }
    .field input, .field select, .field textarea { width: 100%; max-width: 100%; min-width: 0; }
    .deliv-row { border: 1px solid var(--border); border-radius: 9px; padding: 0.68rem; margin-bottom: 0.5rem; background: rgba(255,255,255,0.03); }
    .deliv-row.excluded { opacity: 0.45; }
    .deliv-top { display: grid; grid-template-columns: auto minmax(0, 1fr) 68px 74px auto; gap: 0.4rem; align-items: center; }
    .ms-row { display: grid; grid-template-columns: minmax(0, 1.1fr) 68px minmax(0, 1.3fr) auto; gap: 0.4rem; margin-bottom: 0.45rem; align-items: center; }
    .excl-row { display: flex; gap: 0.4rem; margin-bottom: 0.45rem; }
    .excl-row input { flex: 1; }
    .summary-bar {
      display: flex; justify-content: space-between; align-items: center; padding: 0.75rem 1.1rem;
      border-top: 1px solid var(--border); background: #07090e; font-size: 0.82rem;
    }
    .desk { background: #090d14; padding: 1.4rem; overflow-y: auto; }
    .paper {
      --doc-accent: #10b981; background: #ffffff; color: #0f172a; border-radius: 12px; padding: 2rem;
      font-size: 0.86rem; box-shadow: 0 28px 64px rgba(0, 0, 0, 0.75); overflow: hidden;
    }
    .paper.theme-executive .doc-header {
      background: #0d1320; color: #ffffff; margin: -2rem -2rem 1.25rem; padding: 1.5rem 2rem 1.25rem;
      border-bottom: 4px solid var(--doc-accent);
    }
    .paper.theme-executive .doc-title { color: #ffffff; }
    .paper.theme-executive .doc-eyebrow { color: #6ee7b7; }
    .paper.theme-executive .doc-meta { background: rgba(255,255,255,0.07); border-color: rgba(255,255,255,0.15); color: #cbd5e1; }
    .paper.theme-editorial { background: #fcfaf5; }
    .paper.theme-editorial .doc-title { font-family: var(--font-serif); }
    .doc-header { border-bottom: 3px solid var(--doc-accent); padding-bottom: 1rem; margin-bottom: 1.15rem; }
    .doc-eyebrow { font-family: var(--font-mono); font-size: 0.68rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: var(--doc-accent); }
    .doc-title { font-family: var(--font-serif); font-size: 1.85rem; margin: 0.25rem 0 0.75rem; line-height: 1.15; }
    .doc-meta { display: grid; grid-template-columns: 1fr 1fr; gap: 0.35rem 1rem; font-size: 0.79rem; color: #475569; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 0.65rem 0.85rem; }
    .sec-title { font-size: 0.8rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; color: var(--doc-accent); margin: 1.2rem 0 0.5rem; }
    table { width: 100%; border-collapse: collapse; font-size: 0.81rem; }
    th { text-align: left; background: #f1f5f9; padding: 0.45rem 0.55rem; font-size: 0.69rem; text-transform: uppercase; color: #475569; border-bottom: 1px solid #cbd5e1; }
    td { padding: 0.52rem 0.55rem; border-bottom: 1px solid #e2e8f0; vertical-align: top; }
    .tr { text-align: right; }
    .totals-box { width: 265px; margin-left: auto; margin-top: 0.8rem; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 0.65rem 0.85rem; font-size: 0.83rem; }
    .tot-row { display: flex; justify-content: space-between; padding: 0.2rem 0; }
    .tot-grand { border-top: 2px solid var(--doc-accent); margin-top: 0.35rem; padding-top: 0.45rem; font-size: 1.05rem; font-weight: 800; color: var(--doc-accent); }
    .ms-bar { display: flex; height: 9px; border-radius: 999px; overflow: hidden; gap: 2px; margin-bottom: 0.65rem; background: #e2e8f0; }
    .ms-seg { height: 100%; background: var(--doc-accent); }
    .ms-seg:nth-child(2) { opacity: 0.68; }
    .ms-seg:nth-child(3) { opacity: 0.42; }
    .prot-box { background: #f8fafc; border-left: 3px solid var(--doc-accent); padding: 0.75rem 0.9rem; border-radius: 0 8px 8px 0; }
    .sigs { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-top: 1.5rem; padding-top: 0.9rem; border-top: 1px solid #e2e8f0; font-size: 0.79rem; }
    .sig-line { border-bottom: 1px solid #0f172a; height: 26px; margin-bottom: 0.3rem; }
    .vault-card { background: rgba(255,255,255,0.03); border: 1px solid var(--border); border-radius: 10px; padding: 0.85rem; margin-bottom: 0.7rem; }
    .vault-card pre { white-space: pre-wrap; font-family: var(--font-mono); font-size: 0.77rem; color: #cbd5e1; margin: 0.5rem 0; }
    .tool-box { background: rgba(255,255,255,0.03); border: 1px solid var(--border); border-radius: 10px; padding: 0.95rem; margin-bottom: 0.8rem; }
    .tool-result { background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.35); border-radius: 10px; padding: 0.9rem; margin-top: 0.75rem; }
    .ai-tier-box { background: rgba(245, 199, 120, 0.07); border: 1px solid rgba(245, 199, 120, 0.28); border-radius: 10px; padding: 0.75rem 0.9rem; margin-bottom: 0.85rem; font-size: 0.79rem; color: #e2e8f0; }
    .guide-sec { background: rgba(255,255,255,0.03); border: 1px solid var(--border); border-radius: 9px; padding: 0.8rem 0.9rem; margin-bottom: 0.65rem; }
    .toast {
      position: fixed; bottom: 18px; right: 18px; background: #0e1726; color: #ffffff; border: 1px solid var(--emerald);
      padding: 0.65rem 1rem; border-radius: 9px; font-size: 0.84rem; font-weight: 600; opacity: 0; pointer-events: none; transition: opacity 0.2s; z-index: 50;
    }
    .toast.show { opacity: 1; }
    @media (max-width: 980px) { .workspace { grid-template-columns: minmax(0, 1fr); } .grid-2, .grid-4, .pipe-kpi-grid { grid-template-columns: minmax(0, 1fr); } }
    @media print {
      @page { size: auto; margin: 14mm; }
      body { background: #ffffff !important; }
      .topbar, .editor, .toast { display: none !important; }
      .workspace, .desk { display: block !important; padding: 0 !important; background: #ffffff !important; }
      .paper { box-shadow: none !important; padding: 0 !important; }
      .paper.theme-executive .doc-header { margin: 0 0 1.2rem !important; border-radius: 8px; }
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="brand">
      <span>ScopeForge Pro</span>
      <span class="badge-offline">100% Offline · ${niches.length} Niches</span>
      <span class="badge-pro">16 Tools + BYOK AI</span>
    </div>

    <div class="controls">
      <input id="nicheFilter" type="search" placeholder="Filter ${niches.length} niches..." style="width:155px;" />
      <select id="nicheSelect" title="Switch Template" style="max-width:250px;"></select>
      <select id="themeSelect" title="Paper Theme">
        <option value="executive">Theme: Executive</option>
        <option value="editorial">Theme: Editorial</option>
        <option value="minimal">Theme: Minimal</option>
      </select>
      <button type="button" class="btn btn-primary" id="btnCopyMd">Copy MD</button>
      <button type="button" class="btn" id="btnPrint">PDF</button>
      <button type="button" class="btn" id="btnWord">Word (.doc)</button>
      <button type="button" class="btn btn-amber" id="btnAiTab">AI (BYOK)</button>
      <button type="button" class="btn" id="btnReset">Reset</button>
    </div>
  </header>

  <main class="workspace">
    <section class="editor">
      <div>
        <div class="tabs">
          <button type="button" class="tab active" data-tab="items">Items</button>
          <button type="button" class="tab" data-tab="basics">Basics</button>
          <button type="button" class="tab" data-tab="schedule">Schedule</button>
          <button type="button" class="tab" data-tab="terms">Terms</button>
          <button type="button" class="tab" data-tab="brand">Brand</button>
          <button type="button" class="tab" data-tab="intake">Intake</button>
          <button type="button" class="tab" data-tab="invoice">Invoice</button>
          <button type="button" class="tab" data-tab="portal">Portal</button>
          <button type="button" class="tab" data-tab="pipeline">Pipeline</button>
          <button type="button" class="tab" data-tab="ledger">Ledger</button>
          <button type="button" class="tab" data-tab="tools">Tools (16)</button>
          <button type="button" class="tab" data-tab="guides">Guides (${guides.length})</button>
          <button type="button" class="tab" data-tab="presets">Presets</button>
          <button type="button" class="tab" data-tab="vault">Vault</button>
          <button type="button" class="tab" data-tab="ai">AI (BYOK)</button>
        </div>

        <div class="tab-body">
          <div class="pane active" data-pane="items">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem;">
              <strong>Deliverables &amp; Effort</strong>
              <button type="button" class="btn" id="btnAddDeliv">+ Add Deliverable</button>
            </div>
            <div id="delivList"></div>
          </div>

          <div class="pane" data-pane="basics">
            <div class="grid-2" style="margin-bottom:0.8rem;">
              <div class="field"><label>Project Title</label><input type="text" data-bind="projectTitle" /></div>
              <div class="field"><label>Your Studio / Name</label><input type="text" data-bind="providerName" /></div>
              <div class="field"><label>Your Email</label><input type="email" data-bind="providerEmail" /></div>
              <div class="field"><label>Client Name</label><input type="text" data-bind="clientName" /></div>
              <div class="field"><label>Client Company</label><input type="text" data-bind="clientCompany" /></div>
              <div class="field"><label>Client Email</label><input type="email" data-bind="clientEmail" placeholder="client@company.com" /></div>
              <div class="field"><label>Booking / Calendar Link</label><input type="url" data-bind="bookingUrl" placeholder="https://cal.com/yourstudio/kickoff" /></div>
              <div class="field"><label>Issue Date</label><input type="date" data-bind="issueDate" /></div>
            </div>
            <div class="grid-4">
              <div class="field">
                <label>Currency</label>
                <select data-bind="currency" style="max-width:100%;">${currencyOptionsHtml}</select>
              </div>
              <div class="field"><label>Tax %</label><input type="number" min="0" step="0.5" data-bind="taxPercent" class="mono" /></div>
              <div class="field"><label>Rush %</label><input type="number" min="0" step="5" data-bind="rushFeePercent" class="mono" /></div>
              <div class="field"><label>Revisions</label><input type="number" min="0" step="1" data-bind="revisionRounds" class="mono" /></div>
            </div>
          </div>

          <div class="pane" data-pane="schedule">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem;">
              <strong>Payment Milestones</strong>
              <button type="button" class="btn" id="btnAddMs">+ Add Milestone</button>
            </div>
            <div id="msList"></div>
            <div id="msWarn" style="display:none;color:var(--danger);font-size:0.82rem;font-weight:600;margin-top:0.5rem;"></div>
          </div>

          <div class="pane" data-pane="terms">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem;">
              <strong>Out-of-Scope Protections</strong>
              <button type="button" class="btn" id="btnAddExcl">+ Add Exclusion</button>
            </div>
            <div id="exclList"></div>
            <div class="field" style="margin-top:0.8rem;"><label>Payment Terms</label><textarea rows="2" data-bind="paymentTerms"></textarea></div>
            <div class="field" style="margin-top:0.6rem;"><label>Notes</label><textarea rows="2" data-bind="notes"></textarea></div>
          </div>

          <div class="pane" data-pane="brand">
            <div class="grid-2">
              <div class="field"><label>Brand Accent Color</label><input type="color" data-bind="brandAccentColor" style="height:40px;padding:2px;" /></div>
              <div class="field"><label>Studio Logo (Local Data URL)</label><input type="file" accept="image/*" id="logoFile" /></div>
            </div>
            <button type="button" class="btn" id="btnClearLogo" style="margin-top:0.75rem;">Remove Logo</button>
          </div>

          <div class="pane" data-pane="intake">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.7rem;">
              <strong>Client Intake Brief &amp; Booking Link</strong>
              <button type="button" class="btn" id="btnAddIntakeQ">+ Add Question</button>
            </div>
            <p style="font-size:0.8rem;color:var(--muted);margin:0 0 0.7rem;">Set your Booking URL inside the <strong>Basics</strong> tab. Export white-label discovery briefs 100% offline.</p>
            <div id="intakeList" style="margin-bottom:0.75rem;"></div>
            <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
              <button type="button" class="btn" id="btnCopyIntake">Copy Questions</button>
              <button type="button" class="btn btn-primary" id="btnPrintIntake">Print / PDF Intake</button>
              <button type="button" class="btn btn-amber" id="btnDocIntake">Download Brief (.doc)</button>
            </div>
          </div>

          <div class="pane" data-pane="invoice">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.7rem;">
              <strong>1-Click SOW-to-Invoice</strong>
              <span class="mono" id="invAmountLabel" style="color:var(--emerald-bright);font-weight:700;">$0.00</span>
            </div>
            <div class="grid-2" style="margin-bottom:0.7rem;">
              <div class="field"><label>Invoice Number</label><input type="text" data-bind="invoiceNumber" class="mono" /></div>
              <div class="field"><label>Due In (Days)</label><input type="number" id="invDueDays" min="1" max="90" value="14" class="mono" /></div>
            </div>
            <div class="field" style="margin-bottom:0.7rem;">
              <label>Bill Scope (Full Quote or Single Milestone)</label>
              <select id="invScopeSelect"><option value="full">Full Quote</option></select>
            </div>
            <div class="field" style="margin-bottom:0.75rem;">
              <label>Payment Instructions (IBAN, ACH, Wise, or Stripe Link)</label>
              <textarea rows="2" data-bind="paymentDetails"></textarea>
            </div>
            <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" id="btnPrintInv">Print / PDF Invoice</button>
              <button type="button" class="btn" id="btnDocInv">Download Invoice (.doc)</button>
              <button type="button" class="btn btn-amber" id="btnRemindInv">1-Click Reminder (mailto:)</button>
            </div>
          </div>

          <div class="pane" data-pane="portal">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.7rem;">
              <strong>Interactive Client Portal + Two-Way Chat ($0 Hosting)</strong>
              <span class="badge-offline">Zero Client Login</span>
            </div>
            <p style="font-size:0.8rem;color:var(--muted);margin:0 0 0.75rem;">
              Package deliverables, Deposit Invoice + Pay link, Intake Form, SHA-256 E-Approval &amp; Two-Way Client Message Thread into one standalone portal—or publish a live URL via free GitHub Pages API.
            </p>
            <div class="field" style="margin-bottom:0.65rem;">
              <label>Welcome Message to Client</label>
              <textarea rows="2" id="portalWelcome">Review deliverables and milestone schedule below, complete the kickoff questions, message us inside the portal thread, and sign to lock your sprint window.</textarea>
            </div>
            <div class="grid-2" style="margin-bottom:0.65rem;">
              <div class="field"><label>Direct Deposit Payment Link (Stripe, Wise, PayPal — Optional)</label><input type="url" id="portalPayUrl" placeholder="https://buy.stripe.com/..." /></div>
              <div class="field"><label>Two-Way Chat Webhook / Supabase / ntfy URL (Optional)</label><input type="url" id="portalChatWebhook" placeholder="https://your-webhook-or-ntfy.sh/topic" /></div>
            </div>
            <div style="display:flex;gap:1rem;flex-wrap:wrap;margin-bottom:0.75rem;font-size:0.82rem;">
              <label style="display:flex;align-items:center;gap:0.4rem;cursor:pointer;">
                <input type="checkbox" id="portalIncIntake" checked /> Include Fillable Intake Questions
              </label>
              <label style="display:flex;align-items:center;gap:0.4rem;cursor:pointer;">
                <input type="checkbox" id="portalIncInvoice" checked /> Include Deposit Invoice + Pay Link
              </label>
            </div>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.75rem;">
              <button type="button" class="btn btn-primary" id="btnExportPortal">Download Interactive Client Portal (.html)</button>
              <button type="button" class="btn btn-amber" id="btnPreviewPortal">Preview Client Portal</button>
            </div>
            <div class="tool-box" style="padding:0.75rem;margin-bottom:0.5rem;">
              <strong style="display:block;font-size:0.82rem;margin-bottom:0.45rem;">1-Click Live Portal Hosting (BYOK GitHub Pages — $0/mo)</strong>
              <div class="grid-2" style="margin-bottom:0.55rem;">
                <div class="field"><label>GitHub Pages Repo (owner/repo)</label><input type="text" id="portalGhRepo" placeholder="username/client-portals" /></div>
                <div class="field"><label>GitHub PAT (contents:write)</label><input type="password" id="portalGhToken" placeholder="ghp_... or github_pat_..." /></div>
              </div>
              <div style="display:flex;gap:0.5rem;align-items:center;flex-wrap:wrap;">
                <button type="button" class="btn" id="btnPublishPortalGh">Publish Live Portal URL (GitHub Pages)</button>
                <span id="portalLiveLink" style="font-size:0.78rem;color:var(--emerald-bright);"></span>
              </div>
            </div>
            <p id="portalPreviewNote" style="font-size:0.78rem;color:var(--muted);margin:0.4rem 0 0;"></p>
          </div>

          <div class="pane" data-pane="pipeline">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.7rem;">
              <strong>Deal Pipeline, Locking &amp; Live Team Sync ($0/Seat)</strong>
              <button type="button" class="btn btn-primary" id="btnAddDeal">+ Track Current Quote</button>
            </div>
            <div class="grid-2" style="margin-bottom:0.65rem;">
              <div class="field"><label>Deal Owner / Rep Name</label><input type="text" id="dealOwnerInput" value="Owner" placeholder="e.g. Alex / Lead Rep" /></div>
              <div class="field"><label>Filter by Rep</label><select id="pipeRepFilter"><option value="all">All Reps</option></select></div>
            </div>
            <div class="pipe-kpi-grid mono">
              <div class="pipe-kpi"><div style="font-size:0.65rem;color:var(--muted);">OPEN</div><strong id="pipeOpen">$0.00</strong></div>
              <div class="pipe-kpi"><div style="font-size:0.65rem;color:var(--muted);">PAID</div><strong id="pipePaid" style="color:var(--emerald-bright);">$0.00</strong></div>
              <div class="pipe-kpi"><div style="font-size:0.65rem;color:var(--muted);">DEALS</div><strong id="pipeCount">0</strong></div>
            </div>
            <div class="tool-box" style="padding:0.75rem;margin-bottom:0.75rem;">
              <strong style="display:block;font-size:0.82rem;margin-bottom:0.45rem;">10+ Rep Live Cloud Sync &amp; Deal Locking (BYOK Supabase / REST)</strong>
              <div class="grid-2" style="margin-bottom:0.55rem;">
                <div class="field"><label>Team Sync Endpoint URL</label><input type="url" id="teamSyncUrl" placeholder="https://project.supabase.co/rest/v1/scopeforge_sync" /></div>
                <div class="field"><label>Bearer / API Key (Stored Locally)</label><input type="password" id="teamSyncKey" placeholder="eyJ... or custom secret" /></div>
              </div>
              <div style="display:flex;gap:0.45rem;align-items:center;flex-wrap:wrap;">
                <button type="button" class="btn btn-primary" id="btnCloudPush">Push Workspace + Locks</button>
                <button type="button" class="btn btn-amber" id="btnCloudPull">Pull &amp; Smart Merge</button>
                <label style="font-size:0.78rem;display:flex;align-items:center;gap:0.35rem;cursor:pointer;"><input type="checkbox" id="teamSyncAuto" /> Live Auto-Sync (15s)</label>
              </div>
              <div id="teamSyncStatus" style="font-size:0.76rem;color:var(--muted);margin-top:0.4rem;"></div>
            </div>
            <div style="display:flex;gap:0.45rem;flex-wrap:wrap;margin-bottom:0.75rem;">
              <button type="button" class="btn" id="btnExportCsv">Export Accountant CSV</button>
              <button type="button" class="btn" id="btnExportPipeJson">Backup Pipeline JSON</button>
              <label class="btn" style="cursor:pointer;">Restore Pipeline JSON <input type="file" accept="application/json" id="importPipeJson" style="display:none;" /></label>
              <button type="button" class="btn btn-amber" id="btnExportTeamSync">Export Team Workspace (.json)</button>
              <label class="btn btn-amber" style="cursor:pointer;">Smart Merge Team Workspace <input type="file" accept="application/json" id="importTeamSync" style="display:none;" /></label>
            </div>
            <div id="pipelineList"></div>
          </div>

          <div class="pane" data-pane="ledger">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.7rem;flex-wrap:wrap;gap:0.5rem;">
              <strong>Local Tax Ledger, Live Bank API &amp; Quarterly P&amp;L</strong>
              <div style="display:flex;align-items:center;gap:0.4rem;font-size:0.78rem;">
                <span style="color:var(--muted);">Est. Tax %</span>
                <input type="number" id="ledgerTaxRate" value="25" min="0" max="60" style="width:62px;padding:0.3rem 0.45rem;" class="mono" />
              </div>
            </div>
            <div class="grid-2 mono" style="margin-bottom:0.75rem;">
              <div class="pipe-kpi"><div style="font-size:0.65rem;color:var(--muted);">GROSS REVENUE (INCL. PAID DEALS)</div><strong id="ledRev" style="color:var(--emerald-bright);">$0.00</strong></div>
              <div class="pipe-kpi"><div style="font-size:0.65rem;color:var(--muted);">DEDUCTIBLE EXPENSES</div><strong id="ledExp" style="color:var(--danger);">$0.00</strong></div>
              <div class="pipe-kpi"><div style="font-size:0.65rem;color:var(--muted);">NET TAXABLE PROFIT</div><strong id="ledProfit">$0.00</strong></div>
              <div class="pipe-kpi"><div style="font-size:0.65rem;color:var(--muted);">EST. TAX RESERVE</div><strong id="ledTax" style="color:var(--gold);">$0.00</strong></div>
            </div>
            <div class="tool-box" style="padding:0.75rem;margin-bottom:0.65rem;">
              <strong style="display:block;font-size:0.82rem;margin-bottom:0.45rem;">Automated Live Stripe / Plaid / Bank API Feed Sync (BYOK)</strong>
              <div class="grid-2" style="margin-bottom:0.55rem;">
                <div class="field"><label>Feed Provider</label>
                  <select id="bankFeedProvider">
                    <option value="stripe">Stripe Live/Test Balance Transactions API</option>
                    <option value="custom">Plaid / GoCardless / Wise / n8n JSON Feed</option>
                  </select>
                </div>
                <div class="field"><label>Restricted Key / Bearer Token</label><input type="password" id="bankFeedToken" placeholder="rk_live_... or Bearer token" /></div>
              </div>
              <div class="field" style="margin-bottom:0.55rem;"><label>Feed Endpoint URL</label><input type="url" id="bankFeedUrl" value="https://api.stripe.com/v1/balance_transactions?limit=50" /></div>
              <div style="display:flex;gap:0.5rem;align-items:center;flex-wrap:wrap;">
                <button type="button" class="btn btn-amber" id="btnSyncBankFeed">Sync Live Bank / Stripe Feed</button>
                <span id="bankFeedStatus" style="font-size:0.76rem;color:var(--muted);"></span>
              </div>
            </div>
            <div class="tool-box" style="padding:0.75rem;">
              <div class="grid-2" style="margin-bottom:0.55rem;">
                <div class="field"><label>Date</label><input type="date" id="ledDate" class="mono" /></div>
                <div class="field"><label>Type</label><select id="ledType"><option value="expense">Expense (-)</option><option value="income">Income (+)</option></select></div>
                <div class="field"><label>Category</label>
                  <select id="ledCat">
                    <option value="Software">Software &amp; Hosting</option>
                    <option value="Contractors">Contractors</option>
                    <option value="Hardware">Hardware &amp; Gear</option>
                    <option value="Marketing">Marketing &amp; Ads</option>
                    <option value="Travel">Travel &amp; Meals</option>
                    <option value="Office">Home Office</option>
                    <option value="Client Payment">Client Payment</option>
                    <option value="Taxes Paid">Quarterly Tax Payment</option>
                  </select>
                </div>
                <div class="field"><label>Amount</label><input type="number" id="ledAmt" min="0" step="0.01" placeholder="120.00" class="mono" /></div>
              </div>
              <div style="display:flex;gap:0.55rem;align-items:center;flex-wrap:wrap;">
                <input type="text" id="ledVendor" placeholder="Vendor / description (e.g. Figma, Stripe Payout)" style="flex:1;min-width:160px;" />
                <label style="font-size:0.78rem;display:flex;align-items:center;gap:0.3rem;"><input type="checkbox" id="ledDed" checked /> Tax Deductible</label>
                <button type="button" class="btn btn-primary" id="btnAddLedger">+ Add Entry</button>
              </div>
            </div>
            <div style="display:flex;gap:0.45rem;flex-wrap:wrap;margin-bottom:0.75rem;">
              <label class="btn" style="cursor:pointer;">Import Bank / Stripe CSV <input type="file" accept=".csv,text/csv" id="importBankCsv" style="display:none;" /></label>
              <button type="button" class="btn" id="btnExportLedgerCsv">Export CPA Tax CSV</button>
              <button type="button" class="btn btn-amber" id="btnPrintPnl">Print P&amp;L Statement (PDF)</button>
            </div>
            <div id="ledgerList"></div>
          </div>

          <div class="pane" data-pane="tools">
            <div class="field" style="margin-bottom:0.85rem;">
              <label>Select Any of the 20 Website Calculators &amp; Generators (100% Offline)</label>
              <select id="offlineToolSelect">
                <option value="scope-creep">1. Scope-Creep Cost Calculator</option>
                <option value="rate">2. Freelance Hourly &amp; Day Rate Calculator</option>
                <option value="change-order">3. Scope Change Order Addendum Generator</option>
                <option value="invoice">4. Standalone Freelance Invoice Generator</option>
                <option value="retainer">5. Monthly Retainer Calculator (Bronze / Silver / Gold)</option>
                <option value="late-fee">6. Overdue Invoice Late Fee Calculator</option>
                <option value="contract">7. Freelance Contract &amp; Service Agreement Generator</option>
                <option value="nda">8. Mutual &amp; One-Way NDA Generator</option>
                <option value="timeline">9. Project Timeline Generator (Weekday Roadmap)</option>
                <option value="margin">10. Project Profit Margin Calculator</option>
                <option value="milestones">11. Milestone Payment Split Calculator</option>
                <option value="deposit-kill">12. Deposit &amp; Kill Fee Calculator</option>
                <option value="proposal">13. Project Proposal Generator</option>
                <option value="tax">14. 2026 Freelance Quarterly Tax Calculator</option>
                <option value="pricing-tiers">15. Value-Based 3-Tier Project Pricing Calculator</option>
                <option value="onboarding">16. Client Onboarding Checklist Generator</option>
                <option value="hourly-salary">17. Hourly to Salary &amp; W-2 Equivalent Calculator</option>
                <option value="vat-gst">18. VAT / GST &amp; Sales Tax Calculator</option>
                <option value="quote">19. Itemized Client Quote &amp; Estimate Generator</option>
                <option value="timesheet">20. Weekly Timesheet &amp; Overtime Calculator</option>
              </select>
            </div>
            <div id="offlineToolBody"></div>
          </div>

          <div class="pane" data-pane="guides">
            <div class="field" style="margin-bottom:0.85rem;">
              <label>Read All ${guides.length} SOW, Pricing &amp; Margin Guides (100% Offline)</label>
              <select id="offlineGuideSelect"></select>
            </div>
            <div id="offlineGuideBody"></div>
          </div>

          <div class="pane" data-pane="presets">
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.85rem;">
              <button type="button" class="btn btn-primary" id="btnSavePreset">Save Current Proposal</button>
              <button type="button" class="btn" id="btnExportJson">Export JSON Backup</button>
              <label class="btn" style="cursor:pointer;">Import JSON <input type="file" accept="application/json" id="importJsonFile" style="display:none;" /></label>
            </div>
            <div id="presetsList"></div>
          </div>

          <div class="pane" data-pane="vault">
            <div class="vault-card">
              <strong>1. Scope-Creep Pushback Script</strong>
              <pre id="v1">"Happy to help with that! Since [Feature] sits outside our agreed SOW deliverables, I can either keep it out so we hit Friday's launch date, or send a quick Change Order for [+X hours / $Y]. Which do you prefer?"</pre>
              <button type="button" class="btn" data-copy-el="v1">Copy</button>
            </div>
            <div class="vault-card">
              <strong>2. Written Change Order Template</strong>
              <pre id="v2"># CHANGE ORDER #01 — [Project Title]
Added Scope: [Feature] ([X] hrs @ $[Rate]/hr = $[Amount])
Payment: 50% upon Change Order approval, 50% upon delivery
Timeline Shift: +[N] business days</pre>
              <button type="button" class="btn" data-copy-el="v2">Copy</button>
            </div>
            <div class="vault-card">
              <strong>3. Essential Freelance MSA Clauses</strong>
              <pre id="v3">1. IP TRANSFER: Transfers only upon full receipt of final milestone payment.
2. KILL FEE: Client cancellation retains deposit + completed hours to date.
3. LIABILITY CAP: Capped at total fees actually paid under this SOW.</pre>
              <button type="button" class="btn" data-copy-el="v3">Copy</button>
            </div>
            <div class="vault-card">
              <strong>4. Overdue Invoice Collection Script (Day +14 Pause)</strong>
              <pre id="v4">Subject: Schedule Hold — Invoice [INV-#] ([Project Title])

Hi [Name], checking in on Invoice [INV-#] ([Amount]), now 14 days past due. Per our SOW terms, active sprint delivery pauses today until balance settlement confirms so timelines stay protected.</pre>
              <button type="button" class="btn" data-copy-el="v4">Copy</button>
            </div>
          </div>

          <div class="pane" data-pane="ai">
            <div class="ai-tier-box">
              <strong>FREE ($0) &amp; Ultra-Cheap Paid ($5 Lasts Months) via OpenRouter:</strong>
              <ul style="margin:0.35rem 0 0;padding-left:1.15rem;color:#cbd5e1;">
                <li><strong>$0 Free Forever:</strong> Select <code>openrouter/free</code>, <code>google/gemma-4-31b-it:free</code>, or <code>nvidia/nemotron-3-ultra-550b-a55b:free</code> with a free OpenRouter API key — or use <strong>Local Ollama</strong> with zero key offline!</li>
                <li><strong>Best $5 Budget Paid (Lasts 6–50+ Months!):</strong> <code>qwen/qwen3.7-flash</code> ($0.03/$0.13 per 1M ≈ 32,000 scopes per $5), <code>deepseek/deepseek-v4-flash</code> (~19,800 scopes/$5), <code>google/gemini-2.5-flash-lite</code> (~10,400 scopes/$5), or <code>anthropic/claude-haiku-5.5</code> (~8,600 scopes/$5).</li>
              </ul>
            </div>

            <div class="grid-2" style="margin-bottom:0.7rem;">
              <div class="field">
                <label>AI Provider</label>
                <select id="aiProvider">
                  <option value="openrouter">OpenRouter (Free $0 + 100s Budget Paid)</option>
                  <option value="openai">OpenAI (Direct API)</option>
                  <option value="anthropic">Anthropic (Claude Direct API)</option>
                  <option value="gemini">Google Gemini API (Free Tier Available)</option>
                  <option value="ollama">Local Ollama (100% Offline, $0, No Key)</option>
                  <option value="custom">Custom OpenAI-Compatible Endpoint</option>
                </select>
              </div>
              <div class="field">
                <label>1-Click Model Preset (Free &amp; Budget)</label>
                <select id="aiModelPreset"></select>
              </div>
              <div class="field"><label>Active Model ID (Editable)</label><input type="text" id="aiModel" placeholder="openrouter/free" class="mono" /></div>
              <div class="field"><label>API Key (Stored Locally Only)</label><input type="password" id="aiKey" placeholder="sk-or-v1-... / AIza... / sk-..." /></div>
            </div>
            <div class="field" style="margin-bottom:0.7rem;">
              <label>Endpoint URL</label>
              <input type="text" id="aiEndpoint" class="mono" />
            </div>
            <div class="field" style="margin-bottom:0.7rem;">
              <label>Paste Client Email or Call Notes</label>
              <textarea id="aiBrief" rows="4" placeholder="Paste messy client requirements here to auto-generate deliverables, hours & scope exclusions..."></textarea>
            </div>
            <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" id="btnRunAi">Generate Deliverables &amp; Exclusions</button>
              <button type="button" class="btn btn-amber" id="btnTestAi">Test Key / Model</button>
              <button type="button" class="btn" id="btnSyncOpenRouter">Sync Live OpenRouter Free/Budget List</button>
            </div>
            <p id="aiStatus" style="font-size:0.82rem;color:var(--muted);margin:0.6rem 0 0;"></p>
          </div>
        </div>
      </div>

      <div class="summary-bar mono">
        <span style="color:var(--muted);"><strong id="sumCount" style="color:#ffffff;">0</strong> items · <strong id="sumHours" style="color:#ffffff;">0h</strong></span>
        <span><span style="color:var(--muted);">Total Quote:</span> <strong id="sumTotal" style="color:var(--emerald-bright);font-size:1rem;">$0.00</strong></span>
      </div>
    </section>

    <section class="desk">
      <article class="paper theme-executive" id="paperDoc"></article>
    </section>
  </main>

  <div class="toast" id="toast"></div>

  <script id="sf-offline-niches" type="application/json">${embeddedNiches}</script>
  <script id="sf-offline-guides" type="application/json">${embeddedGuides}</script>
  <script>
    (function () {
      const NICHES = JSON.parse(document.getElementById('sf-offline-niches').textContent || '[]');
      const GUIDES = JSON.parse(document.getElementById('sf-offline-guides').textContent || '[]');
      const STORAGE_PREFIX = 'scopeforge_offline_v1_';
      const PRESETS_KEY = 'scopeforge_offline_presets_v1';
      const PIPELINE_KEY = 'scopeforge_offline_pipeline_v1';
      const LEDGER_KEY = 'scopeforge_offline_ledger_v1';
      const TEAM_SYNC_CFG_KEY = 'scopeforge_team_sync_cfg_v1';
      const BANK_FEED_CFG_KEY = 'scopeforge_bank_feed_cfg_v1';
      const PORTAL_CFG_KEY = 'scopeforge_portal_cfg_v1';
      const AI_CFG_KEY = 'scopeforge_offline_ai_cfg_v1';

      const PROVIDER_DEFAULTS = {
        openrouter: { endpoint: 'https://openrouter.ai/api/v1/chat/completions', model: 'openrouter/free' },
        openai: { endpoint: 'https://api.openai.com/v1/chat/completions', model: 'gpt-5-nano' },
        anthropic: { endpoint: 'https://api.anthropic.com/v1/messages', model: 'claude-haiku-4-5-20251001' },
        gemini: { endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent', model: 'gemini-2.5-flash' },
        ollama: { endpoint: 'http://localhost:11434/v1/chat/completions', model: 'llama3.2' },
        custom: { endpoint: 'https://api.example.com/v1/chat/completions', model: 'default-model' },
      };

      const PROVIDER_PRESETS = {
        openrouter: [
          { id: 'openrouter/free', label: '[FREE $0] Auto Free Router — picks best live free model' },
          { id: 'google/gemma-4-31b-it:free', label: '[FREE $0] Google Gemma 4 31B (262K ctx · top quality)' },
          { id: 'google/gemma-4-26b-a4b-it:free', label: '[FREE $0] Google Gemma 4 26B A4B (262K ctx · fast)' },
          { id: 'nvidia/nemotron-3-ultra-550b-a55b:free', label: '[FREE $0] NVIDIA Nemotron 3 Ultra 550B (1M ctx)' },
          { id: 'nvidia/nemotron-3.5-lightning:free', label: '[FREE $0] NVIDIA Nemotron 3.5 Lightning (1M ctx · instant)' },
          { id: 'qwen/qwen3.7-flash', label: '[BUDGET $5 ≈ 32k scopes] Qwen 3.7 Flash ($0.03/$0.13 per 1M)' },
          { id: 'deepseek/deepseek-v4-flash', label: '[BUDGET $5 ≈ 19.8k scopes] DeepSeek V4 Flash ($0.09/$0.18 per 1M)' },
          { id: 'openai/gpt-5-nano', label: '[BUDGET $5 ≈ 11.3k scopes] OpenAI GPT-5 Nano ($0.05/$0.40 per 1M)' },
          { id: 'google/gemini-2.5-flash-lite', label: '[BUDGET $5 ≈ 10.4k scopes] Gemini 2.5 Flash Lite ($0.10/$0.40 per 1M)' },
          { id: 'anthropic/claude-haiku-5.5', label: '[BUDGET $5 ≈ 8.6k scopes] Claude Haiku 5.5 ($0.10/$0.50 per 1M)' },
          { id: 'deepseek/deepseek-v3.2', label: '[BUDGET $5 ≈ 8.5k scopes] DeepSeek V3.2 ($0.26/$0.38 per 1M)' },
          { id: 'openai/gpt-4o-mini', label: '[BUDGET $5 ≈ 6.9k scopes] OpenAI GPT-4o-mini ($0.15/$0.60 per 1M)' },
        ],
        openai: [
          { id: 'gpt-5-nano', label: 'GPT-5 Nano ($0.05/$0.40 per 1M · ultra cheap)' },
          { id: 'gpt-4.1-mini', label: 'GPT-4.1 Mini (balanced speed & JSON accuracy)' },
          { id: 'gpt-4o-mini', label: 'GPT-4o-mini ($0.15/$0.60 per 1M)' },
        ],
        anthropic: [
          { id: 'claude-haiku-4-5-20251001', label: 'Claude Haiku (fast & low cost)' },
          { id: 'claude-sonnet-4-20250514', label: 'Claude Sonnet 4 (premium writing)' },
        ],
        gemini: [
          { id: 'gemini-2.5-flash-lite', label: 'Gemini 2.5 Flash Lite (Free AI Studio Tier + ultra-cheap)' },
          { id: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash (Free AI Studio Tier + best speed)' },
        ],
        ollama: [
          { id: 'llama3.2', label: '[OFFLINE $0] Llama 3.2 (fast local)' },
          { id: 'qwen2.5:14b', label: '[OFFLINE $0] Qwen 2.5 14B (strong JSON)' },
          { id: 'gemma3:12b', label: '[OFFLINE $0] Gemma 3 12B' },
        ],
        custom: [
          { id: 'default-model', label: 'Custom OpenAI-Compatible Model ID' },
        ],
      };

      const nicheFilter = document.getElementById('nicheFilter');
      const nicheSelect = document.getElementById('nicheSelect');
      const themeSelect = document.getElementById('themeSelect');
      const paperDoc = document.getElementById('paperDoc');
      const delivList = document.getElementById('delivList');
      const msList = document.getElementById('msList');
      const msWarn = document.getElementById('msWarn');
      const exclList = document.getElementById('exclList');
      const intakeList = document.getElementById('intakeList');
      const invScopeSelect = document.getElementById('invScopeSelect');
      const invAmountLabel = document.getElementById('invAmountLabel');
      const pipelineList = document.getElementById('pipelineList');
      const presetsList = document.getElementById('presetsList');
      const offlineToolSelect = document.getElementById('offlineToolSelect');
      const offlineToolBody = document.getElementById('offlineToolBody');
      const offlineGuideSelect = document.getElementById('offlineGuideSelect');
      const offlineGuideBody = document.getElementById('offlineGuideBody');
      const toastEl = document.getElementById('toast');

      function dlFile(content, mime, name) {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob(mime === 'application/msword' ? ['\\ufeff', content] : [content], { type: mime }));
        a.download = name;
        a.click();
        URL.revokeObjectURL(a.href);
      }

      function openPrintWin(html) {
        const w = window.open('', '_blank');
        if (!w) { showToast('Pop-up blocked — allow pop-ups or download .doc / copy Markdown.'); return; }
        w.document.open(); w.document.write(html); w.document.close(); w.focus();
        setTimeout(() => w.print(), 220);
      }

      function safeUrl(u) {
        const s = String(u || '').trim();
        return /^https?:\\/\\/\\S+$/i.test(s) ? s : '';
      }

      function defaultQuestions(title) {
        const label = (title || 'this project').trim();
        return [
          'What primary business outcome makes ' + label + ' a clear win 90 days after launch?',
          'What is your target launch window and any fixed external campaign deadline?',
          'Who is the single primary stakeholder approving milestone sign-offs?',
          'Which brand guidelines, logins, analytics, or copy assets are ready at kickoff?',
          'Which integrations, pages, or legacy items are explicitly excluded from Phase 1?',
          'Who handles Accounts Payable and preferred invoice settlement (ACH, card, wire)?',
        ];
      }

      function showToast(msg) {
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        clearTimeout(window.__sfToast);
        window.__sfToast = setTimeout(() => toastEl.classList.remove('show'), 2400);
      }

      function esc(str) {
        return String(str ?? '')
          .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
          .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
      }

      function roundMoney(v) { return Math.round((v + Number.EPSILON) * 100) / 100; }

      const ZERO_DEC_CURRENCIES = new Set(${JSON.stringify(zeroDecCodes)});
      function fmtMoney(amount, currency) {
        const safeAmt = Number.isFinite(Number(amount)) ? Number(amount) : 0;
        const code = String(currency || 'USD').trim().toUpperCase() || 'USD';
        const locale = code === 'EUR' ? 'de-DE' : code === 'GBP' ? 'en-GB' : 'en-US';
        const decimals = ZERO_DEC_CURRENCIES.has(code) ? 0 : 2;
        try {
          return new Intl.NumberFormat(locale, { style: 'currency', currency: code, minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(safeAmt);
        } catch {
          return code + ' ' + safeAmt.toFixed(decimals);
        }
      }

      function populateNicheSelect(query) {
        const q = (query || '').trim().toLowerCase();
        const filtered = q
          ? NICHES.filter((n) => (n.name + ' ' + n.shortName + ' ' + n.category + ' ' + n.slug).toLowerCase().includes(q))
          : NICHES;
        const prev = nicheSelect.value;
        nicheSelect.innerHTML = '';
        (filtered.length ? filtered : NICHES).forEach((n) => {
          const opt = document.createElement('option');
          opt.value = n.slug;
          opt.textContent = n.category + ' — ' + n.name;
          nicheSelect.appendChild(opt);
        });
        if (prev && [...nicheSelect.options].some((o) => o.value === prev)) nicheSelect.value = prev;
      }
      populateNicheSelect('');
      nicheFilter.addEventListener('input', () => {
        const prev = nicheSelect.value;
        populateNicheSelect(nicheFilter.value);
        if (nicheSelect.value && nicheSelect.value !== prev) {
          nicheSelect.dispatchEvent(new Event('change'));
        }
      });

      function makeState(niche) {
        return {
          nicheSlug: niche.slug,
          projectTitle: niche.name,
          providerName: 'Your Studio Name',
          providerEmail: '',
          clientName: 'Client Representative',
          clientCompany: 'Client Company LLC',
          clientEmail: '',
          bookingUrl: '',
          paymentDetails: niche.paymentTerms,
          invoiceNumber: 'INV-2026-001',
          intakeQuestions: defaultQuestions(niche.name),
          issueDate: new Date().toISOString().slice(0, 10),
          validDays: 14,
          currency: 'USD',
          taxPercent: 0,
          rushFeePercent: 0,
          revisionRounds: niche.defaultRevisionRounds,
          deliverables: JSON.parse(JSON.stringify(niche.deliverables)),
          milestones: JSON.parse(JSON.stringify(niche.milestones)),
          outOfScope: [...niche.outOfScope],
          paymentTerms: niche.paymentTerms,
          notes: '',
          brandAccentColor: '#10b981',
          brandLogoDataUrl: '',
        };
      }

      let currentNiche = NICHES[0];
      let state = loadState(currentNiche);

      function loadState(niche) {
        try {
          const raw = localStorage.getItem(STORAGE_PREFIX + niche.slug);
          if (raw) return { ...makeState(niche), ...JSON.parse(raw) };
        } catch {}
        return makeState(niche);
      }

      function saveState() {
        try { localStorage.setItem(STORAGE_PREFIX + currentNiche.slug, JSON.stringify(state)); } catch {}
      }

      function computeTotals() {
        const inc = state.deliverables.filter((d) => d.included);
        const totalHours = roundMoney(inc.reduce((s, d) => s + Math.max(0, Number(d.hours) || 0), 0));
        const subtotal = roundMoney(inc.reduce((s, d) => s + Math.max(0, Number(d.hours) || 0) * Math.max(0, Number(d.rate) || 0), 0));
        const rush = roundMoney(subtotal * (Math.max(0, Number(state.rushFeePercent) || 0) / 100));
        const taxable = roundMoney(subtotal + rush);
        const tax = roundMoney(taxable * (Math.max(0, Number(state.taxPercent) || 0) / 100));
        const grandTotal = roundMoney(taxable + tax);
        const msPct = roundMoney(state.milestones.reduce((s, m) => s + Math.max(0, Number(m.percentage) || 0), 0));
        let alloc = 0;
        const milestones = state.milestones.map((m, idx) => {
          const pct = Math.max(0, Number(m.percentage) || 0);
          const isLast = idx === state.milestones.length - 1 && Math.abs(msPct - 100) < 0.01;
          const amount = isLast ? roundMoney(grandTotal - alloc) : roundMoney(grandTotal * (pct / 100));
          alloc = roundMoney(alloc + amount);
          return { ...m, percentage: pct, amount };
        });
        return { includedCount: inc.length, totalHours, subtotal, rush, tax, grandTotal, msPct, milestones };
      }

      function renderEditors() {
        document.querySelectorAll('[data-bind]').forEach((el) => {
          const k = el.dataset.bind;
          if (state[k] !== undefined) el.value = String(state[k]);
        });
        delivList.innerHTML = state.deliverables.map((d, i) => \`
          <div class="deliv-row \${d.included ? '' : 'excluded'}" data-di="\${i}">
            <div class="deliv-top">
              <input type="checkbox" \${d.included ? 'checked' : ''} data-df="included" />
              <input type="text" value="\${esc(d.title)}" data-df="title" />
              <input type="number" class="mono" min="0" step="0.5" value="\${d.hours}" data-df="hours" style="text-align:right;" />
              <input type="number" class="mono" min="0" step="5" value="\${d.rate}" data-df="rate" style="text-align:right;" />
              <button type="button" class="btn" data-dr="\${i}">✕</button>
            </div>
            <input type="text" value="\${esc(d.description)}" data-df="description" style="width:100%;margin-top:0.4rem;font-size:0.79rem;color:var(--muted);" />
          </div>\`).join('');
        msList.innerHTML = state.milestones.map((m, i) => \`
          <div class="ms-row" data-mi="\${i}">
            <input type="text" value="\${esc(m.label)}" data-mf="label" />
            <input type="number" class="mono" min="0" max="100" value="\${m.percentage}" data-mf="percentage" style="text-align:right;" />
            <input type="text" value="\${esc(m.timing)}" data-mf="timing" />
            <button type="button" class="btn" data-mr="\${i}">✕</button>
          </div>\`).join('');
        exclList.innerHTML = state.outOfScope.map((c, i) => \`
          <div class="excl-row">
            <input type="text" value="\${esc(c)}" data-ei="\${i}" />
            <button type="button" class="btn" data-er="\${i}">✕</button>
          </div>\`).join('');
        intakeList.innerHTML = (state.intakeQuestions || []).map((q, i) => \`
          <div class="excl-row">
            <input type="text" value="\${esc(q)}" data-qi="\${i}" />
            <button type="button" class="btn" data-qr="\${i}">✕</button>
          </div>\`).join('');
      }

      function getInvSel() {
        const t = computeTotals();
        const v = invScopeSelect.value || 'full';
        if (v.startsWith('ms:')) {
          const m = t.milestones[Number(v.slice(3))];
          if (m) return { label: m.label + ' (' + m.percentage + '%)', amount: m.amount };
        }
        return { label: null, amount: t.grandTotal };
      }

      function syncInvControls() {
        const t = computeTotals();
        const prev = invScopeSelect.value || 'full';
        invScopeSelect.innerHTML = '<option value="full">Full Quote (' + esc(fmtMoney(t.grandTotal, state.currency)) + ')</option>' +
          t.milestones.map((m, i) => '<option value="ms:' + i + '">' + esc(m.label) + ' (' + m.percentage + '% — ' + esc(fmtMoney(m.amount, state.currency)) + ')</option>').join('');
        if ([...invScopeSelect.options].some((o) => o.value === prev)) invScopeSelect.value = prev;
        invAmountLabel.textContent = fmtMoney(getInvSel().amount, state.currency);
      }

      function getPipe() {
        try { return JSON.parse(localStorage.getItem(PIPELINE_KEY) || '[]'); } catch { return []; }
      }
      function savePipe(list) { localStorage.setItem(PIPELINE_KEY, JSON.stringify(list)); }

      const pipeRepFilter = document.getElementById('pipeRepFilter');
      const dealOwnerInput = document.getElementById('dealOwnerInput');

      function renderPipe() {
        const all = getPipe();
        const reps = [...new Set(all.map((d) => (d.owner || 'Owner').trim()))];
        const prevRep = pipeRepFilter.value || 'all';
        pipeRepFilter.innerHTML = '<option value="all">All Reps (' + all.length + ')</option>' +
          reps.map((r) => '<option value="' + esc(r) + '">' + esc(r) + '</option>').join('');
        if ([...pipeRepFilter.options].some((o) => o.value === prevRep)) pipeRepFilter.value = prevRep;

        const list = pipeRepFilter.value === 'all' ? all : all.filter((d) => (d.owner || 'Owner').trim() === pipeRepFilter.value);
        let open = 0, paid = 0;
        list.forEach((d) => { if (d.stage === 'paid') paid += Number(d.amount) || 0; else open += Number(d.amount) || 0; });
        const cur = list[0]?.currency || state.currency;
        document.getElementById('pipeOpen').textContent = fmtMoney(open, cur);
        document.getElementById('pipePaid').textContent = fmtMoney(paid, cur);
        document.getElementById('pipeCount').textContent = String(list.length);
        pipelineList.innerHTML = list.length ? list.map((d) => \`
          <div class="pipe-card">
            <div style="min-width:0;flex:1 1 150px;">
              <strong style="display:block;font-size:0.84rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">\${esc(d.projectTitle)} \${d.lockedBy ? '<span class="badge-offline" style="margin-left:0.35rem;color:var(--gold);">Locked by ' + esc(d.lockedBy) + '</span>' : ''}</strong>
              <span style="font-size:0.75rem;color:var(--muted);">\${esc(d.clientCompany || d.clientName)} · Rep: <strong>\${esc(d.owner || 'Owner')}</strong> · <span class="mono" style="color:var(--emerald-bright);">\${esc(fmtMoney(d.amount, d.currency))}</span></span>
            </div>
            <div style="display:flex;gap:0.35rem;align-items:center;flex-wrap:wrap;">
              <button type="button" class="btn" data-dlock="\${esc(d.id)}">\${d.lockedBy ? 'Unlock' : 'Lock'}</button>
              <select data-ds="\${esc(d.id)}" style="padding:0.25rem 0.4rem;font-size:0.75rem;">
                <option value="draft" \${d.stage === 'draft' ? 'selected' : ''}>Draft</option>
                <option value="sent" \${d.stage === 'sent' ? 'selected' : ''}>Sent</option>
                <option value="approved" \${d.stage === 'approved' ? 'selected' : ''}>Approved</option>
                <option value="paid" \${d.stage === 'paid' ? 'selected' : ''}>Paid</option>
              </select>
              <button type="button" class="btn" data-dl="\${esc(d.id)}">Load</button>
              <button type="button" class="btn btn-amber" data-drm="\${esc(d.id)}">Remind</button>
              <button type="button" class="btn" data-dd="\${esc(d.id)}">✕</button>
            </div>
          </div>\`).join('') : '<p style="color:var(--muted);font-size:0.82rem;margin:0;">No tracked deals yet. Click "+ Track Current Quote".</p>';
        renderLedger();
      }
      pipeRepFilter.onchange = renderPipe;

      function getLedger() {
        try { return JSON.parse(localStorage.getItem(LEDGER_KEY) || '[]'); } catch { return []; }
      }
      function saveLedger(items) { localStorage.setItem(LEDGER_KEY, JSON.stringify(items)); }

      const ledDateEl = document.getElementById('ledDate');
      const ledgerTaxRateEl = document.getElementById('ledgerTaxRate');
      const ledgerListEl = document.getElementById('ledgerList');
      if (ledDateEl) ledDateEl.value = new Date().toISOString().slice(0, 10);

      function renderLedger() {
        const dealsPaid = getPipe().filter((d) => d.stage === 'paid').reduce((s, d) => s + (Number(d.amount) || 0), 0);
        const entries = getLedger();
        const extraInc = entries.filter((e) => e.type === 'income').reduce((s, e) => s + (Number(e.amount) || 0), 0);
        const expenses = entries.filter((e) => e.type === 'expense' && e.deductible !== false).reduce((s, e) => s + (Number(e.amount) || 0), 0);
        const grossRev = roundMoney(dealsPaid + extraInc);
        const profit = roundMoney(grossRev - expenses);
        const taxPct = Math.min(60, Math.max(0, Number(ledgerTaxRateEl?.value) || 25));
        const taxReserve = profit > 0 ? roundMoney(profit * (taxPct / 100)) : 0;
        const cur = state.currency || 'USD';
        const revEl = document.getElementById('ledRev');
        if (!revEl) return;
        revEl.textContent = fmtMoney(grossRev, cur);
        document.getElementById('ledExp').textContent = fmtMoney(roundMoney(expenses), cur);
        document.getElementById('ledProfit').textContent = fmtMoney(profit, cur);
        document.getElementById('ledTax').textContent = fmtMoney(taxReserve, cur);

        ledgerListEl.innerHTML = entries.length ? entries.map((e) => \`
          <div class="pipe-card">
            <div style="min-width:0;flex:1 1 160px;">
              <strong style="font-size:0.82rem;color:\${e.type === 'income' ? 'var(--emerald-bright)' : '#ffffff'};">\${e.type === 'income' ? '+' : '-'}\${esc(fmtMoney(e.amount, cur))} · \${esc(e.vendor || e.category)}</strong>
              <div style="font-size:0.74rem;color:var(--muted);">\${esc(e.date)} · \${esc(e.category)}\${e.deductible === false ? ' (non-deductible)' : ''}</div>
            </div>
            <button type="button" class="btn" data-led-del="\${esc(e.id)}">✕</button>
          </div>\`).join('') : '<p style="color:var(--muted);font-size:0.8rem;margin:0;">No ledger entries yet. Track Paid deals in Pipeline, add an expense above, or import a Bank/Stripe CSV.</p>';
      }
      ledgerTaxRateEl?.addEventListener('input', renderLedger);

      function renderPaper() {
        const t = computeTotals();
        syncInvControls();
        document.getElementById('sumCount').textContent = t.includedCount;
        document.getElementById('sumHours').textContent = t.totalHours + 'h';
        document.getElementById('sumTotal').textContent = fmtMoney(t.grandTotal, state.currency);
        if (Math.abs(t.msPct - 100) > 0.01) {
          msWarn.style.display = 'block';
          msWarn.textContent = 'Milestones currently sum to ' + t.msPct + '% (target 100%).';
        } else {
          msWarn.style.display = 'none';
        }
        paperDoc.style.setProperty('--doc-accent', state.brandAccentColor || '#10b981');
        const inc = state.deliverables.filter((d) => d.included);
        const bk = safeUrl(state.bookingUrl);
        const logo = state.brandLogoDataUrl ? \`<img src="\${state.brandLogoDataUrl}" style="max-height:42px;margin-bottom:0.6rem;display:block;" />\` : '';
        paperDoc.innerHTML = \`
          <div class="doc-header">
            \${logo}
            <div class="doc-eyebrow">Scope of Work &amp; Proposal</div>
            <h1 class="doc-title">\${esc(state.projectTitle)}</h1>
            <div class="doc-meta">
              <div><strong>From:</strong> \${esc(state.providerName)}\${state.providerEmail ? ' (' + esc(state.providerEmail) + ')' : ''}</div>
              <div class="tr mono"><strong>Date:</strong> \${esc(state.issueDate)}</div>
              <div><strong>For:</strong> \${esc(state.clientName)} — \${esc(state.clientCompany)}</div>
              <div class="tr mono"><strong>Revisions:</strong> \${state.revisionRounds} round(s)</div>
              \${bk ? '<div style="grid-column:1 / -1;"><strong>Schedule Kickoff:</strong> <a href="' + esc(bk) + '" target="_blank" rel="noopener noreferrer">' + esc(bk) + '</a></div>' : ''}
            </div>
          </div>
          <div class="sec-title">01. Deliverables</div>
          <table>
            <thead><tr><th>Item</th><th class="tr">Hours</th><th class="tr">Rate</th><th class="tr">Total</th></tr></thead>
            <tbody>\${inc.map((d) => \`<tr><td><strong>\${esc(d.title)}</strong><div style="font-size:0.75rem;color:#64748b;">\${esc(d.description)}</div></td><td class="tr mono">\${d.hours}h</td><td class="tr mono">\${esc(fmtMoney(d.rate, state.currency))}</td><td class="tr mono"><strong>\${esc(fmtMoney(d.hours * d.rate, state.currency))}</strong></td></tr>\`).join('')}</tbody>
          </table>
          <div class="totals-box mono">
            <div class="tot-row"><span>Effort</span><span>\${t.totalHours}h</span></div>
            <div class="tot-row"><span>Subtotal</span><span>\${esc(fmtMoney(t.subtotal, state.currency))}</span></div>
            \${t.rush > 0 ? \`<div class="tot-row"><span>Rush (\${state.rushFeePercent}%)</span><span>\${esc(fmtMoney(t.rush, state.currency))}</span></div>\` : ''}
            \${t.tax > 0 ? \`<div class="tot-row"><span>Tax (\${state.taxPercent}%)</span><span>\${esc(fmtMoney(t.tax, state.currency))}</span></div>\` : ''}
            <div class="tot-row tot-grand"><span>Total Quote</span><span>\${esc(fmtMoney(t.grandTotal, state.currency))}</span></div>
          </div>
          <div class="sec-title">02. Payment Schedule</div>
          <div class="ms-bar">\${t.milestones.map((m) => \`<div class="ms-seg" style="width:\${Math.max(4, m.percentage)}%;"></div>\`).join('')}</div>
          <table>
            <thead><tr><th>Milestone</th><th>Timing</th><th class="tr">Share</th><th class="tr">Amount</th></tr></thead>
            <tbody>\${t.milestones.map((m) => \`<tr><td><strong>\${esc(m.label)}</strong></td><td>\${esc(m.timing)}</td><td class="tr mono">\${m.percentage}%</td><td class="tr mono"><strong>\${esc(fmtMoney(m.amount, state.currency))}</strong></td></tr>\`).join('')}</tbody>
          </table>
          <div class="sec-title">03. Revision Policy &amp; Exclusions</div>
          <div class="prot-box">
            <p style="margin:0 0 0.4rem;"><strong>Included Revisions:</strong> Up to \${state.revisionRounds} consolidated revision round(s) per milestone.</p>
            <ul style="margin:0;padding-left:1.2rem;font-size:0.79rem;color:#475569;">\${state.outOfScope.filter(Boolean).map((c) => \`<li>\${esc(c)}</li>\`).join('')}</ul>
          </div>
          <div class="sec-title">04. Payment Terms</div>
          <p style="font-size:0.8rem;color:#475569;margin:0 0 0.5rem;">\${esc(state.paymentTerms)}</p>
          \${state.notes.trim() ? \`<div class="sec-title">05. Notes</div><p style="font-size:0.8rem;color:#475569;margin:0;">\${esc(state.notes)}</p>\` : ''}
          <div class="sigs">
            <div><div class="sig-line"></div><strong>\${esc(state.providerName)}</strong><br/><span style="color:#64748b;">Provider Signature &amp; Date</span></div>
            <div><div class="sig-line"></div><strong>\${esc(state.clientName)}</strong><br/><span style="color:#64748b;">Client Signature &amp; Date</span></div>
          </div>\`;
      }

      // ================= OFFLINE 12 TOOLS ENGINE =================
      const standaloneInvLines = [
        { desc: 'Milestone 1 Deliverables', qty: 15, rate: 120 },
        { desc: 'Discovery & Architecture', qty: 5, rate: 120 },
      ];
      const tlPhases = [
        { name: 'Discovery & Architecture', days: 4 },
        { name: 'Design & Interactive Prototype', days: 5 },
        { name: 'Core Build & QA Launch', days: 8 },
      ];

      function calcTimelineOffline(startStr, phasesList) {
        function parseUtc(raw) {
          const m = /^(\\d{4})-(\\d{2})-(\\d{2})$/.exec((raw || '').trim());
          return m ? new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]))) : new Date(Date.UTC(2026, 10, 30));
        }
        function nextWd(d) {
          const c = new Date(d.getTime());
          while (c.getUTCDay() === 0 || c.getUTCDay() === 6) c.setUTCDate(c.getUTCDate() + 1);
          return c;
        }
        let cursor = nextWd(parseUtc(startStr));
        let total = 0;
        const rows = phasesList.map((p) => {
          const days = Math.max(1, Math.min(90, Math.round(Number(p.days) || 1)));
          const s = nextWd(cursor);
          const e = new Date(s.getTime());
          let rem = days - 1;
          while (rem > 0) {
            e.setUTCDate(e.getUTCDate() + 1);
            if (e.getUTCDay() !== 0 && e.getUTCDay() !== 6) rem -= 1;
          }
          total += days;
          const n = new Date(e.getTime());
          n.setUTCDate(n.getUTCDate() + 1);
          cursor = nextWd(n);
          return { name: p.name || 'Phase', days, startDate: s.toISOString().slice(0, 10), endDate: e.toISOString().slice(0, 10) };
        });
        return { rows, total, launch: rows.length ? rows[rows.length - 1].endDate : cursor.toISOString().slice(0, 10) };
      }

      function renderOfflineTool() {
        const key = offlineToolSelect.value;
        let lastOutputText = '';
        let mailtoHref = '';
        let printHtmlContent = '';

        function wireCopyPrint(getText, getHtml, getMailto) {
          const cb = offlineToolBody.querySelector('[data-ot-copy]');
          if (cb) cb.onclick = async () => { await navigator.clipboard.writeText(getText()); showToast('Copied output!'); };
          const pb = offlineToolBody.querySelector('[data-ot-print]');
          if (pb) pb.onclick = () => openPrintWin(getHtml());
          const mb = offlineToolBody.querySelector('[data-ot-mailto]');
          if (mb) mb.onclick = () => { window.location.href = getMailto(); };
        }

        if (key === 'scope-creep') {
          offlineToolBody.innerHTML = \`
            <div class="tool-box grid-2">
              <div class="field"><label>Hourly Rate ($)</label><input id="t-sc-r" type="number" value="125" class="mono" /></div>
              <div class="field"><label>Unpaid Favors / Project (hrs)</label><input id="t-sc-h" type="number" value="6" class="mono" /></div>
              <div class="field"><label>Projects / Year</label><input id="t-sc-p" type="number" value="12" class="mono" /></div>
              <div class="field"><label>Currency</label><select id="t-sc-c"><option>USD</option><option>EUR</option><option>GBP</option></select></div>
            </div>
            <div class="tool-result">
              <div class="mono" style="font-size:1.55rem;font-weight:800;color:var(--emerald-bright);" id="t-sc-out">$9,000.00 / year lost</div>
              <div id="t-sc-sub" style="font-size:0.82rem;color:var(--muted);margin-top:0.25rem;"></div>
            </div>\`;
          const upd = () => {
            const r = Math.max(10, Number(document.getElementById('t-sc-r').value) || 0);
            const h = Math.max(0, Number(document.getElementById('t-sc-h').value) || 0);
            const p = Math.max(0, Number(document.getElementById('t-sc-p').value) || 0);
            const c = document.getElementById('t-sc-c').value;
            const loss = roundMoney(r * h * p);
            document.getElementById('t-sc-out').textContent = fmtMoney(loss, c) + ' / year leaked';
            document.getElementById('t-sc-sub').textContent = roundMoney(h * p) + ' unpaid hours/yr (Break-even vs $24 Pro: ' + Math.max(1, Math.round((24 / r) * 60)) + ' mins).';
          };
          ['t-sc-r', 't-sc-h', 't-sc-p', 't-sc-c'].forEach((id) => document.getElementById(id).addEventListener('input', upd));
          upd();
        } else if (key === 'rate') {
          offlineToolBody.innerHTML = \`
            <div class="tool-box grid-2">
              <div class="field"><label>Target Net Annual Income ($)</label><input id="t-rc-inc" type="number" value="90000" class="mono" /></div>
              <div class="field"><label>Annual Software/Overhead ($)</label><input id="t-rc-ov" type="number" value="6000" class="mono" /></div>
              <div class="field"><label>Tax Reserve (%)</label><input id="t-rc-tax" type="number" value="28" class="mono" /></div>
              <div class="field"><label>Billable Utilization (%)</label><input id="t-rc-ut" type="number" value="60" class="mono" /></div>
            </div>
            <div class="tool-result">
              <div class="mono" style="font-size:1.55rem;font-weight:800;color:var(--emerald-bright);" id="t-rc-out">$117.19 / hr</div>
              <div id="t-rc-sub" style="font-size:0.82rem;color:var(--muted);margin-top:0.25rem;"></div>
            </div>\`;
          const upd = () => {
            const inc = Math.max(1000, Number(document.getElementById('t-rc-inc').value) || 0);
            const ov = Math.max(0, Number(document.getElementById('t-rc-ov').value) || 0);
            const tax = Math.min(60, Math.max(0, Number(document.getElementById('t-rc-tax').value) || 0));
            const ut = Math.min(95, Math.max(20, Number(document.getElementById('t-rc-ut').value) || 60));
            const gross = roundMoney(inc / (1 - tax / 100) + ov);
            const billHrs = Math.max(100, 48 * 40 * (ut / 100));
            const hr = roundMoney(gross / billHrs);
            document.getElementById('t-rc-out').textContent = fmtMoney(hr, state.currency || 'USD') + ' / hr minimum';
            document.getElementById('t-rc-sub').textContent = 'Day Rate (8h): ' + fmtMoney(hr * 8, state.currency || 'USD') + ' · 40h Sprint: ' + fmtMoney(hr * 40, state.currency || 'USD');
          };
          ['t-rc-inc', 't-rc-ov', 't-rc-tax', 't-rc-ut'].forEach((id) => document.getElementById(id).addEventListener('input', upd));
          upd();
        } else if (key === 'change-order') {
          offlineToolBody.innerHTML = \`
            <div class="tool-box grid-2">
              <div class="field"><label>Client Name</label><input id="t-co-cl" value="Acme Corp" /></div>
              <div class="field"><label>Original SOW</label><input id="t-co-sow" value="Website Build" /></div>
              <div class="field"><label>Added Feature</label><input id="t-co-ft" value="Custom Analytics Dashboard" /></div>
              <div class="field"><label>Extra Hours</label><input id="t-co-hr" type="number" value="10" class="mono" /></div>
              <div class="field"><label>Rate ($/hr)</label><input id="t-co-rt" type="number" value="130" class="mono" /></div>
              <div class="field"><label>Timeline Shift (Days)</label><input id="t-co-dy" type="number" value="4" class="mono" /></div>
            </div>
            <div class="tool-result">
              <pre id="t-co-out" style="white-space:pre-wrap;font-size:0.79rem;margin:0;color:#e2e8f0;"></pre>
              <button type="button" class="btn btn-amber" style="margin-top:0.65rem;" data-ot-copy>Copy Change Order</button>
            </div>\`;
          const upd = () => {
            const h = Number(document.getElementById('t-co-hr').value) || 0;
            const r = Number(document.getElementById('t-co-rt').value) || 0;
            lastOutputText = '# CHANGE ORDER ADDENDUM\\nClient: ' + document.getElementById('t-co-cl').value +
              '\\nReference SOW: ' + document.getElementById('t-co-sow').value +
              '\\nAdded Scope: ' + document.getElementById('t-co-ft').value +
              ' (' + h + 'h @ ' + fmtMoney(r, state.currency || 'USD') + '/hr = ' + fmtMoney(h * r, state.currency || 'USD') + ')' +
              '\\nLaunch Shift: +' + (Number(document.getElementById('t-co-dy').value) || 0) + ' business days';
            document.getElementById('t-co-out').textContent = lastOutputText;
          };
          ['t-co-cl', 't-co-sow', 't-co-ft', 't-co-hr', 't-co-rt', 't-co-dy'].forEach((id) => document.getElementById(id).addEventListener('input', upd));
          upd();
          wireCopyPrint(() => lastOutputText);
        } else if (key === 'invoice') {
          offlineToolBody.innerHTML = \`
            <div class="tool-box grid-2">
              <div class="field"><label>Invoice #</label><input id="t-in-num" value="INV-2026-099" class="mono" /></div>
              <div class="field"><label>Tax %</label><input id="t-in-tax" type="number" value="0" class="mono" /></div>
              <div class="field"><label>Client Name</label><input id="t-in-cl" value="Acme SaaS LLC" /></div>
              <div class="field"><label>Client Email</label><input id="t-in-em" value="ap@acme.com" /></div>
            </div>
            <div id="t-in-lines" style="margin-bottom:0.6rem;"></div>
            <div style="display:flex;gap:0.45rem;flex-wrap:wrap;margin-bottom:0.7rem;">
              <button type="button" class="btn" id="t-in-add">+ Add Line</button>
              <button type="button" class="btn btn-primary" data-ot-print>Print / PDF</button>
              <button type="button" class="btn btn-amber" data-ot-mailto>Reminder (mailto:)</button>
            </div>
            <div class="tool-result mono" id="t-in-tot" style="font-size:1.35rem;font-weight:800;color:var(--emerald-bright);">$0.00</div>\`;
          const renderIn = () => {
            document.getElementById('t-in-lines').innerHTML = standaloneInvLines.map((l, i) => \`
              <div class="ms-row" style="grid-template-columns:minmax(0,1.6fr) 65px 75px auto;">
                <input value="\${esc(l.desc)}" data-il-f="desc" data-il-i="\${i}" />
                <input type="number" value="\${l.qty}" data-il-f="qty" data-il-i="\${i}" class="mono" />
                <input type="number" value="\${l.rate}" data-il-f="rate" data-il-i="\${i}" class="mono" />
                <button type="button" class="btn" data-il-del="\${i}">✕</button>
              </div>\`).join('');
            document.querySelectorAll('[data-il-i]').forEach((el) => {
              el.oninput = () => {
                const i = Number(el.dataset.ilI);
                standaloneInvLines[i][el.dataset.ilF] = el.type === 'number' ? Number(el.value) || 0 : el.value;
                calcIn();
              };
            });
            document.querySelectorAll('[data-il-del]').forEach((b) => {
              b.onclick = () => { if (standaloneInvLines.length > 1) { standaloneInvLines.splice(Number(b.dataset.ilDel), 1); renderIn(); calcIn(); } };
            });
          };
          const calcIn = () => {
            const sub = standaloneInvLines.reduce((s, l) => s + l.qty * l.rate, 0);
            const tax = roundMoney(sub * ((Number(document.getElementById('t-in-tax').value) || 0) / 100));
            const tot = roundMoney(sub + tax);
            document.getElementById('t-in-tot').textContent = 'Invoice Total: ' + fmtMoney(tot, state.currency || 'USD');
            printHtmlContent = '<!doctype html><html><body style="font-family:sans-serif;max-width:720px;margin:0 auto;padding:30px;"><h1>Invoice #' + esc(document.getElementById('t-in-num').value) + '</h1><p>Bill To: ' + esc(document.getElementById('t-in-cl').value) + '</p><table style="width:100%;border-collapse:collapse;">' +
              standaloneInvLines.map((l) => '<tr><td style="padding:8px;border-bottom:1px solid #ddd;">' + esc(l.desc) + '</td><td style="text-align:right;padding:8px;border-bottom:1px solid #ddd;">' + fmtMoney(l.qty * l.rate, state.currency || 'USD') + '</td></tr>').join('') +
              '</table><h2>Total Due: ' + fmtMoney(tot, state.currency || 'USD') + '</h2></body></html>';
            mailtoHref = 'mailto:' + encodeURIComponent(document.getElementById('t-in-em').value) + '?subject=' + encodeURIComponent('Invoice ' + document.getElementById('t-in-num').value) + '&body=' + encodeURIComponent('Hi, please find attached Invoice ' + document.getElementById('t-in-num').value + ' for ' + fmtMoney(tot, state.currency || 'USD') + '.');
          };
          document.getElementById('t-in-add').onclick = () => { standaloneInvLines.push({ desc: 'New Line Item', qty: 1, rate: 150 }); renderIn(); calcIn(); };
          ['t-in-num', 't-in-tax', 't-in-cl', 't-in-em'].forEach((id) => document.getElementById(id).addEventListener('input', calcIn));
          renderIn(); calcIn();
          wireCopyPrint(null, () => printHtmlContent, () => mailtoHref);
        } else if (key === 'retainer') {
          offlineToolBody.innerHTML = \`
            <div class="tool-box grid-2">
              <div class="field"><label>Base Rate ($/hr)</label><input id="t-rt-r" type="number" value="125" class="mono" /></div>
              <div class="field"><label>Silver Hours / Mo</label><input id="t-rt-h" type="number" value="20" class="mono" /></div>
              <div class="field"><label>Retainer Discount %</label><input id="t-rt-d" type="number" value="10" class="mono" /></div>
            </div>
            <div class="tool-result" id="t-rt-out"></div>
            <button type="button" class="btn btn-amber" style="margin-top:0.6rem;" data-ot-copy>Copy 3-Tier Markdown</button>\`;
          const upd = () => {
            const rate = Math.max(10, Number(document.getElementById('t-rt-r').value) || 100);
            const hrs = Math.max(4, Number(document.getElementById('t-rt-h').value) || 20);
            const disc = Math.min(35, Math.max(0, Number(document.getElementById('t-rt-d').value) || 0));
            const tiers = [
              { n: 'Bronze (Maintenance)', h: Math.round(hrs * 0.6), d: 0 },
              { n: 'Silver (Core Growth)', h: hrs, d: disc },
              { n: 'Gold (Priority Dedicated)', h: Math.round(hrs * 1.5), d: Math.min(35, disc + 5) },
            ].map((t) => {
              const eff = roundMoney(rate * (1 - t.d / 100));
              const mo = roundMoney(t.h * eff);
              return { ...t, eff, mo, yr: roundMoney(mo * 12) };
            });
            document.getElementById('t-rt-out').innerHTML = tiers.map((t) =>
              '<div style="display:flex;justify-content:space-between;padding:0.35rem 0;border-bottom:1px solid rgba(255,255,255,0.08);"><span><strong>' + t.n + '</strong> (' + t.h + 'h/mo @ ' + fmtMoney(t.eff, state.currency || 'USD') + ')</span><strong class="mono" style="color:var(--emerald-bright);">' + fmtMoney(t.mo, state.currency || 'USD') + '/mo</strong></div>'
            ).join('');
            lastOutputText = tiers.map((t) => '- **' + t.n + ':** ' + fmtMoney(t.mo, state.currency || 'USD') + '/mo (' + t.h + 'h/mo, ' + fmtMoney(t.yr, state.currency || 'USD') + '/yr)').join('\\n');
          };
          ['t-rt-r', 't-rt-h', 't-rt-d'].forEach((id) => document.getElementById(id).addEventListener('input', upd));
          upd();
          wireCopyPrint(() => lastOutputText);
        } else if (key === 'late-fee') {
          offlineToolBody.innerHTML = \`
            <div class="tool-box grid-2">
              <div class="field"><label>Overdue Invoice Amount ($)</label><input id="t-lf-a" type="number" value="3500" class="mono" /></div>
              <div class="field"><label>Days Overdue</label><input id="t-lf-d" type="number" value="21" class="mono" /></div>
              <div class="field"><label>Monthly Interest %</label><input id="t-lf-p" type="number" step="0.5" value="1.5" class="mono" /></div>
              <div class="field"><label>Flat Admin Fee ($)</label><input id="t-lf-f" type="number" value="50" class="mono" /></div>
            </div>
            <div class="tool-result">
              <div class="mono" style="font-size:1.5rem;font-weight:800;color:var(--gold);" id="t-lf-out">$3,586.75 Due</div>
              <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.6rem;">
                <button type="button" class="btn btn-amber" data-ot-copy>Copy Reminder</button>
                <button type="button" class="btn" data-ot-mailto>Open Email App (mailto:)</button>
              </div>
            </div>\`;
          const upd = () => {
            const amt = Math.max(0, Number(document.getElementById('t-lf-a').value) || 0);
            const days = Math.max(0, Number(document.getElementById('t-lf-d').value) || 0);
            const pct = Math.max(0, Number(document.getElementById('t-lf-p').value) || 0);
            const flat = days > 0 ? Math.max(0, Number(document.getElementById('t-lf-f').value) || 0) : 0;
            const interest = roundMoney(amt * (pct / 100) * (days / 30));
            const tot = roundMoney(amt + flat + interest);
            document.getElementById('t-lf-out').textContent = 'Updated Balance: ' + fmtMoney(tot, state.currency || 'USD') + ' (+' + fmtMoney(flat + interest, state.currency || 'USD') + ' fee)';
            lastOutputText = 'Friendly notice: Invoice balance of ' + fmtMoney(amt, state.currency || 'USD') + ' is ' + days + ' days overdue. Updated balance including late fee is ' + fmtMoney(tot, state.currency || 'USD') + '.';
            mailtoHref = 'mailto:?subject=' + encodeURIComponent('Overdue Invoice Notice') + '&body=' + encodeURIComponent(lastOutputText);
          };
          ['t-lf-a', 't-lf-d', 't-lf-p', 't-lf-f'].forEach((id) => document.getElementById(id).addEventListener('input', upd));
          upd();
          wireCopyPrint(() => lastOutputText, null, () => mailtoHref);
        } else if (key === 'contract') {
          offlineToolBody.innerHTML = \`
            <div class="tool-box grid-2">
              <div class="field"><label>Provider</label><input id="t-ct-p" value="\${esc(state.providerName)}" /></div>
              <div class="field"><label>Client</label><input id="t-ct-c" value="\${esc(state.clientCompany)}" /></div>
              <div class="field"><label>Fee ($)</label><input id="t-ct-f" type="number" value="\${computeTotals().grandTotal}" class="mono" /></div>
              <div class="field"><label>Kill Fee %</label><input id="t-ct-k" type="number" value="25" class="mono" /></div>
            </div>
            <div class="tool-result">
              <pre id="t-ct-out" style="white-space:pre-wrap;font-size:0.78rem;margin:0;color:#e2e8f0;max-height:240px;overflow-y:auto;"></pre>
              <div style="display:flex;gap:0.5rem;margin-top:0.65rem;">
                <button type="button" class="btn btn-amber" data-ot-copy>Copy Contract</button>
                <button type="button" class="btn btn-primary" data-ot-print>Print / PDF</button>
              </div>
            </div>\`;
          const upd = () => {
            const p = document.getElementById('t-ct-p').value;
            const c = document.getElementById('t-ct-c').value;
            const f = Number(document.getElementById('t-ct-f').value) || 0;
            const k = Number(document.getElementById('t-ct-k').value) || 25;
            lastOutputText = '# Service Agreement\\nProvider: ' + p + '\\nClient: ' + c + '\\nTotal Fee: ' + fmtMoney(f, state.currency || 'USD') + ' (50% deposit, 50% final delivery)\\nIP Transfer: Assigns strictly upon 100% cleared payment.\\nKill Fee: ' + k + '% on unbilled remaining scope upon Client convenience termination.\\n\\nSigned: ________________________ Date: ________';
            document.getElementById('t-ct-out').textContent = lastOutputText;
            printHtmlContent = '<!doctype html><html><body style="font-family:sans-serif;max-width:720px;margin:0 auto;padding:30px;white-space:pre-wrap;">' + esc(lastOutputText) + '</body></html>';
          };
          ['t-ct-p', 't-ct-c', 't-ct-f', 't-ct-k'].forEach((id) => document.getElementById(id).addEventListener('input', upd));
          upd();
          wireCopyPrint(() => lastOutputText, () => printHtmlContent);
        } else if (key === 'nda') {
          offlineToolBody.innerHTML = \`
            <div class="tool-box grid-2">
              <div class="field"><label>NDA Type</label><select id="t-nd-t"><option value="Mutual">Mutual (Two-Way)</option><option value="One-Way">One-Way</option></select></div>
              <div class="field"><label>Term (Years)</label><input id="t-nd-y" type="number" value="2" class="mono" /></div>
              <div class="field"><label>Party A</label><input id="t-nd-a" value="\${esc(state.providerName)}" /></div>
              <div class="field"><label>Party B</label><input id="t-nd-b" value="\${esc(state.clientCompany)}" /></div>
            </div>
            <div class="tool-result">
              <pre id="t-nd-out" style="white-space:pre-wrap;font-size:0.78rem;margin:0;color:#e2e8f0;"></pre>
              <div style="display:flex;gap:0.5rem;margin-top:0.65rem;">
                <button type="button" class="btn btn-amber" data-ot-copy>Copy NDA</button>
                <button type="button" class="btn btn-primary" data-ot-print>Print / PDF</button>
              </div>
            </div>\`;
          const upd = () => {
            lastOutputText = '# ' + document.getElementById('t-nd-t').value + ' Non-Disclosure Agreement\\nParty A: ' + document.getElementById('t-nd-a').value + '\\nParty B: ' + document.getElementById('t-nd-b').value + '\\nTerm: ' + (Number(document.getElementById('t-nd-y').value) || 2) + ' year(s) from disclosure.\\nPurpose: Evaluating and executing proposed commercial consulting engagement.\\n\\nSigned: ________________________ Date: ________';
            document.getElementById('t-nd-out').textContent = lastOutputText;
            printHtmlContent = '<!doctype html><html><body style="font-family:sans-serif;max-width:720px;margin:0 auto;padding:30px;white-space:pre-wrap;">' + esc(lastOutputText) + '</body></html>';
          };
          ['t-nd-t', 't-nd-y', 't-nd-a', 't-nd-b'].forEach((id) => document.getElementById(id).addEventListener('input', upd));
          upd();
          wireCopyPrint(() => lastOutputText, () => printHtmlContent);
        } else if (key === 'timeline') {
          offlineToolBody.innerHTML = \`
            <div class="tool-box">
              <div class="field" style="margin-bottom:0.6rem;"><label>Kickoff Start Date</label><input id="t-tl-s" type="date" value="2026-11-30" class="mono" /></div>
              <div id="t-tl-list"></div>
            </div>
            <div class="tool-result">
              <div class="mono" style="font-weight:800;color:var(--emerald-bright);margin-bottom:0.5rem;" id="t-tl-launch"></div>
              <div id="t-tl-rows" style="font-size:0.81rem;"></div>
              <button type="button" class="btn btn-amber" style="margin-top:0.65rem;" data-ot-copy>Copy Markdown Schedule</button>
            </div>\`;
          const renderTl = () => {
            document.getElementById('t-tl-list').innerHTML = tlPhases.map((p, i) => \`
              <div class="ms-row" style="grid-template-columns:minmax(0,1fr) 72px;">
                <input value="\${esc(p.name)}" data-tlf="name" data-tli="\${i}" />
                <input type="number" min="1" value="\${p.days}" data-tlf="days" data-tli="\${i}" class="mono" />
              </div>\`).join('');
            document.querySelectorAll('[data-tli]').forEach((el) => {
              el.oninput = () => {
                const i = Number(el.dataset.tli);
                tlPhases[i][el.dataset.tlf] = el.type === 'number' ? Math.max(1, Number(el.value) || 1) : el.value;
                calcTl();
              };
            });
          };
          const calcTl = () => {
            const res = calcTimelineOffline(document.getElementById('t-tl-s').value, tlPhases);
            document.getElementById('t-tl-launch').textContent = 'Target Launch: ' + res.launch + ' (' + res.total + ' business days, weekends skipped)';
            document.getElementById('t-tl-rows').innerHTML = res.rows.map((r) => '<div>• <strong>' + esc(r.name) + '</strong>: ' + r.startDate + ' → ' + r.endDate + ' (' + r.days + 'd)</div>').join('');
            lastOutputText = res.rows.map((r) => '- **' + r.name + '** (' + r.days + 'd): ' + r.startDate + ' -> ' + r.endDate).join('\\n');
          };
          document.getElementById('t-tl-s').addEventListener('input', calcTl);
          renderTl(); calcTl();
          wireCopyPrint(() => lastOutputText);
        } else if (key === 'margin') {
          offlineToolBody.innerHTML = \`
            <div class="tool-box grid-2">
              <div class="field"><label>Quoted Fixed Fee ($)</label><input id="t-mg-f" type="number" value="8500" class="mono" /></div>
              <div class="field"><label>Estimated Team Hours</label><input id="t-mg-h" type="number" value="40" class="mono" /></div>
              <div class="field"><label>Internal Hourly Cost ($)</label><input id="t-mg-i" type="number" value="65" class="mono" /></div>
              <div class="field"><label>Contractors + Software ($)</label><input id="t-mg-c" type="number" value="1450" class="mono" /></div>
            </div>
            <div class="tool-result">
              <div class="mono" style="font-size:1.55rem;font-weight:800;color:var(--emerald-bright);" id="t-mg-out">52.4% Margin</div>
              <div id="t-mg-sub" style="font-size:0.82rem;color:var(--muted);"></div>
            </div>\`;
          const upd = () => {
            const fee = Math.max(0, Number(document.getElementById('t-mg-f').value) || 0);
            const hrs = Math.max(1, Number(document.getElementById('t-mg-h').value) || 1);
            const ic = Math.max(0, Number(document.getElementById('t-mg-i').value) || 0);
            const extra = Math.max(0, Number(document.getElementById('t-mg-c').value) || 0);
            const profit = roundMoney(fee - (hrs * ic + extra));
            const pct = fee > 0 ? roundMoney((profit / fee) * 100) : 0;
            document.getElementById('t-mg-out').textContent = pct.toFixed(1) + '% Net Margin (' + fmtMoney(profit, state.currency || 'USD') + ')';
            document.getElementById('t-mg-sub').textContent = 'Effective Hourly Return: ' + fmtMoney(roundMoney((fee - extra) / hrs), state.currency || 'USD') + '/hr';
          };
          ['t-mg-f', 't-mg-h', 't-mg-i', 't-mg-c'].forEach((id) => document.getElementById(id).addEventListener('input', upd));
          upd();
        } else if (key === 'milestones') {
          offlineToolBody.innerHTML = \`
            <div class="tool-box grid-2">
              <div class="field"><label>Total Contract Fee ($)</label><input id="t-ms-f" type="number" value="6500" class="mono" /></div>
              <div class="field"><label>Split Preset</label>
                <select id="t-ms-p"><option value="40-30-30">40 / 30 / 30</option><option value="50-50">50 / 50</option><option value="30-30-20-20">30 / 30 / 20 / 20</option><option value="25-25-25-25">25 × 4 Quarters</option></select>
              </div>
            </div>
            <div class="tool-result" id="t-ms-out"></div>
            <button type="button" class="btn btn-amber" style="margin-top:0.6rem;" data-ot-copy>Copy Schedule</button>\`;
          const mapP = { '50-50': [50, 50], '40-30-30': [40, 30, 30], '30-30-20-20': [30, 30, 20, 20], '25-25-25-25': [25, 25, 25, 25] };
          const upd = () => {
            const fee = Math.max(0, Number(document.getElementById('t-ms-f').value) || 0);
            const pcts = mapP[document.getElementById('t-ms-p').value] || [40, 30, 30];
            let alloc = 0;
            const rows = pcts.map((pct, i) => {
              const amt = i === pcts.length - 1 ? roundMoney(fee - alloc) : roundMoney((fee * pct) / 100);
              alloc = roundMoney(alloc + amt);
              return { label: 'Milestone ' + (i + 1) + ' (' + pct + '%)', amt };
            });
            document.getElementById('t-ms-out').innerHTML = rows.map((r) => '<div style="display:flex;justify-content:space-between;padding:0.25rem 0;"><span>' + r.label + '</span><strong class="mono">' + fmtMoney(r.amt, state.currency || 'USD') + '</strong></div>').join('');
            lastOutputText = rows.map((r) => '- **' + r.label + ':** ' + fmtMoney(r.amt, state.currency || 'USD')).join('\\n');
          };
          ['t-ms-f', 't-ms-p'].forEach((id) => document.getElementById(id).addEventListener('input', upd));
          upd();
          wireCopyPrint(() => lastOutputText);
        } else if (key === 'deposit-kill') {
          offlineToolBody.innerHTML = \`
            <div class="tool-box grid-2">
              <div class="field"><label>Total Fee ($)</label><input id="t-dk-f" type="number" value="8000" class="mono" /></div>
              <div class="field"><label>Deposit %</label><input id="t-dk-d" type="number" value="50" class="mono" /></div>
              <div class="field"><label>Kill Fee %</label><input id="t-dk-k" type="number" value="25" class="mono" /></div>
              <div class="field"><label>Completion %</label><input id="t-dk-c" type="number" value="40" class="mono" /></div>
            </div>
            <div class="tool-result">
              <div class="mono" style="font-size:1.5rem;font-weight:800;color:var(--gold);" id="t-dk-out">$4,400.00 Floor</div>
              <div id="t-dk-sub" style="font-size:0.82rem;color:var(--muted);"></div>
            </div>\`;
          const upd = () => {
            const f = Math.max(0, Number(document.getElementById('t-dk-f').value) || 0);
            const dep = roundMoney((f * (Math.min(100, Math.max(0, Number(document.getElementById('t-dk-d').value) || 0)))) / 100);
            const comp = roundMoney((f * (Math.min(100, Math.max(0, Number(document.getElementById('t-dk-c').value) || 0)))) / 100);
            const kpct = Math.min(100, Math.max(0, Number(document.getElementById('t-dk-k').value) || 0));
            const kf = roundMoney((Math.max(0, f - comp) * kpct) / 100);
            const payout = roundMoney(Math.max(dep, comp + kf));
            document.getElementById('t-dk-out').textContent = 'Settlement Floor: ' + fmtMoney(payout, state.currency || 'USD');
            document.getElementById('t-dk-sub').textContent = 'Deposit: ' + fmtMoney(dep, state.currency || 'USD') + ' · Kill Fee Addition: ' + fmtMoney(kf, state.currency || 'USD');
          };
          ['t-dk-f', 't-dk-d', 't-dk-k', 't-dk-c'].forEach((id) => document.getElementById(id).addEventListener('input', upd));
          upd();
        } else if (key === 'proposal') {
          offlineToolBody.innerHTML = \`
            <div class="tool-box grid-2">
              <div class="field"><label>Studio / Provider</label><input id="t-pr-st" value="\${esc(state.providerName)}" /></div>
              <div class="field"><label>Client Company</label><input id="t-pr-cl" value="\${esc(state.clientCompany)}" /></div>
              <div class="field"><label>Proposal Title</label><input id="t-pr-ti" value="\${esc(state.projectTitle)}" /></div>
              <div class="field"><label>Total Fixed Fee ($)</label><input id="t-pr-fe" type="number" value="\${computeTotals().grandTotal}" class="mono" /></div>
              <div class="field"><label>Kickoff Deposit %</label><input id="t-pr-dp" type="number" value="50" min="10" max="100" class="mono" /></div>
              <div class="field"><label>Timeline (Weeks)</label><input id="t-pr-wk" type="number" value="4" min="1" max="52" class="mono" /></div>
            </div>
            <div class="tool-result">
              <pre id="t-pr-out" style="white-space:pre-wrap;font-size:0.78rem;margin:0;color:#e2e8f0;max-height:240px;overflow-y:auto;"></pre>
              <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.65rem;">
                <button type="button" class="btn btn-amber" data-ot-copy>Copy Markdown Proposal</button>
                <button type="button" class="btn btn-primary" data-ot-print>Print / PDF</button>
              </div>
            </div>\`;
          const upd = () => {
            const st = document.getElementById('t-pr-st').value || 'Studio';
            const cl = document.getElementById('t-pr-cl').value || 'Client';
            const ti = document.getElementById('t-pr-ti').value || 'Project Proposal';
            const fe = Math.max(0, Number(document.getElementById('t-pr-fe').value) || 0);
            const dpPct = Math.min(100, Math.max(10, Number(document.getElementById('t-pr-dp').value) || 50));
            const wk = Math.max(1, Number(document.getElementById('t-pr-wk').value) || 4);
            const dpAmt = roundMoney((fe * dpPct) / 100);
            const remAmt = roundMoney(fe - dpAmt);
            lastOutputText = '# PROJECT PROPOSAL: ' + ti.toUpperCase() + '\\nPrepared by: ' + st + ' | For: ' + cl +
              '\\n\\n## 1. Deliverables\\n' + state.deliverables.filter((d) => d.included).map((d, i) => (i + 1) + '. ' + d.title + ' (' + d.hours + 'h)').join('\\n') +
              '\\n\\n## 2. Timeline & Investment\\n- Duration: ' + wk + ' week(s)\\n- Fixed Fee: ' + fmtMoney(fe, state.currency || 'USD') +
              '\\n- Milestone 1 (' + dpPct + '% Deposit): ' + fmtMoney(dpAmt, state.currency || 'USD') + '\\n- Milestone 2 (' + (100 - dpPct) + '% Final): ' + fmtMoney(remAmt, state.currency || 'USD');
            document.getElementById('t-pr-out').textContent = lastOutputText;
            printHtmlContent = '<!doctype html><html><body style="font-family:Segoe UI,sans-serif;max-width:740px;margin:0 auto;padding:32px;white-space:pre-wrap;">' + esc(lastOutputText) + '</body></html>';
          };
          ['t-pr-st', 't-pr-cl', 't-pr-ti', 't-pr-fe', 't-pr-dp', 't-pr-wk'].forEach((id) => document.getElementById(id).addEventListener('input', upd));
          upd();
          wireCopyPrint(() => lastOutputText, () => printHtmlContent);
        } else if (key === 'tax') {
          offlineToolBody.innerHTML = \`
            <div class="tool-box grid-2">
              <div class="field"><label>Annual Gross Revenue ($)</label><input id="t-tx-r" type="number" value="120000" class="mono" /></div>
              <div class="field"><label>Deductible Expenses ($)</label><input id="t-tx-e" type="number" value="18000" class="mono" /></div>
              <div class="field"><label>Mode</label><select id="t-tx-m"><option value="us-se">US Freelancer (15.3% SE + Income)</option><option value="custom">Flat Effective Rate</option></select></div>
              <div class="field"><label>Est. Income Tax %</label><input id="t-tx-i" type="number" value="18" min="0" max="60" class="mono" /></div>
            </div>
            <div class="tool-result">
              <div class="mono" style="font-size:1.5rem;font-weight:800;color:var(--gold);" id="t-tx-out">$7,868.76 / quarter</div>
              <div id="t-tx-sub" style="font-size:0.82rem;color:var(--muted);"></div>
            </div>\`;
          const upd = () => {
            const rev = Math.max(0, Number(document.getElementById('t-tx-r').value) || 0);
            const exp = Math.min(rev, Math.max(0, Number(document.getElementById('t-tx-e').value) || 0));
            const net = roundMoney(rev - exp);
            const se = document.getElementById('t-tx-m').value === 'us-se' ? roundMoney(net * 0.9235 * 0.153) : 0;
            const incPct = Math.min(60, Math.max(0, Number(document.getElementById('t-tx-i').value) || 0));
            const incTax = roundMoney(Math.max(0, net - se * 0.5) * (incPct / 100));
            const tot = roundMoney(se + incTax);
            document.getElementById('t-tx-out').textContent = 'Quarterly Tax Reserve: ' + fmtMoney(roundMoney(tot / 4), state.currency || 'USD');
            document.getElementById('t-tx-sub').textContent = 'Net Profit: ' + fmtMoney(net, state.currency || 'USD') + ' · Total Annual Tax: ' + fmtMoney(tot, state.currency || 'USD') + ' · Take-Home: ' + fmtMoney(roundMoney(Math.max(0, net - tot)), state.currency || 'USD');
          };
          ['t-tx-r', 't-tx-e', 't-tx-m', 't-tx-i'].forEach((id) => document.getElementById(id).addEventListener('input', upd));
          upd();
        } else if (key === 'pricing-tiers') {
          offlineToolBody.innerHTML = \`
            <div class="tool-box grid-2">
              <div class="field"><label>Estimated Hours</label><input id="t-pt-h" type="number" value="40" min="1" class="mono" /></div>
              <div class="field"><label>Hourly Floor ($)</label><input id="t-pt-r" type="number" value="125" min="10" class="mono" /></div>
              <div class="field"><label>Estimated Client ROI Value ($)</label><input id="t-pt-v" type="number" value="45000" min="0" class="mono" /></div>
            </div>
            <div class="tool-result" id="t-pt-out"></div>
            <button type="button" class="btn btn-amber" style="margin-top:0.6rem;" data-ot-copy>Copy 3-Tier Proposal Pricing</button>\`;
          const upd = () => {
            const hrs = Math.max(1, Number(document.getElementById('t-pt-h').value) || 1);
            const rate = Math.max(10, Number(document.getElementById('t-pt-r').value) || 100);
            const val = Math.max(0, Number(document.getElementById('t-pt-v').value) || 0);
            const fl = roundMoney(hrs * rate);
            const t1 = roundMoney(Math.max(fl * 1.1, val * 0.1));
            const t2 = roundMoney(Math.max(t1 * 1.35, val * 0.18));
            const t3 = roundMoney(Math.max(t2 * 1.45, val * 0.28));
            const tiers = [
              { n: 'Tier 1 — Essential', p: t1 },
              { n: 'Tier 2 — Growth Partner', p: t2 },
              { n: 'Tier 3 — Executive Turnkey', p: t3 },
            ];
            document.getElementById('t-pt-out').innerHTML = tiers.map((t) =>
              '<div style="display:flex;justify-content:space-between;padding:0.35rem 0;border-bottom:1px solid rgba(255,255,255,0.08);"><span><strong>' + t.n + '</strong> (' + fmtMoney(roundMoney(t.p / hrs), state.currency || 'USD') + '/hr)</span><strong class="mono" style="color:var(--emerald-bright);">' + fmtMoney(t.p, state.currency || 'USD') + '</strong></div>'
            ).join('');
            lastOutputText = tiers.map((t) => '- **' + t.n + ':** ' + fmtMoney(t.p, state.currency || 'USD') + ' (' + fmtMoney(roundMoney(t.p / hrs), state.currency || 'USD') + '/hr)').join('\\n');
          };
          ['t-pt-h', 't-pt-r', 't-pt-v'].forEach((id) => document.getElementById(id).addEventListener('input', upd));
          upd();
          wireCopyPrint(() => lastOutputText);
        } else if (key === 'onboarding') {
          offlineToolBody.innerHTML = \`
            <div class="tool-box grid-2">
              <div class="field"><label>Client</label><input id="t-ob-c" value="\${esc(state.clientCompany)}" /></div>
              <div class="field"><label>Project</label><input id="t-ob-p" value="\${esc(state.projectTitle)}" /></div>
              <div class="field"><label>Approver</label><input id="t-ob-a" value="\${esc(state.clientName)}" /></div>
              <div class="field"><label>Kickoff Date</label><input id="t-ob-d" type="date" value="\${esc(state.issueDate)}" class="mono" /></div>
            </div>
            <div class="tool-result">
              <pre id="t-ob-out" style="white-space:pre-wrap;font-size:0.78rem;margin:0;color:#e2e8f0;"></pre>
              <button type="button" class="btn btn-amber" style="margin-top:0.65rem;" data-ot-copy>Copy Onboarding Checklist</button>
            </div>\`;
          const upd = () => {
            lastOutputText = '# CLIENT ONBOARDING CHECKLIST: ' + (document.getElementById('t-ob-p').value || 'Sprint').toUpperCase() +
              '\\nClient: ' + document.getElementById('t-ob-c').value + ' · Kickoff: ' + document.getElementById('t-ob-d').value + ' · Approver: ' + document.getElementById('t-ob-a').value +
              '\\n\\n- [ ] Signed SOW & Service Agreement archived\\n- [ ] Kickoff deposit cleared\\n- [ ] DNS / CMS / Git credentials shared\\n- [ ] Brand assets & approved copy delivered\\n- [ ] Weekly async update rhythm + 2-day client SLA locked';
            document.getElementById('t-ob-out').textContent = lastOutputText;
          };
          ['t-ob-c', 't-ob-p', 't-ob-a', 't-ob-d'].forEach((id) => document.getElementById(id).addEventListener('input', upd));
          upd();
          wireCopyPrint(() => lastOutputText);
        } else if (key === 'hourly-salary') {
          offlineToolBody.innerHTML = \`
            <div class="tool-box grid-2">
              <div class="field"><label>Hourly Rate (\${esc(state.currency || 'USD')})</label><input id="t-hs-r" type="number" value="85" class="mono" /></div>
              <div class="field"><label>Work Hrs / Week</label><input id="t-hs-h" type="number" value="40" class="mono" /></div>
              <div class="field"><label>Billable Weeks / Yr</label><input id="t-hs-w" type="number" value="48" class="mono" /></div>
              <div class="field"><label>Unbillable Admin (%)</label><input id="t-hs-u" type="number" value="20" class="mono" /></div>
              <div class="field" style="grid-column:1 / -1;"><label>Freelance Overhead vs. W-2 (%)</label><input id="t-hs-o" type="number" value="15" class="mono" /></div>
            </div>
            <div class="tool-result" id="t-hs-out"></div>\`;
          const upd = () => {
            const cur = state.currency || 'USD';
            const r = Math.max(1, Number(document.getElementById('t-hs-r').value) || 75);
            const h = Math.min(84, Math.max(1, Number(document.getElementById('t-hs-h').value) || 40));
            const w = Math.min(52, Math.max(1, Number(document.getElementById('t-hs-w').value) || 48));
            const u = Math.min(80, Math.max(0, Number(document.getElementById('t-hs-u').value) || 0));
            const o = Math.min(60, Math.max(0, Number(document.getElementById('t-hs-o').value) || 0));
            const bhw = roundMoney(h * (1 - u / 100));
            const ann = roundMoney(r * bhw * w);
            const w2 = roundMoney(ann * (1 - o / 100));
            document.getElementById('t-hs-out').innerHTML =
              '<div style="font-size:0.75rem;color:var(--muted);">Projected Annual Gross (' + bhw + ' billable hrs/wk)</div>' +
              '<div class="mono" style="font-size:1.55rem;font-weight:800;color:var(--emerald-bright);">' + fmtMoney(ann, cur) + '</div>' +
              '<div style="font-size:0.83rem;margin-top:0.35rem;">8h Day Rate: <strong>' + fmtMoney(r * 8, cur) + '</strong> · Monthly: <strong>' + fmtMoney(roundMoney(ann / 12), cur) + '</strong> · W-2 Eq: <strong style="color:var(--gold);">' + fmtMoney(w2, cur) + '</strong></div>';
          };
          ['t-hs-r', 't-hs-h', 't-hs-w', 't-hs-u', 't-hs-o'].forEach((id) => document.getElementById(id).addEventListener('input', upd));
          upd();
        } else if (key === 'vat-gst') {
          offlineToolBody.innerHTML = \`
            <div class="tool-box grid-2">
              <div class="field"><label>Amount (\${esc(state.currency || 'USD')})</label><input id="t-vg-a" type="number" value="1000" class="mono" /></div>
              <div class="field"><label>Tax / VAT Rate (%)</label><input id="t-vg-p" type="number" step="0.1" value="21" class="mono" /></div>
              <div class="field" style="grid-column:1 / -1;"><label>Mode</label><select id="t-vg-m"><option value="add">Add Tax (Net -> Gross)</option><option value="remove">Remove Tax (Gross -> Net)</option></select></div>
            </div>
            <div style="display:flex;gap:0.35rem;flex-wrap:wrap;margin-bottom:0.65rem;">
              <button type="button" class="btn" data-t-vgp="21">EU 21%</button>
              <button type="button" class="btn" data-t-vgp="20">UK 20%</button>
              <button type="button" class="btn" data-t-vgp="10">AU/JP 10%</button>
              <button type="button" class="btn" data-t-vgp="18">IN 18%</button>
              <button type="button" class="btn" data-t-vgp="8.25">US 8.25%</button>
            </div>
            <div class="tool-result" id="t-vg-out"></div>\`;
          const upd = () => {
            const cur = state.currency || 'USD';
            const a = Math.max(0, roundMoney(Number(document.getElementById('t-vg-a').value) || 0));
            const p = Math.min(50, Math.max(0, Number(document.getElementById('t-vg-p').value) || 0));
            const m = document.getElementById('t-vg-m').value;
            const net = m === 'remove' ? roundMoney(a / (1 + p / 100)) : a;
            const gross = m === 'remove' ? a : roundMoney(a + a * (p / 100));
            const tax = roundMoney(gross - net);
            document.getElementById('t-vg-out').innerHTML =
              '<div style="font-size:0.75rem;color:var(--muted);">' + (m === 'remove' ? 'Extracted Net (Excl. Tax)' : 'Gross Total (Incl. Tax)') + '</div>' +
              '<div class="mono" style="font-size:1.55rem;font-weight:800;color:var(--emerald-bright);">' + fmtMoney(m === 'remove' ? net : gross, cur) + '</div>' +
              '<div style="font-size:0.83rem;margin-top:0.35rem;">Net: <strong>' + fmtMoney(net, cur) + '</strong> · Tax (' + p + '%): <strong style="color:var(--gold);">' + fmtMoney(tax, cur) + '</strong> · Gross: <strong>' + fmtMoney(gross, cur) + '</strong></div>';
          };
          ['t-vg-a', 't-vg-p', 't-vg-m'].forEach((id) => document.getElementById(id).addEventListener('input', upd));
          offlineToolBody.querySelectorAll('[data-t-vgp]').forEach((b) => {
            b.addEventListener('click', () => { document.getElementById('t-vg-p').value = b.dataset.tVgp; upd(); });
          });
          upd();
        } else if (key === 'quote') {
          offlineToolBody.innerHTML = \`
            <div class="tool-box grid-2">
              <div class="field"><label>Client</label><input id="t-qt-c" value="\${esc(state.clientCompany)}" /></div>
              <div class="field"><label>Project Quote Title</label><input id="t-qt-p" value="\${esc(state.projectTitle)}" /></div>
              <div class="field"><label>Discount (%)</label><input id="t-qt-d" type="number" value="0" class="mono" /></div>
              <div class="field"><label>Tax / VAT (%)</label><input id="t-qt-t" type="number" value="0" class="mono" /></div>
              <div class="field" style="grid-column:1 / -1;"><label>Line Items (Title | Qty | UnitPrice per line)</label><textarea id="t-qt-l" rows="3" class="mono">Discovery &amp; Wireframes | 1 | 1400\nFrontend Build &amp; CMS | 1 | 2800\nQA Sprint (hrs) | 6 | 150</textarea></div>
            </div>
            <div class="tool-result">
              <pre id="t-qt-out" style="white-space:pre-wrap;font-size:0.78rem;margin:0;color:#e2e8f0;"></pre>
              <button type="button" class="btn btn-amber" style="margin-top:0.65rem;" data-ot-copy>Copy Markdown Quote</button>
            </div>\`;
          const upd = () => {
            const cur = state.currency || 'USD';
            const disc = Math.min(90, Math.max(0, Number(document.getElementById('t-qt-d').value) || 0));
            const tax = Math.min(50, Math.max(0, Number(document.getElementById('t-qt-t').value) || 0));
            const lines = (document.getElementById('t-qt-l').value || '').split('\\n').map((s) => s.trim()).filter(Boolean);
            let sub = 0;
            const rows = lines.map((line) => {
              const parts = line.split('|').map((x) => x.trim());
              const qty = Math.max(0, Number(parts[1]) || 1);
              const unit = Math.max(0, Number(parts[2]) || 0);
              const amt = roundMoney(qty * unit);
              sub = roundMoney(sub + amt);
              return '- ' + (parts[0] || 'Item') + ' (' + qty + ' x ' + fmtMoney(unit, cur) + '): ' + fmtMoney(amt, cur);
            });
            const dAmt = roundMoney(sub * (disc / 100));
            const tAmt = roundMoney(Math.max(0, sub - dAmt) * (tax / 100));
            const grand = roundMoney(Math.max(0, sub - dAmt) + tAmt);
            lastOutputText = '# PROJECT QUOTE: ' + (document.getElementById('t-qt-p').value || 'Quote').toUpperCase() +
              '\\nFor: ' + document.getElementById('t-qt-c').value + '\\n\\n' + rows.join('\\n') +
              '\\n\\nSubtotal: ' + fmtMoney(sub, cur) + (dAmt > 0 ? '\\nDiscount (' + disc + '%): -' + fmtMoney(dAmt, cur) : '') +
              (tAmt > 0 ? '\\nTax (' + tax + '%): ' + fmtMoney(tAmt, cur) : '') + '\\nTOTAL QUOTE: ' + fmtMoney(grand, cur);
            document.getElementById('t-qt-out').textContent = lastOutputText;
          };
          ['t-qt-c', 't-qt-p', 't-qt-d', 't-qt-t', 't-qt-l'].forEach((id) => document.getElementById(id).addEventListener('input', upd));
          upd();
          wireCopyPrint(() => lastOutputText);
        } else if (key === 'timesheet') {
          offlineToolBody.innerHTML = \`
            <div class="tool-box grid-2">
              <div class="field"><label>Hourly Rate (\${esc(state.currency || 'USD')})</label><input id="t-ts-r" type="number" value="85" class="mono" /></div>
              <div class="field"><label>Overtime After (Hrs/Wk)</label><input id="t-ts-o" type="number" value="40" class="mono" /></div>
              <div class="field"><label>Overtime Multiplier</label><input id="t-ts-m" type="number" step="0.25" value="1.5" class="mono" /></div>
              <div class="field"><label>Unpaid Break / Day (Min)</label><input id="t-ts-b" type="number" step="5" value="30" class="mono" /></div>
              <div class="field" style="grid-column:1 / -1;"><label>Daily Gross Hours (Mon-Sun comma separated)</label><input id="t-ts-d" value="8,8,8.5,8,7.5,0,0" class="mono" /></div>
            </div>
            <div class="tool-result" id="t-ts-out"></div>\`;
          const upd = () => {
            const cur = state.currency || 'USD';
            const r = Math.max(0, Number(document.getElementById('t-ts-r').value) || 0);
            const otThresh = Math.max(0, Number(document.getElementById('t-ts-o').value) || 40);
            const mult = Math.max(1, Number(document.getElementById('t-ts-m').value) || 1.5);
            const brk = Math.max(0, Number(document.getElementById('t-ts-b').value) || 0);
            const rawHrs = (document.getElementById('t-ts-d').value || '').split(',').map((n) => Math.max(0, Number(n.trim()) || 0));
            const netTot = roundMoney(rawHrs.reduce((s, h) => s + (h > 0 ? Math.max(0, h - brk / 60) : 0), 0));
            const regH = roundMoney(Math.min(netTot, otThresh));
            const otH = roundMoney(Math.max(0, netTot - otThresh));
            const pay = roundMoney(regH * r + otH * r * mult);
            lastOutputText = 'DayHours=' + rawHrs.join(',') + ' | NetHrs=' + netTot + ' | Payout=' + fmtMoney(pay, cur);
            document.getElementById('t-ts-out').innerHTML =
              '<div style="font-size:0.75rem;color:var(--muted);">Weekly Net Billable Payout (' + netTot + ' hrs)</div>' +
              '<div class="mono" style="font-size:1.55rem;font-weight:800;color:var(--emerald-bright);">' + fmtMoney(pay, cur) + '</div>' +
              '<div style="font-size:0.83rem;margin-top:0.35rem;">Regular: <strong>' + regH + 'h</strong> (' + fmtMoney(roundMoney(regH * r), cur) + ') · Overtime: <strong style="color:var(--gold);">' + otH + 'h</strong> (' + fmtMoney(roundMoney(otH * r * mult), cur) + ')</div>';
          };
          ['t-ts-r', 't-ts-o', 't-ts-m', 't-ts-b', 't-ts-d'].forEach((id) => document.getElementById(id).addEventListener('input', upd));
          upd();
        }
      }

      offlineToolSelect.addEventListener('change', renderOfflineTool);
      renderOfflineTool();

      // ================= OFFLINE GUIDES ENGINE =================
      function populateGuides() {
        offlineGuideSelect.innerHTML = GUIDES.length
          ? GUIDES.map((g, i) => '<option value="' + i + '">' + esc(g.title) + ' (' + esc(g.category) + ')</option>').join('')
          : '<option value="0">All Guides Built-In</option>';
      }
      function renderGuide() {
        const g = GUIDES[Number(offlineGuideSelect.value) || 0];
        if (!g) { offlineGuideBody.innerHTML = '<p style="color:var(--muted);">No guides bundled.</p>'; return; }
        offlineGuideBody.innerHTML =
          '<div class="guide-sec"><span class="badge-offline">' + esc(g.category) + ' · ' + g.readMinutes + ' min read</span><h3 style="margin:0.5rem 0 0.35rem;">' + esc(g.title) + '</h3><p style="font-size:0.82rem;color:var(--muted);margin:0;">' + esc(g.summary) + '</p></div>' +
          g.sections.map((s) => '<div class="guide-sec"><strong style="display:block;margin-bottom:0.25rem;">' + esc(s.heading) + '</strong><p style="font-size:0.81rem;color:#cbd5e1;margin:0;">' + esc(s.body) + '</p></div>').join('') +
          '<div class="guide-sec"><strong>FAQs</strong>' + g.faqs.map((f) => '<div style="margin-top:0.45rem;font-size:0.8rem;"><strong>Q: ' + esc(f.question) + '</strong><div style="color:var(--muted);">' + esc(f.answer) + '</div></div>').join('') + '</div>';
      }
      populateGuides();
      offlineGuideSelect.addEventListener('change', renderGuide);
      renderGuide();

      function renderPresets() {
        const list = JSON.parse(localStorage.getItem(PRESETS_KEY) || '[]');
        presetsList.innerHTML = list.length ? list.map((p) => \`
          <div style="display:flex;justify-content:space-between;align-items:center;padding:0.5rem 0.7rem;border:1px solid var(--border);border-radius:8px;margin-bottom:0.4rem;">
            <span><strong>\${esc(p.name)}</strong> <span class="mono" style="font-size:0.75rem;color:var(--muted);">\${esc(p.savedAt.slice(0,10))}</span></span>
            <span style="display:flex;gap:0.4rem;">
              <button type="button" class="btn" data-lp="\${esc(p.id)}">Load</button>
              <button type="button" class="btn" data-dp="\${esc(p.id)}">✕</button>
            </span>
          </div>\`).join('') : '<p style="color:var(--muted);font-size:0.84rem;">No saved presets yet.</p>';
      }

      function syncAll() { renderEditors(); renderPaper(); renderPipe(); renderOfflineTool(); saveState(); }

      document.querySelectorAll('.tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('active', b === btn));
          document.querySelectorAll('.pane').forEach((p) => p.classList.toggle('active', p.dataset.pane === btn.dataset.tab));
        });
      });

      document.getElementById('btnAiTab').addEventListener('click', () => {
        document.querySelector('.tab[data-tab="ai"]').click();
      });

      nicheSelect.addEventListener('change', () => {
        currentNiche = NICHES.find((n) => n.slug === nicheSelect.value) || NICHES[0];
        state = loadState(currentNiche);
        syncAll();
      });

      themeSelect.addEventListener('change', () => {
        paperDoc.className = 'paper theme-' + themeSelect.value;
      });

      document.addEventListener('input', (e) => {
        const t = e.target;
        if (t.dataset.bind) {
          state[t.dataset.bind] = t.type === 'number' ? Number(t.value) || 0 : t.value;
          renderPaper();
          if (t.dataset.bind === 'currency') { renderLedger(); renderOfflineTool(); }
          saveState();
        } else if (t.dataset.df) {
          const idx = Number(t.closest('[data-di]').dataset.di);
          state.deliverables[idx][t.dataset.df] = t.type === 'checkbox' ? t.checked : t.type === 'number' ? Math.max(0, Number(t.value) || 0) : t.value;
          if (t.type === 'checkbox') t.closest('.deliv-row').classList.toggle('excluded', !t.checked);
          renderPaper(); saveState();
        } else if (t.dataset.mf) {
          const idx = Number(t.closest('[data-mi]').dataset.mi);
          state.milestones[idx][t.dataset.mf] = t.type === 'number' ? Math.max(0, Number(t.value) || 0) : t.value;
          renderPaper(); saveState();
        } else if (t.dataset.ei !== undefined) {
          state.outOfScope[Number(t.dataset.ei)] = t.value;
          renderPaper(); saveState();
        } else if (t.dataset.qi !== undefined) {
          if (!Array.isArray(state.intakeQuestions)) state.intakeQuestions = [];
          state.intakeQuestions[Number(t.dataset.qi)] = t.value;
          saveState();
        }
      });

      invScopeSelect.addEventListener('change', syncInvControls);

      document.addEventListener('change', (e) => {
        const s = e.target;
        if (s.dataset && s.dataset.ds) {
          const list = getPipe();
          const item = list.find((d) => d.id === s.dataset.ds);
          if (item) { item.stage = s.value; item.updatedAt = new Date().toISOString(); savePipe(list); renderPipe(); showToast('Stage updated.'); }
        }
      });

      function buildReminderUrl(deal) {
        const subj = encodeURIComponent('Friendly reminder: Invoice ' + (deal.invoiceNumber || 'INV-2026-001') + ' (' + deal.projectTitle + ')');
        const pay = (deal.state?.paymentDetails || state.paymentDetails || '').trim();
        const body = encodeURIComponent('Hi ' + (deal.clientName || 'there') + ',\\n\\nFriendly bump on Invoice ' + (deal.invoiceNumber || 'INV-2026-001') + ' (' + fmtMoney(deal.amount, deal.currency) + ') for "' + deal.projectTitle + '".' + (pay ? '\\n\\nPayment details: ' + pay : '') + '\\n\\nThanks!');
        return 'mailto:' + encodeURIComponent((deal.clientEmail || '').trim()) + '?subject=' + subj + '&body=' + body;
      }

      document.addEventListener('click', async (e) => {
        const b = e.target.closest('button');
        if (!b) return;
        if (b.dataset.dr !== undefined) { state.deliverables.splice(Number(b.dataset.dr), 1); syncAll(); }
        else if (b.dataset.mr !== undefined) { state.milestones.splice(Number(b.dataset.mr), 1); syncAll(); }
        else if (b.dataset.er !== undefined) { state.outOfScope.splice(Number(b.dataset.er), 1); syncAll(); }
        else if (b.dataset.qr !== undefined) { state.intakeQuestions.splice(Number(b.dataset.qr), 1); renderEditors(); saveState(); }
        else if (b.dataset.dl) {
          const f = getPipe().find((d) => d.id === b.dataset.dl);
          if (f?.state) { state = f.state; syncAll(); showToast('Loaded deal.'); }
        } else if (b.dataset.drm) {
          const f = getPipe().find((d) => d.id === b.dataset.drm);
          if (f) window.location.href = buildReminderUrl(f);
        } else if (b.dataset.dd) {
          savePipe(getPipe().filter((d) => d.id !== b.dataset.dd));
          renderPipe();
        } else if (b.dataset.dlock) {
          const me = (dealOwnerInput.value || 'Owner').trim();
          const list = getPipe();
          const d = list.find((x) => x.id === b.dataset.dlock);
          if (d) {
            if (d.lockedBy && d.lockedBy !== me) {
              if (!window.confirm('Locked by ' + d.lockedBy + '. Override lock to ' + me + '?')) return;
              d.lockedBy = me;
            } else {
              d.lockedBy = d.lockedBy ? '' : me;
            }
            d.updatedAt = new Date().toISOString();
            savePipe(list); renderPipe();
            showToast(d.lockedBy ? 'Deal locked by ' + d.lockedBy : 'Deal unlocked.');
          }
        } else if (b.dataset.ledDel) {
          saveLedger(getLedger().filter((x) => x.id !== b.dataset.ledDel));
          renderLedger();
        }
        else if (b.dataset.copyEl) {
          await navigator.clipboard.writeText(document.getElementById(b.dataset.copyEl).textContent || '');
          showToast('Copied to clipboard!');
        } else if (b.dataset.lp) {
          const list = JSON.parse(localStorage.getItem(PRESETS_KEY) || '[]');
          const found = list.find((p) => p.id === b.dataset.lp);
          if (found) { state = found.state; syncAll(); showToast('Loaded preset!'); }
        } else if (b.dataset.dp) {
          const list = JSON.parse(localStorage.getItem(PRESETS_KEY) || '[]').filter((p) => p.id !== b.dataset.dp);
          localStorage.setItem(PRESETS_KEY, JSON.stringify(list));
          renderPresets();
        }
      });

      document.getElementById('btnAddDeliv').onclick = () => { state.deliverables.push({ id: 'c-' + Date.now(), title: 'New Deliverable', description: '', hours: 4, rate: currentNiche.defaultHourlyRate, included: true }); syncAll(); };
      document.getElementById('btnAddMs').onclick = () => { state.milestones.push({ id: 'm-' + Date.now(), label: 'Milestone', percentage: 0, timing: 'Upon sign-off' }); syncAll(); };
      document.getElementById('btnAddExcl').onclick = () => { state.outOfScope.push('Third-party licenses.'); syncAll(); };
      document.getElementById('btnReset').onclick = () => { state = makeState(currentNiche); syncAll(); showToast('Reset to template defaults.'); };
      document.getElementById('btnPrint').onclick = () => window.print();
      document.getElementById('btnCopyMd').onclick = async () => {
        const t = computeTotals();
        const md = ['# Scope of Work: ' + state.projectTitle, '', ...state.deliverables.filter((d) => d.included).map((d) => '- **' + d.title + '**: ' + d.hours + 'h @ ' + fmtMoney(d.rate, state.currency)), '', '**Total Quote:** ' + fmtMoney(t.grandTotal, state.currency)].join('\\n');
        await navigator.clipboard.writeText(md);
        showToast('Markdown copied!');
      };
      document.getElementById('btnWord').onclick = () => {
        const html = '<!doctype html><html><body style="font-family:Segoe UI,sans-serif;">' + paperDoc.innerHTML + '</body></html>';
        dlFile(html, 'application/msword', (state.projectTitle || 'scope').toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.doc');
      };
      function buildOfflineIntakeHtml() {
        const ac = state.brandAccentColor || '#10b981';
        const bk = safeUrl(state.bookingUrl);
        const qs = (state.intakeQuestions || []).filter(Boolean);
        return '<!doctype html><html><head><meta charset="utf-8"><title>Intake Brief</title></head><body style="font-family:Segoe UI,sans-serif;max-width:760px;margin:0 auto;padding:32px;color:#0f172a;">' +
          '<div style="border-bottom:3px solid ' + esc(ac) + ';padding-bottom:14px;margin-bottom:20px;">' +
          '<div style="font-size:12px;text-transform:uppercase;color:' + esc(ac) + ';font-weight:700;">Client Intake &amp; Discovery Brief</div>' +
          '<h1 style="margin:4px 0 6px;">' + esc(state.projectTitle) + '</h1>' +
          '<div style="font-size:13px;color:#475569;">From: ' + esc(state.providerName) + ' | For: ' + esc(state.clientName) + (bk ? ' | Kickoff: <a href="' + esc(bk) + '">' + esc(bk) + '</a>' : '') + '</div></div>' +
          qs.map((q, i) => '<div style="margin-bottom:14px;padding:10px 12px;border:1px solid #cbd5e1;border-radius:8px;"><strong>' + (i + 1) + '. ' + esc(q) + '</strong><div style="border-bottom:1px dashed #cbd5e1;height:22px;"></div></div>').join('') +
          '</body></html>';
      }
      function buildOfflineInvoiceHtml() {
        const t = computeTotals();
        const sel = getInvSel();
        const ac = state.brandAccentColor || '#10b981';
        const inv = (state.invoiceNumber || 'INV-2026-001').trim();
        const days = Math.max(1, Number(document.getElementById('invDueDays').value) || 14);
        const due = new Date(Date.now() + days * 86400000).toISOString().slice(0, 10);
        const rows = sel.label
          ? '<tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;"><strong>' + esc(sel.label) + ' — ' + esc(state.projectTitle) + '</strong></td><td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:right;">' + esc(fmtMoney(sel.amount, state.currency)) + '</td></tr>'
          : state.deliverables.filter((d) => d.included).map((d) => '<tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;"><strong>' + esc(d.title) + '</strong> (' + d.hours + 'h)</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:right;">' + esc(fmtMoney(d.hours * d.rate, state.currency)) + '</td></tr>').join('');
        return '<!doctype html><html><head><meta charset="utf-8"><title>Invoice ' + esc(inv) + '</title></head><body style="font-family:Segoe UI,sans-serif;max-width:760px;margin:0 auto;padding:32px;color:#0f172a;">' +
          '<div style="border-bottom:3px solid ' + esc(ac) + ';padding-bottom:14px;margin-bottom:20px;">' +
          '<div style="font-size:12px;text-transform:uppercase;color:' + esc(ac) + ';font-weight:700;">Commercial Invoice</div>' +
          '<h1 style="margin:4px 0 6px;">Invoice #' + esc(inv) + '</h1>' +
          '<div style="font-size:13px;color:#475569;">From: ' + esc(state.providerName) + ' | Bill To: ' + esc(state.clientName) + ' — ' + esc(state.clientCompany) + ' | Due: ' + esc(due) + '</div></div>' +
          '<table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:18px;"><thead><tr style="background:#f1f5f9;"><th style="text-align:left;padding:8px;">Description</th><th style="text-align:right;padding:8px;">Amount</th></tr></thead><tbody>' + rows + '</tbody></table>' +
          '<div style="text-align:right;font-size:18px;font-weight:800;color:' + esc(ac) + ';margin-bottom:18px;">Amount Due: ' + esc(fmtMoney(sel.amount, state.currency)) + '</div>' +
          '<div style="background:#f8fafc;border-left:3px solid ' + esc(ac) + ';padding:10px 12px;font-size:13px;"><strong>Payment Instructions:</strong> ' + esc(state.paymentDetails || state.paymentTerms) + '</div></body></html>';
      }
      document.getElementById('btnAddIntakeQ').onclick = () => { state.intakeQuestions.push('Any additional access credentials or launch dependencies?'); renderEditors(); saveState(); };
      document.getElementById('btnCopyIntake').onclick = async () => { await navigator.clipboard.writeText((state.intakeQuestions || []).map((q, i) => (i + 1) + '. ' + q).join('\\n')); showToast('Questions copied!'); };
      document.getElementById('btnPrintIntake').onclick = () => openPrintWin(buildOfflineIntakeHtml());
      document.getElementById('btnDocIntake').onclick = () => dlFile(buildOfflineIntakeHtml(), 'application/msword', 'client-intake-brief.doc');
      document.getElementById('btnPrintInv').onclick = () => openPrintWin(buildOfflineInvoiceHtml());
      document.getElementById('btnDocInv').onclick = () => dlFile(buildOfflineInvoiceHtml(), 'application/msword', (state.invoiceNumber || 'invoice').toLowerCase() + '.doc');
      document.getElementById('btnRemindInv').onclick = () => { window.location.href = buildReminderUrl({ clientEmail: state.clientEmail, clientName: state.clientName, projectTitle: state.projectTitle, invoiceNumber: state.invoiceNumber, amount: getInvSel().amount, currency: state.currency, state }); };
      document.getElementById('btnAddDeal').onclick = () => {
        const list = getPipe();
        const owner = (dealOwnerInput.value || 'Owner').trim();
        list.unshift({ id: 'd-' + Date.now(), owner, projectTitle: state.projectTitle, clientName: state.clientName, clientCompany: state.clientCompany, clientEmail: state.clientEmail || '', currency: state.currency, amount: computeTotals().grandTotal, stage: 'draft', invoiceNumber: state.invoiceNumber || 'INV-2026-001', updatedAt: new Date().toISOString(), state: JSON.parse(JSON.stringify(state)) });
        savePipe(list); renderPipe(); showToast('Deal added under Rep: ' + owner);
      };
      function mergeById(existing, incoming) {
        const map = new Map(existing.map((item) => [item.id, item]));
        let added = 0, updated = 0;
        for (const item of (incoming || [])) {
          if (!item || !item.id) continue;
          const prev = map.get(item.id);
          if (!prev) { map.set(item.id, item); added++; }
          else if ((item.updatedAt || '') > (prev.updatedAt || '')) { map.set(item.id, item); updated++; }
        }
        return { merged: [...map.values()], added, updated };
      }
      function applyMergedWorkspace(inc) {
        const mPipe = mergeById(getPipe(), inc.pipeline);
        const mPre = mergeById(JSON.parse(localStorage.getItem(PRESETS_KEY) || '[]'), inc.presets);
        const mLed = mergeById(getLedger(), inc.ledger);
        savePipe(mPipe.merged);
        localStorage.setItem(PRESETS_KEY, JSON.stringify(mPre.merged));
        saveLedger(mLed.merged);
        renderPipe(); renderPresets(); renderLedger();
        return { dealsAdded: mPipe.added, dealsUpdated: mPipe.updated, ledgerAdded: mLed.added };
      }

      document.getElementById('btnExportTeamSync').onclick = () => {
        const bundle = {
          version: '4.1',
          exportedAt: new Date().toISOString(),
          pipeline: getPipe(),
          presets: JSON.parse(localStorage.getItem(PRESETS_KEY) || '[]'),
          ledger: getLedger(),
        };
        dlFile(JSON.stringify(bundle, null, 2), 'application/json', 'scopeforge-team-workspace.json');
        showToast('Team Workspace exported for Drive/Dropbox sync!');
      };
      document.getElementById('importTeamSync').onchange = async (e) => {
        const f = e.target.files[0]; if (!f) return;
        try {
          const inc = JSON.parse(await f.text());
          const stats = applyMergedWorkspace(inc);
          showToast('Merged Team Sync: +' + stats.dealsAdded + ' deals, +' + stats.ledgerAdded + ' ledger entries!');
        } catch { showToast('Invalid Team Workspace JSON.'); }
      };

      const teamSyncUrlEl = document.getElementById('teamSyncUrl');
      const teamSyncKeyEl = document.getElementById('teamSyncKey');
      const teamSyncAutoEl = document.getElementById('teamSyncAuto');
      const teamSyncStatusEl = document.getElementById('teamSyncStatus');
      try {
        const tsCfg = JSON.parse(localStorage.getItem(TEAM_SYNC_CFG_KEY) || '{}');
        if (tsCfg.url && teamSyncUrlEl) teamSyncUrlEl.value = tsCfg.url;
        if (tsCfg.key && teamSyncKeyEl) teamSyncKeyEl.value = tsCfg.key;
      } catch {}
      function saveTeamSyncCfg() {
        localStorage.setItem(TEAM_SYNC_CFG_KEY, JSON.stringify({ url: (teamSyncUrlEl?.value || '').trim(), key: (teamSyncKeyEl?.value || '').trim() }));
      }
      teamSyncUrlEl?.addEventListener('input', saveTeamSyncCfg);
      teamSyncKeyEl?.addEventListener('input', saveTeamSyncCfg);

      async function cloudSyncPush() {
        const url = safeUrl(teamSyncUrlEl?.value || '');
        if (!url) { if (teamSyncStatusEl) teamSyncStatusEl.textContent = 'Enter a valid Supabase/REST JSON sync URL first.'; return; }
        const key = (teamSyncKeyEl?.value || '').trim();
        const headers = { 'Content-Type': 'application/json' };
        if (key) { headers['Authorization'] = 'Bearer ' + key; headers['apikey'] = key; headers['Prefer'] = 'resolution=merge-duplicates,return=minimal'; }
        const payload = { id: 'workspace', version: '4.1', updatedAt: new Date().toISOString(), pipeline: getPipe(), presets: JSON.parse(localStorage.getItem(PRESETS_KEY) || '[]'), ledger: getLedger() };
        if (teamSyncStatusEl) teamSyncStatusEl.textContent = 'Pushing workspace & deal locks...';
        try {
          const r = await fetch(url, { method: 'POST', headers, body: JSON.stringify(payload) });
          if (!r.ok) throw new Error('HTTP ' + r.status);
          if (teamSyncStatusEl) teamSyncStatusEl.textContent = 'Pushed ' + payload.pipeline.length + ' deals & locks at ' + new Date().toLocaleTimeString();
          showToast('Cloud workspace synced!');
        } catch (err) {
          if (teamSyncStatusEl) teamSyncStatusEl.textContent = 'Push failed: ' + (err.message || String(err));
        }
      }
      async function cloudSyncPull() {
        const url = safeUrl(teamSyncUrlEl?.value || '');
        if (!url) { if (teamSyncStatusEl) teamSyncStatusEl.textContent = 'Enter a valid Supabase/REST JSON sync URL first.'; return; }
        const key = (teamSyncKeyEl?.value || '').trim();
        const headers = {};
        if (key) { headers['Authorization'] = 'Bearer ' + key; headers['apikey'] = key; }
        if (teamSyncStatusEl) teamSyncStatusEl.textContent = 'Pulling & smart-merging team updates...';
        try {
          const r = await fetch(url, { headers });
          if (!r.ok) throw new Error('HTTP ' + r.status);
          const json = await r.json();
          const bundle = Array.isArray(json) ? (json[0] || {}) : (json.record || json);
          const stats = applyMergedWorkspace(bundle);
          if (teamSyncStatusEl) teamSyncStatusEl.textContent = 'Pulled & merged (+' + stats.dealsAdded + ' new, ' + stats.dealsUpdated + ' updated) at ' + new Date().toLocaleTimeString();
        } catch (err) {
          if (teamSyncStatusEl) teamSyncStatusEl.textContent = 'Pull failed: ' + (err.message || String(err));
        }
      }
      document.getElementById('btnCloudPush').onclick = cloudSyncPush;
      document.getElementById('btnCloudPull').onclick = cloudSyncPull;
      let syncTimer = null;
      teamSyncAutoEl?.addEventListener('change', () => {
        if (syncTimer) { clearInterval(syncTimer); syncTimer = null; }
        if (teamSyncAutoEl.checked) {
          cloudSyncPull();
          syncTimer = setInterval(cloudSyncPull, 15000);
          if (teamSyncStatusEl) teamSyncStatusEl.textContent = '15s Live Auto-Sync enabled.';
        } else if (teamSyncStatusEl) {
          teamSyncStatusEl.textContent = 'Live Auto-Sync paused.';
        }
      });

      const bankProviderEl = document.getElementById('bankFeedProvider');
      const bankUrlEl = document.getElementById('bankFeedUrl');
      const bankTokenEl = document.getElementById('bankFeedToken');
      const bankStatusEl = document.getElementById('bankFeedStatus');
      try {
        const bCfg = JSON.parse(localStorage.getItem(BANK_FEED_CFG_KEY) || '{}');
        if (bCfg.provider && bankProviderEl) bankProviderEl.value = bCfg.provider;
        if (bCfg.url && bankUrlEl) bankUrlEl.value = bCfg.url;
        if (bCfg.token && bankTokenEl) bankTokenEl.value = bCfg.token;
      } catch {}
      function saveBankCfg() {
        localStorage.setItem(BANK_FEED_CFG_KEY, JSON.stringify({ provider: bankProviderEl?.value || 'stripe', url: (bankUrlEl?.value || '').trim(), token: (bankTokenEl?.value || '').trim() }));
      }
      bankProviderEl?.addEventListener('change', () => {
        if (bankProviderEl.value === 'stripe' && bankUrlEl) bankUrlEl.value = 'https://api.stripe.com/v1/balance_transactions?limit=50';
        else if (bankProviderEl.value === 'custom' && bankUrlEl && bankUrlEl.value.includes('api.stripe.com')) bankUrlEl.value = '';
        saveBankCfg();
      });
      bankUrlEl?.addEventListener('input', saveBankCfg);
      bankTokenEl?.addEventListener('input', saveBankCfg);

      document.getElementById('btnSyncBankFeed').onclick = async () => {
        const provider = bankProviderEl?.value || 'stripe';
        const url = safeUrl(bankUrlEl?.value || '');
        const token = (bankTokenEl?.value || '').trim();
        if (!url) { if (bankStatusEl) bankStatusEl.textContent = 'Enter a valid Stripe / Plaid / Bank JSON endpoint URL.'; return; }
        if (bankStatusEl) bankStatusEl.textContent = 'Syncing live ' + provider + ' transactions...';
        try {
          const headers = {};
          if (token) headers['Authorization'] = 'Bearer ' + token;
          const r = await fetch(url, { headers });
          const json = await r.json();
          if (!r.ok) throw new Error(json?.error?.message || ('HTTP ' + r.status));
          const existing = getLedger();
          const seen = new Set(existing.map((x) => x.extId).filter(Boolean));
          let added = 0;
          if (provider === 'stripe') {
            for (const tx of (json.data || [])) {
              const extId = 'stripe_' + tx.id;
              if (!seen.has(extId)) {
                const amt = roundMoney(Math.abs((Number(tx.amount) || 0) / 100));
                if (amt > 0) {
                  existing.unshift({ id: extId, extId, date: new Date((tx.created || Date.now() / 1000) * 1000).toISOString().slice(0, 10), type: Number(tx.amount) >= 0 ? 'income' : 'expense', category: Number(tx.amount) >= 0 ? 'Client Payment' : 'Software', vendor: tx.description || ('Stripe ' + (tx.type || 'charge')), amount: amt, deductible: true, updatedAt: new Date().toISOString() });
                  seen.add(extId); added++;
                }
              }
              const feeId = 'stripe_fee_' + tx.id;
              const feeAmt = roundMoney(Math.abs((Number(tx.fee) || 0) / 100));
              if (feeAmt > 0 && !seen.has(feeId)) {
                existing.unshift({ id: feeId, extId: feeId, date: new Date((tx.created || Date.now() / 1000) * 1000).toISOString().slice(0, 10), type: 'expense', category: 'Software', vendor: 'Stripe Processing Fee (' + tx.id + ')', amount: feeAmt, deductible: true, updatedAt: new Date().toISOString() });
                seen.add(feeId); added++;
              }
            }
          } else {
            const rows = Array.isArray(json) ? json : (json.transactions || json.data || []);
            rows.forEach((tx, idx) => {
              const rawAmt = Number(tx.amount || 0);
              if (!Number.isFinite(rawAmt) || rawAmt === 0) return;
              const extId = String(tx.transaction_id || tx.id || ('feed_' + idx + '_' + (tx.date || '')));
              if (seen.has(extId)) return;
              existing.unshift({ id: extId, extId, date: String(tx.date || tx.created_at || new Date().toISOString()).slice(0, 10), type: rawAmt > 0 ? 'income' : 'expense', category: tx.category || (rawAmt > 0 ? 'Client Payment' : 'Software'), vendor: tx.merchant_name || tx.name || tx.description || 'Bank Feed Entry', amount: roundMoney(Math.abs(rawAmt)), deductible: true, updatedAt: new Date().toISOString() });
              seen.add(extId); added++;
            });
          }
          saveLedger(existing); renderLedger();
          if (bankStatusEl) bankStatusEl.textContent = 'Synced +' + added + ' new live transactions!';
          showToast('Live Bank / Stripe feed synced (+' + added + ')!');
        } catch (err) {
          if (bankStatusEl) bankStatusEl.textContent = 'Sync error: ' + (err.message || String(err));
        }
      };

      document.getElementById('btnAddLedger').onclick = () => {
        const amt = Math.abs(Number(document.getElementById('ledAmt').value) || 0);
        if (!amt) { showToast('Enter a non-zero amount.'); return; }
        const list = getLedger();
        list.unshift({
          id: 'l-' + Date.now(),
          date: ledDateEl.value || new Date().toISOString().slice(0, 10),
          type: document.getElementById('ledType').value === 'income' ? 'income' : 'expense',
          category: document.getElementById('ledCat').value,
          vendor: (document.getElementById('ledVendor').value || '').trim() || document.getElementById('ledCat').value,
          amount: roundMoney(amt),
          deductible: document.getElementById('ledDed').checked,
          updatedAt: new Date().toISOString(),
        });
        saveLedger(list);
        document.getElementById('ledAmt').value = '';
        document.getElementById('ledVendor').value = '';
        renderLedger(); showToast('Ledger entry recorded!');
      };

      document.getElementById('importBankCsv').onchange = async (e) => {
        const f = e.target.files[0]; if (!f) return;
        try {
          const text = await f.text();
          const lines = text.split(/\\r?\\n/).map((l) => l.trim()).filter(Boolean);
          const list = getLedger();
          let count = 0;
          lines.forEach((line, idx) => {
            const cols = line.split(',').map((c) => c.replace(/^"|"$/g, '').trim());
            if (cols.length < 3) return;
            const num = Number(cols[2].replace(/[^0-9.-]/g, ''));
            if (idx === 0 && Number.isNaN(num)) return;
            if (!Number.isFinite(num) || num === 0) return;
            list.unshift({
              id: 'csv-' + Date.now() + '-' + idx,
              date: cols[0].slice(0, 10) || new Date().toISOString().slice(0, 10),
              type: num > 0 ? 'income' : 'expense',
              category: num > 0 ? 'Client Payment' : 'Software',
              vendor: cols[1] || 'Imported Bank Entry',
              amount: roundMoney(Math.abs(num)),
              deductible: true,
              updatedAt: new Date().toISOString(),
            });
            count++;
          });
          saveLedger(list); renderLedger();
          showToast('Imported ' + count + ' CSV bank transactions!');
        } catch { showToast('Could not parse CSV file.'); }
      };

      document.getElementById('btnExportLedgerCsv').onclick = () => {
        const list = getLedger();
        const escCsv = (v) => { const s = String(v ?? ''); return /[",\\n\\r]/.test(s) ? '"' + s.replaceAll('"', '""') + '"' : s; };
        const csv = ['Date,Type,Category,Vendor,Deductible,Amount', ...list.map((e) => [e.date, e.type, e.category, e.vendor, e.deductible ? 'yes' : 'no', Number(e.amount).toFixed(2)].map(escCsv).join(','))].join('\\n');
        dlFile(csv, 'text/csv;charset=utf-8', 'scopeforge-cpa-ledger.csv');
      };

      document.getElementById('btnPrintPnl').onclick = () => {
        const cur = state.currency || 'USD';
        const html = '<!doctype html><html><head><meta charset="utf-8"><title>P&amp;L Tax Statement</title></head><body style="font-family:Segoe UI,sans-serif;max-width:740px;margin:0 auto;padding:32px;color:#0f172a;">' +
          '<h1>Profit &amp; Loss Statement — ' + esc(state.providerName) + '</h1><p style="color:#475569;">Generated ' + new Date().toISOString().slice(0, 10) + '</p>' +
          '<table style="width:100%;border-collapse:collapse;margin-bottom:20px;">' +
          '<tr><td style="padding:10px;border-bottom:1px solid #cbd5e1;"><strong>Gross Collected Revenue</strong></td><td style="text-align:right;padding:10px;border-bottom:1px solid #cbd5e1;">' + esc(document.getElementById('ledRev').textContent) + '</td></tr>' +
          '<tr><td style="padding:10px;border-bottom:1px solid #cbd5e1;"><strong>Deductible Business Expenses</strong></td><td style="text-align:right;padding:10px;border-bottom:1px solid #cbd5e1;">' + esc(document.getElementById('ledExp').textContent) + '</td></tr>' +
          '<tr><td style="padding:10px;border-bottom:1px solid #cbd5e1;"><strong>Net Taxable Profit</strong></td><td style="text-align:right;padding:10px;border-bottom:1px solid #cbd5e1;"><strong>' + esc(document.getElementById('ledProfit').textContent) + '</strong></td></tr>' +
          '<tr><td style="padding:10px;border-bottom:2px solid #0f172a;"><strong>Estimated Quarterly Tax Reserve (' + esc(ledgerTaxRateEl.value) + '%)</strong></td><td style="text-align:right;padding:10px;border-bottom:2px solid #0f172a;"><strong>' + esc(document.getElementById('ledTax').textContent) + '</strong></td></tr></table>' +
          '<h3>Itemized Entries</h3><ul>' + getLedger().map((e) => '<li>' + esc(e.date) + ' · ' + esc(e.category) + ' · ' + esc(e.vendor) + ' (' + esc(e.type) + ' ' + esc(fmtMoney(e.amount, cur)) + ')</li>').join('') + '</ul></body></html>';
        openPrintWin(html);
      };

      const portalWebhookEl = document.getElementById('portalChatWebhook');
      const portalGhRepoEl = document.getElementById('portalGhRepo');
      const portalGhTokenEl = document.getElementById('portalGhToken');
      const portalLiveLinkEl = document.getElementById('portalLiveLink');
      try {
        const pCfg = JSON.parse(localStorage.getItem(PORTAL_CFG_KEY) || '{}');
        if (pCfg.webhook && portalWebhookEl) portalWebhookEl.value = pCfg.webhook;
        if (pCfg.ghRepo && portalGhRepoEl) portalGhRepoEl.value = pCfg.ghRepo;
        if (pCfg.ghToken && portalGhTokenEl) portalGhTokenEl.value = pCfg.ghToken;
      } catch {}
      function savePortalCfg() {
        localStorage.setItem(PORTAL_CFG_KEY, JSON.stringify({ webhook: (portalWebhookEl?.value || '').trim(), ghRepo: (portalGhRepoEl?.value || '').trim(), ghToken: (portalGhTokenEl?.value || '').trim() }));
      }
      portalWebhookEl?.addEventListener('input', savePortalCfg);
      portalGhRepoEl?.addEventListener('input', savePortalCfg);
      portalGhTokenEl?.addEventListener('input', savePortalCfg);

      function buildClientPortalHtml() {
        const t = computeTotals();
        const ac = state.brandAccentColor || '#10b981';
        const bk = safeUrl(state.bookingUrl);
        const pay = safeUrl(document.getElementById('portalPayUrl')?.value || '');
        const chatWebhook = safeUrl(portalWebhookEl?.value || '');
        const welcome = (document.getElementById('portalWelcome')?.value || '').trim();
        const incIntake = document.getElementById('portalIncIntake')?.checked;
        const incInv = document.getElementById('portalIncInvoice')?.checked;
        const inc = state.deliverables.filter((d) => d.included);
        const sel = getInvSel();
        const qs = incIntake ? (state.intakeQuestions || []).filter(Boolean) : [];
        const qsHtml = qs.length ? '<div class="card"><h2>Client Onboarding Intake</h2>' + qs.map((q, i) => '<label style="display:block;margin-bottom:10px;font-size:13px;"><strong>' + (i + 1) + '. ' + esc(q) + '</strong><input type="text" class="pq" data-q="' + esc(q) + '" placeholder="Type answer..." style="width:100%;margin-top:4px;padding:8px;border:1px solid #cbd5e1;border-radius:6px;box-sizing:border-box;" /></label>').join('') + '</div>' : '';
        const invHtml = incInv ? '<div class="card"><h2>Deposit Invoice (' + esc(state.invoiceNumber || 'INV-2026-001') + ')</h2><p><strong>Amount Due: ' + esc(fmtMoney(sel.amount, state.currency)) + '</strong></p><p style="font-size:13px;color:#475569;">' + esc(state.paymentDetails || state.paymentTerms) + '</p>' + (pay ? '<p><a href="' + esc(pay) + '" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:' + esc(ac) + ';color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none;font-weight:700;">Pay Deposit Now -></a></p>' : '') + '</div>' : '';
        const chatCard = '<div class="card"><h2>Two-Way Client Message &amp; Revision Thread</h2>' +
          '<div id="cChatList" style="max-height:200px;overflow-y:auto;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:10px;margin-bottom:10px;font-size:13px;"><div style="color:#64748b;">Welcome! Post questions, revision feedback, or asset links below.</div></div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">' +
          '<input id="cChatAuthor" value="' + esc(state.clientName) + '" placeholder="Your Name" style="width:160px;padding:8px;border:1px solid #cbd5e1;border-radius:6px;" />' +
          '<input id="cChatText" placeholder="Ask a question or paste a feedback note..." style="flex:1;min-width:180px;padding:8px;border:1px solid #cbd5e1;border-radius:6px;" />' +
          '<button type="button" id="btnSendChat" style="background:' + esc(ac) + ';color:#fff;border:none;padding:8px 16px;border-radius:6px;font-weight:700;cursor:pointer;">Send Message</button></div>' +
          '<div id="cChatStatus" style="font-size:12px;color:#475569;"></div></div>';
        const chatStorageKey = 'sf_portal_chat_' + (state.nicheSlug || 'scope');
        const clientScript = '<' + 'script>' +
          'var CHAT_KEY=' + JSON.stringify(chatStorageKey) + ',CHAT_HOOK=' + JSON.stringify(chatWebhook) + ';' +
          'function loadChat(){try{return JSON.parse(localStorage.getItem(CHAT_KEY)||"[]");}catch(e){return [];}}' +
          'function drawChat(){var l=document.getElementById("cChatList"),arr=loadChat();if(!arr.length)return;l.innerHTML=arr.map(function(m){return "<div style=\\"margin-bottom:6px;padding-bottom:6px;border-bottom:1px solid #e2e8f0;\\"><strong>"+m.author+"</strong> <span style=\\"color:#64748b;font-size:11px;\\">"+m.at+"</span><div>"+m.text+"</div></div>";}).join("");}' +
          'drawChat();' +
          'document.getElementById("btnSendChat").onclick=async function(){' +
          'var a=(document.getElementById("cChatAuthor").value||"Client").trim(),txt=(document.getElementById("cChatText").value||"").trim(),st=document.getElementById("cChatStatus");' +
          'if(!txt)return;var msg={author:a,text:txt,at:new Date().toLocaleTimeString(),project:' + JSON.stringify(state.projectTitle) + '};' +
          'var arr=loadChat();arr.push(msg);localStorage.setItem(CHAT_KEY,JSON.stringify(arr));document.getElementById("cChatText").value="";drawChat();' +
          'if(CHAT_HOOK){try{st.textContent="Sending to studio...";var res=await fetch(CHAT_HOOK,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(msg)});st.textContent=res.ok?"Delivered live to studio webhook!":"Saved locally (webhook HTTP "+res.status+").";}catch(e){st.textContent="Saved locally cleanly.";}}else{st.innerHTML="Saved in thread · <a href=\\"mailto:' + encodeURIComponent(state.providerEmail || '') + '?subject="+encodeURIComponent("Portal Message: ' + (state.projectTitle || '').replaceAll('"', '') + '")+"&body="+encodeURIComponent(a+": "+txt)+"\\">Notify studio by email -></a>";}' +
          '};' +
          'async function sfHash(txt){if(window.crypto&&crypto.subtle){const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(txt));return Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,"0")).join("").slice(0,24);}return "CERT-"+Math.abs(txt.length*7919);}' +
          'document.getElementById("btnApprovePortal").onclick=async function(){' +
          'var nm=document.getElementById("cSigName").value.trim(),rl=document.getElementById("cSigTitle").value.trim(),ok=document.getElementById("cSigAgree").checked,msg=document.getElementById("cMsg").value.trim();' +
          'if(!nm||!ok){alert("Enter full name and check approval box.");return;}' +
          'var ts=new Date().toISOString();var hash=await sfHash(nm+"|"+ts+"|"+' + JSON.stringify(state.projectTitle) + ');' +
          'var ans=[];document.querySelectorAll(".pq").forEach(function(el){ans.push("- "+el.dataset.q+": "+(el.value||"(pending)"));});' +
          'var cert="APPROVED BY: "+nm+(rl?" ("+rl+")":"")+"\\nTIMESTAMP: "+ts+"\\nSHA-256 REF: "+hash;' +
          'document.getElementById("certBox").style.display="block";document.getElementById("certText").textContent=cert;' +
          'var mailtoLink="mailto:' + encodeURIComponent(state.providerEmail || '') + '?subject="+encodeURIComponent("SOW Approved: ' + (state.projectTitle || '').replaceAll('"', '') + '")+"&body="+encodeURIComponent(cert+(msg?"\\n\\nClient Note: "+msg:"")+(ans.length?"\\n\\nIntake Answers:\\n"+ans.join("\\n"):""));' +
          'var mbtn=document.getElementById("btnEmailBack");mbtn.href=mailtoLink;mbtn.style.display="inline-block";' +
          '};' +
          '<' + '/script>';

        return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
          '<title>Client Portal — ' + esc(state.projectTitle) + '</title>' +
          '<style>body{font-family:system-ui,-apple-system,sans-serif;background:#f1f5f9;color:#0f172a;margin:0;padding:24px;line-height:1.5;}' +
          '.wrap{max-width:820px;margin:0 auto;}.head{background:#0f172a;color:#fff;padding:28px;border-radius:14px;border-bottom:4px solid ' + esc(ac) + ';margin-bottom:18px;}' +
          '.card{background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:22px;margin-bottom:16px;}' +
          'table{width:100%;border-collapse:collapse;font-size:14px;}th,td{padding:8px;border-bottom:1px solid #e2e8f0;text-align:left;}.tr{text-align:right;}</style></head><body><div class="wrap">' +
          '<div class="head"><div style="font-size:12px;text-transform:uppercase;color:#6ee7b7;font-weight:700;">Interactive Client Portal</div>' +
          '<h1 style="margin:6px 0 8px;">' + esc(state.projectTitle) + '</h1>' +
          '<p style="margin:0;color:#cbd5e1;font-size:14px;">Prepared for <strong>' + esc(state.clientName) + ' — ' + esc(state.clientCompany) + '</strong> by ' + esc(state.providerName) + '</p>' +
          (welcome ? '<p style="margin:12px 0 0;font-size:14px;color:#e2e8f0;">' + esc(welcome) + '</p>' : '') +
          (bk ? '<p style="margin:12px 0 0;"><a href="' + esc(bk) + '" target="_blank" style="color:#6ee7b7;font-weight:700;">Book Kickoff Call -></a></p>' : '') + '</div>' +
          '<div class="card"><h2>Deliverables (' + esc(fmtMoney(t.grandTotal, state.currency)) + ' Total)</h2><table><thead><tr><th>Deliverable</th><th class="tr">Hours</th><th class="tr">Total</th></tr></thead><tbody>' +
          inc.map((d) => '<tr><td><strong>' + esc(d.title) + '</strong><div style="font-size:12px;color:#64748b;">' + esc(d.description) + '</div></td><td class="tr">' + d.hours + 'h</td><td class="tr"><strong>' + esc(fmtMoney(d.hours * d.rate, state.currency)) + '</strong></td></tr>').join('') +
          '</tbody></table></div>' + invHtml + qsHtml + chatCard +
          '<div class="card"><h2>Digital Scope Approval &amp; Sign-Off</h2>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px;">' +
          '<input id="cSigName" placeholder="Your Full Legal Name" style="padding:9px;border:1px solid #cbd5e1;border-radius:6px;" />' +
          '<input id="cSigTitle" placeholder="Role / Title (e.g. Founder)" style="padding:9px;border:1px solid #cbd5e1;border-radius:6px;" /></div>' +
          '<textarea id="cMsg" rows="2" placeholder="Optional kickoff message or notes..." style="width:100%;padding:9px;border:1px solid #cbd5e1;border-radius:6px;margin-bottom:10px;box-sizing:border-box;"></textarea>' +
          '<label style="display:flex;align-items:center;gap:8px;font-size:13px;margin-bottom:12px;cursor:pointer;"><input type="checkbox" id="cSigAgree" /> I approve this Scope of Work, revision rounds (' + state.revisionRounds + '), and payment schedule.</label>' +
          '<button type="button" id="btnApprovePortal" style="background:' + esc(ac) + ';color:#fff;border:none;padding:10px 18px;border-radius:8px;font-weight:700;cursor:pointer;">Sign &amp; Approve Scope</button> ' +
          '<a id="btnEmailBack" href="#" style="display:none;margin-left:8px;background:#0f172a;color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none;font-weight:700;">Email Signed Approval + Intake -></a>' +
          '<div id="certBox" style="display:none;margin-top:14px;background:#f0fdf4;border:1px solid #86efac;padding:12px;border-radius:8px;"><pre id="certText" style="margin:0;font-size:12px;white-space:pre-wrap;"></pre></div></div></div>' + clientScript + '</body></html>';
      }

      document.getElementById('btnExportPortal').onclick = () => {
        const html = buildClientPortalHtml();
        const fname = 'client-portal-' + (state.projectTitle || 'scope').toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.html';
        dlFile(html, 'text/html;charset=utf-8', fname);
        document.getElementById('portalPreviewNote').textContent = 'Exported ' + fname + ' (' + (html.length / 1024).toFixed(1) + ' KB) — send directly or upload to Google Drive.';
        showToast('Interactive Client Portal downloaded!');
      };
      document.getElementById('btnPreviewPortal').onclick = () => {
        const html = buildClientPortalHtml();
        const w = window.open('', '_blank');
        if (!w) { showToast('Pop-up blocked — use Download Interactive Client Portal (.html).'); return; }
        w.document.open(); w.document.write(html); w.document.close();
      };
      document.getElementById('btnPublishPortalGh').onclick = async () => {
        const repo = (portalGhRepoEl?.value || '').trim();
        const token = (portalGhTokenEl?.value || '').trim();
        if (!repo.includes('/') || !token) {
          if (portalLiveLinkEl) portalLiveLinkEl.textContent = 'Enter GitHub owner/repo and PAT token first.';
          return;
        }
        const html = buildClientPortalHtml();
        const fname = 'client-portal-' + (state.projectTitle || 'scope').toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.html';
        const apiUrl = 'https://api.github.com/repos/' + repo + '/contents/portals/' + fname;
        if (portalLiveLinkEl) portalLiveLinkEl.textContent = 'Publishing live portal to GitHub Pages...';
        try {
          let sha;
          const chk = await fetch(apiUrl, { headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' } });
          if (chk.ok) { const j = await chk.json(); sha = j.sha; }
          const res = await fetch(apiUrl, {
            method: 'PUT',
            headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json', Accept: 'application/vnd.github+json' },
            body: JSON.stringify({ message: 'Publish portal ' + fname, content: btoa(unescape(encodeURIComponent(html))), ...(sha ? { sha } : {}) }),
          });
          if (!res.ok) throw new Error('HTTP ' + res.status);
          const parts = repo.split('/');
          const liveUrl = 'https://' + parts[0] + '.github.io/' + parts[1] + '/portals/' + fname;
          if (portalLiveLinkEl) portalLiveLinkEl.innerHTML = 'Live URL: <a href="' + esc(liveUrl) + '" target="_blank" style="color:var(--emerald-bright);">' + esc(liveUrl) + '</a>';
          showToast('Live client portal published!');
        } catch (err) {
          if (portalLiveLinkEl) portalLiveLinkEl.textContent = 'Publish error: ' + (err.message || String(err));
        }
      };
      document.getElementById('btnExportCsv').onclick = () => {
        const list = getPipe(); if (!list.length) { showToast('Track at least one deal first.'); return; }
        const escCsv = (v) => { const s = String(v ?? ''); return /[",\\n\\r]/.test(s) ? '"' + s.replaceAll('"', '""') + '"' : s; };
        const csv = ['Invoice #,Project,Client,Company,Email,Stage,Currency,Amount,Updated', ...list.map((d) => [d.invoiceNumber, d.projectTitle, d.clientName, d.clientCompany, d.clientEmail, d.stage, d.currency, Number(d.amount).toFixed(2), d.updatedAt.slice(0, 10)].map(escCsv).join(','))].join('\\n');
        dlFile(csv, 'text/csv;charset=utf-8', 'scopeforge-pipeline.csv');
      };
      document.getElementById('btnExportPipeJson').onclick = () => dlFile(JSON.stringify(getPipe(), null, 2), 'application/json', 'scopeforge-pipeline.json');
      document.getElementById('importPipeJson').onchange = async (e) => {
        const f = e.target.files[0]; if (!f) return;
        try { const arr = JSON.parse(await f.text()); if (Array.isArray(arr)) { savePipe(arr); renderPipe(); showToast('Pipeline restored!'); } } catch { showToast('Invalid pipeline JSON.'); }
      };
      document.getElementById('logoFile').onchange = (e) => {
        const file = e.target.files[0]; if (!file) return;
        const r = new FileReader(); r.onload = () => { state.brandLogoDataUrl = r.result; renderPaper(); saveState(); }; r.readAsDataURL(file);
      };
      document.getElementById('btnClearLogo').onclick = () => { state.brandLogoDataUrl = ''; renderPaper(); saveState(); };
      document.getElementById('btnSavePreset').onclick = () => {
        const list = JSON.parse(localStorage.getItem(PRESETS_KEY) || '[]');
        list.unshift({ id: 'p-' + Date.now(), name: state.projectTitle + ' (' + state.clientCompany + ')', savedAt: new Date().toISOString(), state: JSON.parse(JSON.stringify(state)) });
        localStorage.setItem(PRESETS_KEY, JSON.stringify(list));
        renderPresets(); showToast('Preset saved locally.');
      };
      document.getElementById('btnExportJson').onclick = () => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }));
        a.download = state.nicheSlug + '.json'; a.click();
      };
      document.getElementById('importJsonFile').onchange = async (e) => {
        const f = e.target.files[0]; if (!f) return;
        try { const parsed = JSON.parse(await f.text()); if (Array.isArray(parsed.deliverables)) { state = parsed; syncAll(); showToast('Imported!'); } } catch { showToast('Invalid JSON.'); }
      };

      // ================= BYOK MULTI-PROVIDER AI (OPENROUTER FREE + BUDGET $5) =================
      const aiProvider = document.getElementById('aiProvider');
      const aiModelPreset = document.getElementById('aiModelPreset');
      const aiModel = document.getElementById('aiModel');
      const aiKey = document.getElementById('aiKey');
      const aiEndpoint = document.getElementById('aiEndpoint');
      const aiStatus = document.getElementById('aiStatus');

      function populatePresets() {
        const list = PROVIDER_PRESETS[aiProvider.value] || PROVIDER_PRESETS.custom;
        aiModelPreset.innerHTML = list.map((m) => '<option value="' + esc(m.id) + '">' + esc(m.label) + '</option>').join('');
        if ([...aiModelPreset.options].some((o) => o.value === aiModel.value)) {
          aiModelPreset.value = aiModel.value;
        }
      }

      function loadAiCfg() {
        try {
          const saved = JSON.parse(localStorage.getItem(AI_CFG_KEY) || '{}');
          if (saved.provider && PROVIDER_DEFAULTS[saved.provider]) aiProvider.value = saved.provider;
          else aiProvider.value = 'openrouter';
          const d = PROVIDER_DEFAULTS[aiProvider.value];
          aiModel.value = saved.model || d.model;
          aiEndpoint.value = saved.endpoint || d.endpoint;
          aiKey.value = saved.key || '';
        } catch {
          aiProvider.value = 'openrouter';
          const d = PROVIDER_DEFAULTS.openrouter; aiModel.value = d.model; aiEndpoint.value = d.endpoint;
        }
        populatePresets();
      }
      function saveAiCfg() {
        localStorage.setItem(AI_CFG_KEY, JSON.stringify({ provider: aiProvider.value, model: aiModel.value, endpoint: aiEndpoint.value, key: aiKey.value }));
      }
      aiProvider.onchange = () => {
        const d = PROVIDER_DEFAULTS[aiProvider.value];
        aiModel.value = d.model; aiEndpoint.value = d.endpoint;
        populatePresets(); saveAiCfg();
      };
      aiModelPreset.onchange = () => {
        aiModel.value = aiModelPreset.value; saveAiCfg();
      };
      [aiModel, aiEndpoint, aiKey].forEach((el) => el.addEventListener('input', saveAiCfg));
      loadAiCfg();

      document.getElementById('btnSyncOpenRouter').onclick = async () => {
        aiStatus.textContent = 'Fetching live OpenRouter model catalog...';
        try {
          const r = await fetch('https://openrouter.ai/api/v1/models');
          if (!r.ok) throw new Error('HTTP ' + r.status);
          const json = await r.json();
          const all = (json.data || []).filter((m) => m && m.id && !m.id.includes(':batch') && !m.id.startsWith('~'));
          const freeOnes = all.filter((m) => m.id.endsWith(':free') || m.id === 'openrouter/free');
          const budgetOnes = all.filter((m) => {
            const p = Number(m.pricing?.prompt || 0) * 1e6;
            const c = Number(m.pricing?.completion || 0) * 1e6;
            return p > 0 && p <= 0.3 && c > 0 && c <= 0.8 && !m.id.endsWith(':free');
          }).slice(0, 20);
          PROVIDER_PRESETS.openrouter = [
            ...freeOnes.map((m) => ({ id: m.id, label: '[FREE $0] ' + (m.name || m.id) })),
            ...budgetOnes.map((m) => ({
              id: m.id,
              label: '[BUDGET $' + (Number(m.pricing.prompt) * 1e6).toFixed(2) + '/$' + (Number(m.pricing.completion) * 1e6).toFixed(2) + ' per 1M] ' + (m.name || m.id),
            })),
          ];
          aiProvider.value = 'openrouter';
          aiEndpoint.value = PROVIDER_DEFAULTS.openrouter.endpoint;
          populatePresets();
          aiStatus.textContent = 'Synced ' + freeOnes.length + ' free ($0) + ' + budgetOnes.length + ' ultra-cheap budget models from OpenRouter!';
          showToast('Live OpenRouter catalog updated!');
        } catch (err) {
          aiStatus.textContent = 'Sync unavailable offline (' + (err.message || String(err)) + '). Using built-in verified presets.';
        }
      };

      async function callByok(systemPrompt, userPrompt, maxTok) {
        const provider = aiProvider.value;
        const model = aiModel.value.trim();
        const key = aiKey.value.trim();
        const endpoint = aiEndpoint.value.trim();
        if (provider !== 'ollama' && !key) throw new Error('Enter your API key first (not needed for Local Ollama).');
        if (provider === 'anthropic') {
          const r = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
            body: JSON.stringify({ model, max_tokens: maxTok, system: systemPrompt, messages: [{ role: 'user', content: userPrompt }] }),
          });
          const d = await r.json();
          if (!r.ok) throw new Error(d.error?.message || 'Anthropic API error');
          return d.content?.[0]?.text || '';
        } else if (provider === 'gemini') {
          const url = endpoint.replace('{model}', encodeURIComponent(model)) + '?key=' + encodeURIComponent(key);
          const r = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ parts: [{ text: systemPrompt + '\\n\\n' + userPrompt }] }] }),
          });
          const d = await r.json();
          if (!r.ok) throw new Error(d.error?.message || 'Gemini API error');
          return d.candidates?.[0]?.content?.parts?.[0]?.text || '';
        } else {
          const headers = { 'Content-Type': 'application/json' };
          if (key) headers['Authorization'] = 'Bearer ' + key;
          if (provider === 'openrouter') {
            headers['HTTP-Referer'] = 'https://scopeforge.app';
            headers['X-Title'] = 'ScopeForge Pro Offline';
          }
          const r = await fetch(endpoint, {
            method: 'POST',
            headers,
            body: JSON.stringify({ model, max_tokens: maxTok, messages: [{ role: 'system', content: systemPrompt }, { role: 'user', content: userPrompt }], temperature: 0.2 }),
          });
          const d = await r.json();
          if (!r.ok) throw new Error(d.error?.message || 'API error');
          return d.choices?.[0]?.message?.content || '';
        }
      }

      document.getElementById('btnTestAi').onclick = async () => {
        aiStatus.textContent = 'Testing ' + aiProvider.value + ' (' + aiModel.value + ')...';
        try {
          const reply = await callByok('Reply concisely.', 'Reply with OK only.', 24);
          aiStatus.textContent = 'Connection verified! Model replied: ' + reply.trim().slice(0, 60);
          showToast('AI connection verified!');
        } catch (err) {
          aiStatus.textContent = 'Test failed: ' + (err.message || String(err));
        }
      };

      document.getElementById('btnRunAi').onclick = async () => {
        const brief = document.getElementById('aiBrief').value.trim();
        if (brief.length < 15) { aiStatus.textContent = 'Enter at least 15 characters of client brief.'; return; }
        const sysPrompt = 'Turn this client brief into a Scope of Work JSON object ONLY with exact keys: { "deliverables": [{ "title": string, "description": string, "hours": number }], "outOfScope": string[] }. Provide 4-7 concrete deliverables and 3-5 exclusions.';
        aiStatus.textContent = 'Calling ' + aiProvider.value + ' (' + aiModel.value + ') directly from your browser...';
        try {
          const rawText = await callByok(sysPrompt, brief, 1024);
          const cleaned = rawText.split('\\x60\\x60\\x60').join('').replace(/^json\\s*/i, '');
          const m = cleaned.match(/\\{[\\s\\S]*\\}/);
          if (!m) throw new Error('Could not parse JSON from model response.');
          const parsed = JSON.parse(m[0]);
          if (Array.isArray(parsed.deliverables) && parsed.deliverables.length) {
            state.deliverables = parsed.deliverables.map((x, idx) => ({
              id: 'ai-' + idx + '-' + Date.now(), title: String(x.title || 'Deliverable'),
              description: String(x.description || ''), hours: Math.max(1, Number(x.hours) || 4),
              rate: currentNiche.defaultHourlyRate, included: true,
            }));
          }
          if (Array.isArray(parsed.outOfScope) && parsed.outOfScope.length) {
            state.outOfScope = parsed.outOfScope.map(String);
          }
          syncAll();
          aiStatus.textContent = 'Done! Deliverables & exclusions updated.';
          showToast('Scope updated via ' + aiProvider.value + '!');
        } catch (err) {
          aiStatus.textContent = 'Error: ' + (err.message || String(err));
        }
      };

      renderPresets();
      syncAll();
    })();
  </script>
</body>
</html>`;
}
