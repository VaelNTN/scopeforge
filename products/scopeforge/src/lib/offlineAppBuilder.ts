import type { NicheTemplate } from '../data/types.ts';

function safeJsonEmbed(data: unknown): string {
  return JSON.stringify(data).replaceAll('</script', '<\\/script');
}

export function generateOfflineAppHtml(niches: NicheTemplate[]): string {
  const embeddedNiches = safeJsonEmbed(niches);

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>ScopeForge Pro — Offline Desktop Studio (All ${niches.length} Templates + BYOK AI)</title>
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
      border-radius: 8px; padding: 0.46rem 0.65rem; font-family: inherit; font-size: 0.85rem;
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
    .workspace { display: grid; grid-template-columns: minmax(0, 1.02fr) minmax(0, 0.98fr); min-height: calc(100vh - 60px); }
    .editor { background: #0b0f17; border-right: 1px solid var(--border); display: flex; flex-direction: column; justify-content: space-between; }
    .tabs { display: flex; flex-wrap: wrap; gap: 0.28rem; padding: 0.65rem 0.95rem; border-bottom: 1px solid var(--border); }
    .tab {
      border: 1px solid transparent; background: transparent; color: var(--muted); padding: 0.36rem 0.64rem;
      border-radius: 7px; font-size: 0.78rem; font-weight: 600; cursor: pointer; white-space: nowrap; font-family: inherit;
    }
    .pipe-kpi-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.5rem; margin-bottom: 0.75rem; }
    .pipe-kpi { background: rgba(255,255,255,0.03); border: 1px solid var(--border); border-radius: 8px; padding: 0.5rem 0.65rem; }
    .pipe-card { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; padding: 0.55rem 0.7rem; border: 1px solid var(--border); border-radius: 8px; margin-bottom: 0.4rem; }
    .tab.active { background: rgba(16, 185, 129, 0.15); color: var(--emerald-bright); border-color: rgba(16, 185, 129, 0.34); }
    .tab-body { padding: 1.1rem; flex: 1; overflow-y: auto; }
    .pane { display: none; }
    .pane.active { display: block; }
    .grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.7rem; }
    .grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0.6rem; }
    .field label { display: block; font-size: 0.68rem; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); font-weight: 700; margin-bottom: 0.25rem; }
    .field input, .field select, .field textarea { width: 100%; }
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
    .toast {
      position: fixed; bottom: 18px; right: 18px; background: #0e1726; color: #ffffff; border: 1px solid var(--emerald);
      padding: 0.65rem 1rem; border-radius: 9px; font-size: 0.84rem; font-weight: 600; opacity: 0; pointer-events: none; transition: opacity 0.2s;
    }
    .toast.show { opacity: 1; }
    @media (max-width: 980px) { .workspace { grid-template-columns: 1fr; } .grid-2, .grid-4 { grid-template-columns: 1fr; } }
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
      <span class="badge-offline">100% Offline</span>
      <span class="badge-pro">BYOK Multi-API</span>
    </div>

    <div class="controls">
      <select id="nicheSelect" title="Switch Template"></select>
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
          <button type="button" class="tab" data-tab="pipeline">Pipeline</button>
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
                <select data-bind="currency"><option value="USD">USD ($)</option><option value="EUR">EUR (€)</option><option value="GBP">GBP (£)</option></select>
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

          <div class="pane" data-pane="pipeline">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.7rem;">
              <strong>Local Deal Pipeline</strong>
              <button type="button" class="btn btn-primary" id="btnAddDeal">+ Track Current Quote</button>
            </div>
            <div class="pipe-kpi-grid mono">
              <div class="pipe-kpi"><div style="font-size:0.65rem;color:var(--muted);">OPEN</div><strong id="pipeOpen">$0.00</strong></div>
              <div class="pipe-kpi"><div style="font-size:0.65rem;color:var(--muted);">PAID</div><strong id="pipePaid" style="color:var(--emerald-bright);">$0.00</strong></div>
              <div class="pipe-kpi"><div style="font-size:0.65rem;color:var(--muted);">DEALS</div><strong id="pipeCount">0</strong></div>
            </div>
            <div style="display:flex;gap:0.45rem;flex-wrap:wrap;margin-bottom:0.75rem;">
              <button type="button" class="btn" id="btnExportCsv">Export Accountant CSV</button>
              <button type="button" class="btn" id="btnExportPipeJson">Backup Pipeline JSON</button>
              <label class="btn" style="cursor:pointer;">Restore Pipeline JSON <input type="file" accept="application/json" id="importPipeJson" style="display:none;" /></label>
            </div>
            <div id="pipelineList"></div>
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
          </div>

          <div class="pane" data-pane="ai">
            <p style="font-size:0.84rem;color:var(--muted);margin-top:0;">
              <strong>Bring Your Own API Key (100% Private):</strong> Calls go directly from your machine to your chosen AI provider (OpenAI, Claude, Gemini, OpenRouter, local Ollama, or any custom endpoint). Your key stays strictly in your local browser storage.
            </p>
            <div class="grid-2" style="margin-bottom:0.75rem;">
              <div class="field">
                <label>AI Provider</label>
                <select id="aiProvider">
                  <option value="openai">OpenAI (ChatGPT API)</option>
                  <option value="anthropic">Anthropic (Claude API)</option>
                  <option value="gemini">Google Gemini API</option>
                  <option value="openrouter">OpenRouter (Any Model)</option>
                  <option value="ollama">Local Ollama (100% Offline, No Key)</option>
                  <option value="custom">Custom OpenAI-Compatible Endpoint</option>
                </select>
              </div>
              <div class="field"><label>Model Name</label><input type="text" id="aiModel" placeholder="gpt-4o-mini" /></div>
              <div class="field"><label>API Key (Not needed for Ollama)</label><input type="password" id="aiKey" placeholder="sk-... / AIza..." /></div>
              <div class="field"><label>Endpoint URL</label><input type="text" id="aiEndpoint" /></div>
            </div>
            <div class="field" style="margin-bottom:0.75rem;">
              <label>Paste Client Email or Call Notes</label>
              <textarea id="aiBrief" rows="4" placeholder="Paste messy client requirements here..."></textarea>
            </div>
            <div style="display:flex;align-items:center;gap:0.75rem;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" id="btnRunAi">Generate Deliverables &amp; Exclusions</button>
              <span id="aiStatus" style="font-size:0.82rem;color:var(--muted);"></span>
            </div>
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
  <script>
    (function () {
      const NICHES = JSON.parse(document.getElementById('sf-offline-niches').textContent || '[]');
      const STORAGE_PREFIX = 'scopeforge_offline_v1_';
      const PRESETS_KEY = 'scopeforge_offline_presets_v1';
      const PIPELINE_KEY = 'scopeforge_offline_pipeline_v1';
      const AI_CFG_KEY = 'scopeforge_offline_ai_cfg_v1';

      const PROVIDER_DEFAULTS = {
        openai: { endpoint: 'https://api.openai.com/v1/chat/completions', model: 'gpt-4o-mini' },
        anthropic: { endpoint: 'https://api.anthropic.com/v1/messages', model: 'claude-sonnet-4-20250514' },
        gemini: { endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent', model: 'gemini-2.5-flash' },
        openrouter: { endpoint: 'https://openrouter.ai/api/v1/chat/completions', model: 'anthropic/claude-3.5-sonnet' },
        ollama: { endpoint: 'http://localhost:11434/v1/chat/completions', model: 'llama3.1' },
        custom: { endpoint: 'https://api.example.com/v1/chat/completions', model: 'default-model' },
      };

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
        if (!w) { showToast('Pop-up blocked — allow pop-ups or download .doc instead.'); return; }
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

      function fmtMoney(amount, currency) {
        const locale = currency === 'EUR' ? 'de-DE' : currency === 'GBP' ? 'en-GB' : 'en-US';
        return new Intl.NumberFormat(locale, { style: 'currency', currency: currency || 'USD' }).format(amount || 0);
      }

      NICHES.forEach((n) => {
        const opt = document.createElement('option');
        opt.value = n.slug;
        opt.textContent = n.category + ' — ' + n.name;
        nicheSelect.appendChild(opt);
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

      function renderPipe() {
        const list = getPipe();
        let open = 0, paid = 0;
        list.forEach((d) => { if (d.stage === 'paid') paid += Number(d.amount) || 0; else open += Number(d.amount) || 0; });
        const cur = list[0]?.currency || state.currency;
        document.getElementById('pipeOpen').textContent = fmtMoney(open, cur);
        document.getElementById('pipePaid').textContent = fmtMoney(paid, cur);
        document.getElementById('pipeCount').textContent = String(list.length);
        pipelineList.innerHTML = list.length ? list.map((d) => \`
          <div class="pipe-card">
            <div style="min-width:0;flex:1 1 150px;">
              <strong style="display:block;font-size:0.84rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">\${esc(d.projectTitle)}</strong>
              <span style="font-size:0.75rem;color:var(--muted);">\${esc(d.clientCompany || d.clientName)} · <span class="mono" style="color:var(--emerald-bright);">\${esc(fmtMoney(d.amount, d.currency))}</span></span>
            </div>
            <div style="display:flex;gap:0.35rem;align-items:center;flex-wrap:wrap;">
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
      }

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

      function syncAll() { renderEditors(); renderPaper(); renderPipe(); saveState(); }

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
          renderPaper(); saveState();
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
        list.unshift({ id: 'd-' + Date.now(), projectTitle: state.projectTitle, clientName: state.clientName, clientCompany: state.clientCompany, clientEmail: state.clientEmail || '', currency: state.currency, amount: computeTotals().grandTotal, stage: 'draft', invoiceNumber: state.invoiceNumber || 'INV-2026-001', updatedAt: new Date().toISOString(), state: JSON.parse(JSON.stringify(state)) });
        savePipe(list); renderPipe(); showToast('Deal added to pipeline.');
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

      // BYOK Multi-Provider AI
      const aiProvider = document.getElementById('aiProvider');
      const aiModel = document.getElementById('aiModel');
      const aiKey = document.getElementById('aiKey');
      const aiEndpoint = document.getElementById('aiEndpoint');
      const aiStatus = document.getElementById('aiStatus');

      function loadAiCfg() {
        try {
          const saved = JSON.parse(localStorage.getItem(AI_CFG_KEY) || '{}');
          if (saved.provider && PROVIDER_DEFAULTS[saved.provider]) aiProvider.value = saved.provider;
          const d = PROVIDER_DEFAULTS[aiProvider.value];
          aiModel.value = saved.model || d.model;
          aiEndpoint.value = saved.endpoint || d.endpoint;
          aiKey.value = saved.key || '';
        } catch {
          const d = PROVIDER_DEFAULTS.openai; aiModel.value = d.model; aiEndpoint.value = d.endpoint;
        }
      }
      function saveAiCfg() {
        localStorage.setItem(AI_CFG_KEY, JSON.stringify({ provider: aiProvider.value, model: aiModel.value, endpoint: aiEndpoint.value, key: aiKey.value }));
      }
      aiProvider.onchange = () => {
        const d = PROVIDER_DEFAULTS[aiProvider.value];
        aiModel.value = d.model; aiEndpoint.value = d.endpoint; saveAiCfg();
      };
      [aiModel, aiEndpoint, aiKey].forEach((el) => el.addEventListener('input', saveAiCfg));
      loadAiCfg();

      document.getElementById('btnRunAi').onclick = async () => {
        const provider = aiProvider.value;
        const model = aiModel.value.trim();
        const key = aiKey.value.trim();
        const endpoint = aiEndpoint.value.trim();
        const brief = document.getElementById('aiBrief').value.trim();
        if (brief.length < 15) { aiStatus.textContent = 'Enter at least 15 characters of client brief.'; return; }
        if (provider !== 'ollama' && !key) { aiStatus.textContent = 'Enter your API key first.'; return; }

        const sysPrompt = 'Turn this client brief into a Scope of Work JSON object ONLY with exact keys: { "deliverables": [{ "title": string, "description": string, "hours": number }], "outOfScope": string[] }. Provide 4-7 concrete deliverables and 3-5 exclusions.';
        aiStatus.textContent = 'Calling ' + provider + ' directly from your browser...';
        try {
          let rawText = '';
          if (provider === 'anthropic') {
            const r = await fetch(endpoint, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
              body: JSON.stringify({ model, max_tokens: 1024, system: sysPrompt, messages: [{ role: 'user', content: brief }] }),
            });
            const d = await r.json();
            if (!r.ok) throw new Error(d.error?.message || 'Anthropic API error');
            rawText = d.content?.[0]?.text || '';
          } else if (provider === 'gemini') {
            const url = endpoint.replace('{model}', encodeURIComponent(model)) + '?key=' + encodeURIComponent(key);
            const r = await fetch(url, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ contents: [{ parts: [{ text: sysPrompt + '\\n\\nClient Brief:\\n' + brief }] }] }),
            });
            const d = await r.json();
            if (!r.ok) throw new Error(d.error?.message || 'Gemini API error');
            rawText = d.candidates?.[0]?.content?.parts?.[0]?.text || '';
          } else {
            const headers = { 'Content-Type': 'application/json' };
            if (key) headers['Authorization'] = 'Bearer ' + key;
            const r = await fetch(endpoint, {
              method: 'POST',
              headers,
              body: JSON.stringify({ model, messages: [{ role: 'system', content: sysPrompt }, { role: 'user', content: brief }], temperature: 0.2 }),
            });
            const d = await r.json();
            if (!r.ok) throw new Error(d.error?.message || 'API error');
            rawText = d.choices?.[0]?.message?.content || '';
          }
          const m = rawText.match(/\\{[\\s\\S]*\\}/);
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
          showToast('Scope updated via your ' + provider + ' key!');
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
