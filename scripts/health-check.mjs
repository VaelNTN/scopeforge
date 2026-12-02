const URLS = [
  'https://scopeforge.app/',
  'https://scopeforge.app/templates/',
  'https://scopeforge.app/pricing/',
  'https://scopeforge.app/download/',
  'https://scopeforge.app/scope-creep-calculator/',
  'https://scopeforge.app/freelance-rate-calculator/',
  'https://scopeforge.app/change-order-generator/',
  'https://scopeforge.app/invoice-generator/',
  'https://scopeforge.app/invoice-templates/',
  'https://scopeforge.app/invoice-templates/web-developer/',
  'https://scopeforge.app/retainer-calculator/',
  'https://scopeforge.app/retainer-packages/',
  'https://scopeforge.app/retainer-packages/seo-retainer/',
  'https://scopeforge.app/late-fee-calculator/',
  'https://scopeforge.app/contract-generator/',
  'https://scopeforge.app/contract-templates/',
  'https://scopeforge.app/contract-templates/web-development/',
  'https://scopeforge.app/nda-generator/',
  'https://scopeforge.app/nda-templates/',
  'https://scopeforge.app/nda-templates/freelancer-client/',
  'https://scopeforge.app/project-timeline-generator/',
  'https://scopeforge.app/project-profit-margin-calculator/',
  'https://scopeforge.app/milestone-payment-calculator/',
  'https://scopeforge.app/deposit-invoice-calculator/',
  'https://scopeforge.app/proposal-generator/',
  'https://scopeforge.app/proposal-templates/',
  'https://scopeforge.app/proposal-templates/web-design/',
  'https://scopeforge.app/freelance-tax-calculator/',
  'https://scopeforge.app/freelance-tax/',
  'https://scopeforge.app/freelance-tax/united-kingdom/',
  'https://scopeforge.app/freelance-tax/netherlands/',
  'https://scopeforge.app/1099-tax/',
  'https://scopeforge.app/1099-tax/california/',
  'https://scopeforge.app/1099-tax/texas/',
  'https://scopeforge.app/email-templates/',
  'https://scopeforge.app/email-templates/overdue-invoice-polite-reminder/',
  'https://scopeforge.app/project-pricing-calculator/',
  'https://scopeforge.app/client-onboarding-checklist/',
  'https://scopeforge.app/hourly-to-salary-calculator/',
  'https://scopeforge.app/salary/',
  'https://scopeforge.app/salary/50-an-hour/',
  'https://scopeforge.app/salary/100k-a-year/',
  'https://scopeforge.app/vat-gst-calculator/',
  'https://scopeforge.app/quote-generator/',
  'https://scopeforge.app/timesheet-calculator/',
  'https://scopeforge.app/sales-tax-calculator/',
  'https://scopeforge.app/sales-tax/',
  'https://scopeforge.app/sales-tax/california/',
  'https://scopeforge.app/sales-tax/texas/',
  'https://scopeforge.app/sales-tax/new-york/',
  'https://scopeforge.app/sales-tax/delaware/',
  'https://scopeforge.app/gst-hst-calculator/',
  'https://scopeforge.app/ca-tax/',
  'https://scopeforge.app/ca-tax/ontario/',
  'https://scopeforge.app/ca-tax/quebec/',
  'https://scopeforge.app/fees/',
  'https://scopeforge.app/fees/stripe/',
  'https://scopeforge.app/fees/paypal/',
  'https://scopeforge.app/fees/upwork/',
  'https://scopeforge.app/currency/',
  'https://scopeforge.app/currency/usd-to-eur/',
  'https://scopeforge.app/currency/usd-to-gbp/',
  'https://scopeforge.app/freelance-day-rate-calculator/',
  'https://scopeforge.app/break-even-calculator/',
  'https://scopeforge.app/vat/',
  'https://scopeforge.app/vat/belgium/',
  'https://scopeforge.app/vat/japan/',
  'https://scopeforge.app/rates/',
  'https://scopeforge.app/rates/shopify-developer/',
  'https://scopeforge.app/embed/',
  'https://scopeforge.app/embed/vat/',
  'https://scopeforge.app/nl/',
  'https://scopeforge.app/nl/btw-berekenen/',
  'https://scopeforge.app/fr/',
  'https://scopeforge.app/fr/calculateur-tjm/',
  'https://scopeforge.app/de/mwst-rechner/',
  'https://scopeforge.app/es/calculadora-iva/',
  'https://scopeforge.app/pt/calculadora-iva/',
  'https://scopeforge.app/it/calcolo-iva/',
  'https://scopeforge.app/pl/kalkulator-vat/',
  'https://scopeforge.app/ja/shohizei-keisan/',
  'https://scopeforge.app/tr/kdv-hesaplama/',
  'https://scopeforge.app/ko/vat-calculator/',
  'https://scopeforge.app/zh/zengzhishui/',
  'https://scopeforge.app/hi/gst-calculator/',
  'https://scopeforge.app/ar/vat-calculator/',
  'https://scopeforge.app/ru/nds-kalkulyator/',
  'https://scopeforge.app/id/kalkulator-ppn/',
  'https://scopeforge.app/vi/tinh-thue-vat/',
  'https://scopeforge.app/uk/kalkulyator-pdv/',
  'https://scopeforge.app/categories/development/',
  'https://scopeforge.app/vs/plutio/',
  'https://scopeforge.app/vs/bloom/',
  'https://scopeforge.app/guides/',
  'https://scopeforge.app/guides/how-to-write-a-scope-of-work/',
  'https://scopeforge.app/guides/freelance-invoice-template-guide/',
  'https://scopeforge.app/guides/honeybook-bonsai-alternatives-2026/',
  'https://scopeforge.app/vault/',
  'https://scopeforge.app/compare/',
  'https://scopeforge.app/vs/honeybook/',
  'https://scopeforge.app/vs/bonsai/',
  'https://scopeforge.app/vs/qwilr/',
  'https://scopeforge.app/vs/dubsado/',
  'https://scopeforge.app/llms.txt',
  'https://scopeforge.app/rss.xml',
];

let failed = false;

for (const url of URLS) {
  const start = performance.now();
  try {
    const res = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      signal: AbortSignal.timeout(15000),
    });
    const elapsedMs = Math.round(performance.now() - start);
    const status = res.status;
    console.log(`${status === 200 ? 'OK' : 'FAIL'} ${status} ${elapsedMs}ms ${url}`);
    if (status !== 200) {
      failed = true;
    }
  } catch (err) {
    const elapsedMs = Math.round(performance.now() - start);
    console.error(`FAIL ERR ${elapsedMs}ms ${url} -> ${err instanceof Error ? err.message : String(err)}`);
    failed = true;
  }
}

if (failed) {
  process.exit(1);
}
