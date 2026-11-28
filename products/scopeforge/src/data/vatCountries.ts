import type { CurrencyCode } from './types.ts';

export interface VatRateOption {
  label: string;
  rate: number;
}

export interface VatCountry {
  slug: string;
  country: string;
  region: 'Europe' | 'Asia-Pacific' | 'Americas & Middle East/Africa';
  taxName: string;
  localSearchAlias: string;
  standardRate: number;
  altRates: VatRateOption[];
  currency: CurrencyCode;
  b2bInvoiceNote: string;
  registrationNote: string;
  faqs: Array<{ question: string; answer: string }>;
}

export const VAT_COUNTRIES: VatCountry[] = [
  {
    slug: 'united-kingdom',
    country: 'United Kingdom',
    region: 'Europe',
    taxName: 'UK VAT',
    localSearchAlias: 'UK VAT Calculator',
    standardRate: 20,
    altRates: [
      { label: 'Standard 20%', rate: 20 },
      { label: 'Reduced 5%', rate: 5 },
      { label: 'Zero 0%', rate: 0 },
    ],
    currency: 'GBP',
    b2bInvoiceNote: 'Include your 9-digit UK VAT registration number, tax point date, and net/VAT breakdown per HMRC rules.',
    registrationNote: 'Mandatory HMRC VAT registration applies above the £90,000 rolling 12-month taxable turnover threshold.',
    faqs: [
      {
        question: 'How do you calculate 20% UK VAT backwards from a gross price?',
        answer: 'Divide the VAT-inclusive gross figure by 1.20 to extract the net amount, or subtract Gross / 6 directly to find the 20% VAT portion.',
      },
      {
        question: 'Do UK freelancers charge UK VAT to overseas clients?',
        answer: 'Most B2B digital and consulting services supplied to non-UK business clients fall outside the scope of UK VAT under general place-of-supply rules—confirm with your accountant.',
      },
    ],
  },
  {
    slug: 'belgium',
    country: 'Belgium',
    region: 'Europe',
    taxName: 'Belgian VAT (BTW / TVA)',
    localSearchAlias: 'BTW Berekenen / Calcul TVA Belgique',
    standardRate: 21,
    altRates: [
      { label: 'Standard 21%', rate: 21 },
      { label: 'Reduced 12%', rate: 12 },
      { label: 'Essential 6%', rate: 6 },
    ],
    currency: 'EUR',
    b2bInvoiceNote: 'Display your BE enterprise/VAT number (`BE 0xxx.xxx.xxx`), client VAT number, and "BTW verlegd" / "Reverse Charge" note when billing intra-EU B2B clients.',
    registrationNote: 'Standard Belgian BTW/TVA rate is 21% across consulting, SaaS, agency, and design retainers; small enterprise exemption may apply under €25,000 turnover.',
    faqs: [
      {
        question: 'Hoe bereken je 21% BTW terug uit een inclusief bedrag in België?',
        answer: 'Deel het totaalbedrag inclusief BTW door 1,21 om het exacte nettobedrag exclusief BTW te krijgen. Het verschil is precies de 21% BTW.',
      },
      {
        question: 'Moet een Belgische freelancer BTW aanrekenen aan B2B-klanten in de EU of VS?',
        answer: 'Bij B2B-diensten aan andere EU-btw-plichtigen geldt normaal de verleggingsregeling ("Autoliquidation / BTW verlegd"). Vermeld het BTW-nummer van beide partijen op de factuur.',
      },
    ],
  },
  {
    slug: 'netherlands',
    country: 'Netherlands',
    region: 'Europe',
    taxName: 'Dutch VAT (BTW)',
    localSearchAlias: 'BTW Berekenen Nederland (21% & 9%)',
    standardRate: 21,
    altRates: [
      { label: 'Hoog 21%', rate: 21 },
      { label: 'Laag 9%', rate: 9 },
      { label: '0% Export', rate: 0 },
    ],
    currency: 'EUR',
    b2bInvoiceNote: 'Vermeld je BTW-id (`NL...B01`), KvK-nummer en eventueel "BTW verlegd" bij zakelijke EU-opdrachtgevers.',
    registrationNote: 'In Nederland geldt het hoge BTW-tarief van 21% voor vrijwel alle zakelijke dienstverlening, software en marketing; het verlaagde tarief is 9%.',
    faqs: [
      {
        question: 'Hoe reken ik inclusief naar exclusief 21% BTW om?',
        answer: 'Deel het bedrag inclusief BTW door 1,21. Voorbeeld: €1.210 / 1,21 = €1.000 netto en €210 BTW.',
      },
      {
        question: 'Wanneer gebruik je 9% BTW vs. 21% BTW?',
        answer: 'Vrijwel alle consultancy-, code- en designprojecten vallen onder 21%. Het 9%-tarief geldt enkel voor specifieke goederen en publieke/culturele diensten.',
      },
    ],
  },
  {
    slug: 'germany',
    country: 'Germany',
    region: 'Europe',
    taxName: 'German VAT (MwSt / USt)',
    localSearchAlias: 'Mehrwertsteuer Rechner (MwSt 19% / 7%)',
    standardRate: 19,
    altRates: [
      { label: 'Standard 19%', rate: 19 },
      { label: 'Ermäßigt 7%', rate: 7 },
    ],
    currency: 'EUR',
    b2bInvoiceNote: 'Include Steuernummer or USt-IdNr (`DE...`), sequential Rechnungsnummer, Leistungsdatum, and "Steuerschuldnerschaft des Leistungsempfängers" for EU B2B reverse charge.',
    registrationNote: 'Germany levies 19% standard MwSt across consulting, software, and agency services (7% reduced rate for qualifying publishing/cultural licensing).',
    faqs: [
      {
        question: 'Wie rechne ich 19% MwSt aus dem Bruttobetrag heraus?',
        answer: 'Teilen Sie den Bruttobetrag durch 1,19, um den Nettobetrag zu erhalten (z. B. 1.190 € / 1,19 = 1.000 € netto + 190 € MwSt).',
      },
      {
        question: 'Was müssen Kleinunternehmer in Deutschland beachten?',
        answer: 'Bei Anwendung der Kleinunternehmerregelung (§ 19 UStG) wird keine Umsatzsteuer ausgewiesen und ein entsprechender Hinweis auf der Rechnung vermerkt.',
      },
    ],
  },
  {
    slug: 'france',
    country: 'France',
    region: 'Europe',
    taxName: 'French VAT (TVA)',
    localSearchAlias: 'Calcul TVA France (20% / 10% / 5.5%)',
    standardRate: 20,
    altRates: [
      { label: 'Normal 20%', rate: 20 },
      { label: 'Intermédiaire 10%', rate: 10 },
      { label: 'Réduit 5.5%', rate: 5.5 },
    ],
    currency: 'EUR',
    b2bInvoiceNote: 'List SIREN/SIRET, numéro de TVA intracommunautaire (`FR...`), total HT, montant TVA, and total TTC cleanly.',
    registrationNote: 'Standard French TVA is 20% on consulting and digital deliverables, converting Prix HT (net) to Prix TTC (gross).',
    faqs: [
      {
        question: 'Comment passer du TTC au HT avec une TVA à 20% ?',
        answer: 'Divisez le montant TTC par 1,20 pour obtenir le montant HT exact, puis soustrayez le HT du TTC pour isoler la TVA.',
      },
      {
        question: 'Que mentionner sous le régime micro-entrepreneur en franchise de TVA ?',
        answer: 'Ajoutez la mention obligatoire « TVA non applicable, art. 293 B du CGI » et facture sans TVA tant que le seuil applicable n’est pas dépassé.',
      },
    ],
  },
  {
    slug: 'spain',
    country: 'Spain',
    region: 'Europe',
    taxName: 'Spanish VAT (IVA)',
    localSearchAlias: 'Calculadora IVA España (21% / 10% / 4%)',
    standardRate: 21,
    altRates: [
      { label: 'General 21%', rate: 21 },
      { label: 'Reducido 10%', rate: 10 },
      { label: 'Superreducido 4%', rate: 4 },
    ],
    currency: 'EUR',
    b2bInvoiceNote: 'Include NIF/CIF, ROI intra-EU VAT number (`ES...`) for EU reverse charge, and applicable IRPF withholding where billing Spanish companies.',
    registrationNote: 'Spain applies a 21% general IVA rate across creative, tech, consulting, and marketing B2B engagements.',
    faqs: [
      {
        question: '¿Cómo quitar el 21% de IVA a un precio total?',
        answer: 'Divide la cantidad total (IVA incluido) entre 1,21 para obtener la base imponible neta.',
      },
      {
        question: '¿Cuándo se aplica retención de IRPF además del IVA?',
        answer: 'Los autónomos españoles que facturan a empresas ubicadas en España suelen sumar 21% de IVA y restar 15% (o 7% inicial) de IRPF sobre la base.',
      },
    ],
  },
  {
    slug: 'italy',
    country: 'Italy',
    region: 'Europe',
    taxName: 'Italian VAT (IVA)',
    localSearchAlias: 'Calcolo IVA Italia (22% / 10% / 4%)',
    standardRate: 22,
    altRates: [
      { label: 'Ordinaria 22%', rate: 22 },
      { label: 'Ridotta 10%', rate: 10 },
      { label: 'Minima 4%', rate: 4 },
    ],
    currency: 'EUR',
    b2bInvoiceNote: 'Show Partita IVA (`IT...`), Codice Fiscale, imponibile netto, aliquota IVA 22%, and Fatturazione Elettronica SDI destination code.',
    registrationNote: 'Standard Italian IVA is 22% across B2B consulting and agency projects unless operating under the Regime Forfettario.',
    faqs: [
      {
        question: 'Come scorporare l’IVA al 22% da un importo lordo?',
        answer: 'Dividi l’importo lordo per 1,22 per ottenere l’imponibile netto, quindi sottrai il netto dal lordo per ottenere l’IVA.',
      },
      {
        question: 'Come funziona l’IVA per il Regime Forfettario?',
        answer: 'I contribuenti in Regime Forfettario non applicano l’IVA in rivalsa e inseriscono l’apposita dicitura di legge (L. 190/2014).',
      },
    ],
  },
  {
    slug: 'ireland',
    country: 'Ireland',
    region: 'Europe',
    taxName: 'Irish VAT',
    localSearchAlias: 'Ireland VAT Calculator (23% / 13.5% / 9%)',
    standardRate: 23,
    altRates: [
      { label: 'Standard 23%', rate: 23 },
      { label: 'Reduced 13.5%', rate: 13.5 },
      { label: 'Second Reduced 9%', rate: 9 },
    ],
    currency: 'EUR',
    b2bInvoiceNote: 'Display Revenue VAT number (`IE...`), net fee, 23% VAT line, and Reverse Charge declaration for VAT-registered EU business buyers.',
    registrationNote: 'Ireland applies 23% standard VAT to services, consulting, software, and agency projects; services registration threshold applies at €40,000.',
    faqs: [
      {
        question: 'How do you strip 23% Irish VAT from a gross invoice?',
        answer: 'Divide the VAT-inclusive total by 1.23 to get the net price ex-VAT.',
      },
      {
        question: 'Is 23% or 13.5% used for digital consulting in Ireland?',
        answer: 'Consulting, development, design, marketing, and agency retainers use the 23% standard rate.',
      },
    ],
  },
  {
    slug: 'portugal',
    country: 'Portugal',
    region: 'Europe',
    taxName: 'Portuguese VAT (IVA)',
    localSearchAlias: 'Calculadora IVA Portugal (23% / 13% / 6%)',
    standardRate: 23,
    altRates: [
      { label: 'Continente 23%', rate: 23 },
      { label: 'Intermédia 13%', rate: 13 },
      { label: 'Reduzida 6%', rate: 6 },
    ],
    currency: 'EUR',
    b2bInvoiceNote: 'Include NIF (`PT...`), ATCUD / QR compliance on certified Portuguese invoicing, and Article 6 reverse-charge statement for cross-border EU B2B.',
    registrationNote: 'Mainland Portugal uses a 23% standard IVA rate (22% Madeira, 16% Azores).',
    faqs: [
      {
        question: 'Como calcular o valor sem IVA a 23% em Portugal?',
        answer: 'Divida o montante total com IVA por 1,23 para apurar o valor líquido sem imposto.',
      },
      {
        question: 'A taxa normal nas ilhas é igual ao continente?',
        answer: 'Não—no continente é 23%, na Madeira é 22% e nos Açores é 16%. Pode introduzir qualquer taxa personalizada no calculador.',
      },
    ],
  },
  {
    slug: 'austria',
    country: 'Austria',
    region: 'Europe',
    taxName: 'Austrian VAT (USt / MwSt)',
    localSearchAlias: 'USt Rechner Österreich (20% / 13% / 10%)',
    standardRate: 20,
    altRates: [
      { label: 'Normal 20%', rate: 20 },
      { label: 'Ermäßigt 13%', rate: 13 },
      { label: 'Ermäßigt 10%', rate: 10 },
    ],
    currency: 'EUR',
    b2bInvoiceNote: 'State UID-Nummer (`ATU...`), Ausstellungsdatum, Nettobetrag, 20% USt, and Reverse Charge reference for non-Austrian EU businesses.',
    registrationNote: 'Austria applies 20% standard Umsatzsteuer across consulting, development, and creative B2B services.',
    faqs: [
      {
        question: 'Wie berechnet man 20% Umsatzsteuer in Österreich rückwärts?',
        answer: 'Bruttobetrag durch 1,20 dividieren, um den Nettobetrag zu berechnen (z. B. 1.200 € / 1,20 = 1.000 € netto).',
      },
      {
        question: 'Was ist die österreichische Kleinunternehmergrenze?',
        answer: 'Bis zur geltenden Umsatzgrenze können Kleinunternehmer umsatzsteuerfrei nach § 6 Abs. 1 Z 27 UStG fakturieren.',
      },
    ],
  },
  {
    slug: 'finland',
    country: 'Finland',
    region: 'Europe',
    taxName: 'Finnish VAT (ALV)',
    localSearchAlias: 'ALV Laskuri Suomi (25.5% / 14% / 10%)',
    standardRate: 25.5,
    altRates: [
      { label: 'Yleinen 25.5%', rate: 25.5 },
      { label: 'Alennettu 14%', rate: 14 },
      { label: 'Alennettu 10%', rate: 10 },
    ],
    currency: 'EUR',
    b2bInvoiceNote: 'Show Business ID (Y-tunnus) and EU VAT ID (`FI...`), net fee, and Finland standard 25.5% ALV line cleanly.',
    registrationNote: 'Finland raised its standard ALV rate to 25.5% (effective Sep 2024+), making a dedicated 25.5% reverse/forward calculator essential.',
    faqs: [
      {
        question: 'How do you remove Finland 25.5% ALV from a gross price?',
        answer: 'Divide the gross ALV-inclusive figure by 1.255 to recover the net amount excluding 25.5% ALV.',
      },
      {
        question: 'Is 25.5% supported with decimals in ScopeForge invoices?',
        answer: 'Yes—both this tool and the main ScopeForge studio support fractional tax rates like 25.5% cleanly.',
      },
    ],
  },
  {
    slug: 'greece',
    country: 'Greece',
    region: 'Europe',
    taxName: 'Greek VAT (FPA / ΦΠΑ)',
    localSearchAlias: 'Υπολογισμός ΦΠΑ 24% / 13% / 6%',
    standardRate: 24,
    altRates: [
      { label: 'Κανονικός 24%', rate: 24 },
      { label: 'Μειωμένος 13%', rate: 13 },
      { label: 'Υπερμειωμένος 6%', rate: 6 },
    ],
    currency: 'EUR',
    b2bInvoiceNote: 'Show Greek AFM / VAT number (`EL...`), myDATA transmission reference, net base, and 24% ΦΠΑ.',
    registrationNote: 'Standard Greek VAT (ΦΠΑ) is 24% for services, design, engineering, and agency billing.',
    faqs: [
      {
        question: 'How do you calculate 24% FPA backwards from gross?',
        answer: 'Divide the VAT-inclusive amount by 1.24 to isolate the net subtotal and 24% ΦΠΑ portion.',
      },
      {
        question: 'Can I bill Greek B2B retainers in EUR with 24% VAT?',
        answer: 'Yes—set tax to 24% in ScopeForge Quote or Invoice Generator for instant EUR line breakdowns.',
      },
    ],
  },
  {
    slug: 'poland',
    country: 'Poland',
    region: 'Europe',
    taxName: 'Polish VAT (PTU)',
    localSearchAlias: 'Kalkulator VAT Netto Brutto (23% / 8% / 5%)',
    standardRate: 23,
    altRates: [
      { label: 'Podstawowa 23%', rate: 23 },
      { label: 'Obniżona 8%', rate: 8 },
      { label: 'Obniżona 5%', rate: 5 },
    ],
    currency: 'PLN',
    b2bInvoiceNote: 'Display NIP (`PL...` for EU transactions), KSeF/invoice number, Kwota netto, 23% VAT, and Kwota brutto in PLN or EUR.',
    registrationNote: 'Poland uses 23% standard VAT across B2B software development, marketing, consulting, and agency invoices.',
    faqs: [
      {
        question: 'Jak obliczyć netto z kwoty brutto przy 23% VAT?',
        answer: 'Podziel kwotę brutto przez 1,23, aby uzyskać kwotę netto (np. 1 230 PLN / 1,23 = 1 000 PLN netto + 230 PLN VAT).',
      },
      {
        question: 'Czy mogę fakturować w PLN i EUR?',
        answer: 'Tak—wybierz PLN lub EUR (albo dowolną z 152 walut) i wygeneruj spójną fakturę lub wycenę.',
      },
    ],
  },
  {
    slug: 'sweden',
    country: 'Sweden',
    region: 'Europe',
    taxName: 'Swedish VAT (Moms)',
    localSearchAlias: 'Räkna ut Moms Sverige (25% / 12% / 6%)',
    standardRate: 25,
    altRates: [
      { label: 'Standard 25%', rate: 25 },
      { label: 'Mat & Hotell 12%', rate: 12 },
      { label: 'Kultur & Böcker 6%', rate: 6 },
    ],
    currency: 'SEK',
    b2bInvoiceNote: 'Include Swedish Momsregistreringsnummer (`SE...01`), F-skatt approval note, net SEK amount, and 25% Moms.',
    registrationNote: 'Sweden’s standard Moms rate is 25% on B2B services, consulting, design, and software builds.',
    faqs: [
      {
        question: 'Hur räknar man ut moms baklänges vid 25% moms?',
        answer: 'Multiplicera beloppet inklusive moms med 0,80 (eller dividera med 1,25) för att få beloppet exklusive moms.',
      },
      {
        question: 'Bör jag ange Godkänd för F-skatt på fakturan?',
        answer: 'Ja, svenska frilansare och konsulter anger alltid "Godkänd för F-skatt" i betalningsvillkoren på fakturor till svenska kunder.',
      },
    ],
  },
  {
    slug: 'norway',
    country: 'Norway',
    region: 'Europe',
    taxName: 'Norwegian VAT (MVA)',
    localSearchAlias: 'MVA Kalkulator Norge (25% / 15% / 12%)',
    standardRate: 25,
    altRates: [
      { label: 'Alminnelig 25%', rate: 25 },
      { label: 'Næringsmidler 15%', rate: 15 },
      { label: 'Lav 12%', rate: 12 },
    ],
    currency: 'NOK',
    b2bInvoiceNote: 'Add "MVA" after your Organisasjonsnummer (`9xx xxx xxx MVA`) on all taxable NOK invoices once registered.',
    registrationNote: 'Norway mandates MVA registration after NOK 50,000 in taxable revenue within a 12-month period.',
    faqs: [
      {
        question: 'Hvordan trekker man fra 25% MVA fra et beløp inkludert MVA?',
        answer: 'Del beløpet inklusive MVA på 1,25 (eller gang med 0,8) for å finne prisen uten MVA.',
      },
      {
        question: 'Når må enkeltpersonforetak i Norge registreres i Merverdiavgiftsregisteret?',
        answer: 'Når avgiftspliktig omsetning passerer 50 000 NOK i løpet av en 12-månedersperiode.',
      },
    ],
  },
  {
    slug: 'denmark',
    country: 'Denmark',
    region: 'Europe',
    taxName: 'Danish VAT (Moms)',
    localSearchAlias: 'Momsberegner Danmark (25%)',
    standardRate: 25,
    altRates: [{ label: 'Standard 25%', rate: 25 }],
    currency: 'DKK',
    b2bInvoiceNote: 'Display your CVR / SE number (`DK...`), invoice date, net DKK total, and 25% Danish Moms clearly.',
    registrationNote: 'Denmark applies a uniform 25% Moms rate across almost all commercial services with mandatory registration above DKK 50,000/12mo.',
    faqs: [
      {
        question: 'Hvordan trækker man dansk 25% moms fra et beløb?',
        answer: 'Divider beløbet inkl. moms med 1,25 (svarende til at trække 20% fra totalen) for at finde nettobeløbet.',
      },
      {
        question: 'Har Danmark nedsatte momssatser som andre EU-lande?',
        answer: 'Danmark bruger en ensartet momssats på 25% på næsten alle tjenester og produkter.',
      },
    ],
  },
  {
    slug: 'switzerland',
    country: 'Switzerland',
    region: 'Europe',
    taxName: 'Swiss VAT (MWST / TVA / IVA)',
    localSearchAlias: 'MWST Rechner Schweiz (8.1% / 3.8% / 2.6%)',
    standardRate: 8.1,
    altRates: [
      { label: 'Normalsatz 8.1%', rate: 8.1 },
      { label: 'Beherbergung 3.8%', rate: 3.8 },
      { label: 'Reduziert 2.6%', rate: 2.6 },
    ],
    currency: 'CHF',
    b2bInvoiceNote: 'List Swiss UID (`CHE-xxx.xxx.xxx MWST`), net CHF amount, 8.1% MWST line, and QR-bill / IBAN instructions.',
    registrationNote: 'Switzerland’s standard MWST rate is 8.1%, typically mandatory once worldwide taxable turnover reaches CHF 100,000.',
    faqs: [
      {
        question: 'Wie rechnet man 8,1% MWST in der Schweiz aus dem Bruttobetrag heraus?',
        answer: 'Teilen Sie den Bruttobetrag durch 1,081, um den genauen Nettobetrag in CHF zu berechnen.',
      },
      {
        question: 'Ab welchem Umsatz gilt in der Schweiz die MWST-Pflicht?',
        answer: 'In der Regel ab CHF 100.000 weltweitem steuerbarem Jahresumsatz.',
      },
    ],
  },
  {
    slug: 'czech-republic',
    country: 'Czech Republic',
    region: 'Europe',
    taxName: 'Czech VAT (DPH)',
    localSearchAlias: 'Kalkulačka DPH Česko (21% / 12%)',
    standardRate: 21,
    altRates: [
      { label: 'Základní 21%', rate: 21 },
      { label: 'Snížená 12%', rate: 12 },
    ],
    currency: 'CZK',
    b2bInvoiceNote: 'Include IČO, DIČ (`CZ...`), datum uskutečnění zdanitelného plnění (DUZP), základ daně, and 21% DPH in CZK.',
    registrationNote: 'The Czech Republic consolidates reduced rates at 12% while keeping the standard B2B services rate at 21%.',
    faqs: [
      {
        question: 'Jak vypočítat základ daně z ceny s 21% DPH?',
        answer: 'Vydělte částku včetně DPH číslem 1,21 (např. 1 210 Kč / 1,21 = 1 000 Kč bez DPH).',
      },
      {
        question: 'Co znamená statut Identifikovaná osoba u českých OSVČ?',
        answer: 'Pokud jako neplátce DPH poskytujete nebo přijímáte služby ze zahraničí EU, často se registrujete jako identifikovaná osoba pro přeshraniční DPH.',
      },
    ],
  },
  {
    slug: 'romania',
    country: 'Romania',
    region: 'Europe',
    taxName: 'Romanian VAT (TVA)',
    localSearchAlias: 'Calculator TVA România (19% / 9% / 5%)',
    standardRate: 19,
    altRates: [
      { label: 'Standard 19%', rate: 19 },
      { label: 'Redusă 9%', rate: 9 },
      { label: 'Redusă 5%', rate: 5 },
    ],
    currency: 'RON',
    b2bInvoiceNote: 'Include CUI/CIF (`RO...`), e-Factura XML compliance for domestic B2B, net RON/EUR base, and 19% TVA.',
    registrationNote: 'Romania applies a 19% standard TVA rate across consulting, software, design, and digital marketing deliverables.',
    faqs: [
      {
        question: 'Cum calculezi TVA 19% invers din prețul final?',
        answer: 'Împarte prețul cu TVA la 1,19 pentru a afla valoarea netă fără TVA.',
      },
      {
        question: 'Pot emite oferte și facturi atât în RON cât și în EUR?',
        answer: 'Da—alege RON sau EUR din lista celor 152 de valute internaționale.',
      },
    ],
  },
  {
    slug: 'hungary',
    country: 'Hungary',
    region: 'Europe',
    taxName: 'Hungarian VAT (ÁFA)',
    localSearchAlias: 'ÁFA Kalkulátor Magyarország (27% / 18% / 5%)',
    standardRate: 27,
    altRates: [
      { label: 'Általános 27%', rate: 27 },
      { label: 'Kedvezményes 18%', rate: 18 },
      { label: 'Kedvezményes 5%', rate: 5 },
    ],
    currency: 'HUF',
    b2bInvoiceNote: 'Include Hungarian Adószám (`HU...` for EU trade), NAV Online Számla compliant lines, and 27% ÁFA in HUF (zero-decimal formatting).',
    registrationNote: 'Hungary holds the EU’s highest standard VAT rate at 27%, making reverse-tax extraction critical when quoting gross packages.',
    faqs: [
      {
        question: 'Hogyan számolható ki a nettó összeg 27%-os ÁFA-ból?',
        answer: 'Oszd el a bruttó összeget 1,27-tel (ez megegyezik a bruttó összeg kb. 21,26%-ának levonásával).',
      },
      {
        question: 'Hány tizedesjegyet használ a HUF formázás?',
        answer: 'A ScopeForge automatikusan egész számra (0 tizedesjegyre) kerekítve jeleníti meg a magyar forint (HUF) összegeket.',
      },
    ],
  },
  {
    slug: 'australia',
    country: 'Australia',
    region: 'Asia-Pacific',
    taxName: 'Australian GST',
    localSearchAlias: 'Australia GST Calculator (10%)',
    standardRate: 10,
    altRates: [
      { label: 'Standard GST 10%', rate: 10 },
      { label: 'GST-Free 0%', rate: 0 },
    ],
    currency: 'AUD',
    b2bInvoiceNote: 'Title your invoice "Tax Invoice", include your 11-digit ABN, and show either total incl. GST or itemized net + 10% GST per ATO rules.',
    registrationNote: 'Australian GST registration is mandatory once annual GST turnover reaches AUD $75,000.',
    faqs: [
      {
        question: 'How do you extract 10% GST from an Australian gross price?',
        answer: 'Divide the GST-inclusive total by 11 to find the GST component, or divide by 1.1 to find the ex-GST net amount.',
      },
      {
        question: 'Are Australian services exported overseas subject to 10% GST?',
        answer: 'Exports of services to overseas businesses outside Australia are generally GST-free—verify eligibility with your BAS agent.',
      },
    ],
  },
  {
    slug: 'new-zealand',
    country: 'New Zealand',
    region: 'Asia-Pacific',
    taxName: 'New Zealand GST',
    localSearchAlias: 'NZ GST Calculator (15%)',
    standardRate: 15,
    altRates: [
      { label: 'Standard GST 15%', rate: 15 },
      { label: 'Zero-Rated 0%', rate: 0 },
    ],
    currency: 'NZD',
    b2bInvoiceNote: 'Display your IRD / GST number and "Taxable Supply Information" with net NZD subtotal and 15% GST.',
    registrationNote: 'New Zealand GST registration becomes mandatory once taxable turnover exceeds NZD $60,000 in any 12-month period.',
    faqs: [
      {
        question: 'How do you calculate 15% NZ GST backwards from GST-inclusive?',
        answer: 'Multiply the GST-inclusive figure by 3 and divide by 23 (or divide gross by 1.15 for the net ex-GST figure).',
      },
      {
        question: 'What is New Zealand’s GST registration threshold?',
        answer: 'NZD $60,000 in rolling 12-month taxable supplies.',
      },
    ],
  },
  {
    slug: 'canada',
    country: 'Canada',
    region: 'Americas & Middle East/Africa',
    taxName: 'Canada GST / HST',
    localSearchAlias: 'Canada GST HST Calculator (5% / 13% / 15%)',
    standardRate: 5,
    altRates: [
      { label: 'Federal GST 5%', rate: 5 },
      { label: 'Ontario HST 13%', rate: 13 },
      { label: 'Atlantic HST 15%', rate: 15 },
      { label: 'QC GST+QST 14.975%', rate: 14.975 },
    ],
    currency: 'CAD',
    b2bInvoiceNote: 'Include your CRA Business Number (`RT0001`), province-based GST/HST rate, and CAD net/tax split.',
    registrationNote: 'Small supplier CRA GST/HST registration becomes mandatory once taxable revenues pass CAD $30,000 over four consecutive quarters.',
    faqs: [
      {
        question: 'How do GST and HST differ across Canadian provinces?',
        answer: 'Federal GST is 5% in AB/BC/SK/MB (plus provincial PST/RST where applicable), Ontario collects 13% HST, and NB/NL/NS/PE collect 15% HST.',
      },
      {
        question: 'Do Canadian consultants charge GST/HST to US clients?',
        answer: 'Most zero-rated B2B service exports consumed outside Canada carry 0% GST/HST—keep proof of non-resident business status.',
      },
    ],
  },
  {
    slug: 'india',
    country: 'India',
    region: 'Asia-Pacific',
    taxName: 'India GST',
    localSearchAlias: 'India GST Calculator (18% / 12% / 5% / 28%)',
    standardRate: 18,
    altRates: [
      { label: 'Services 18%', rate: 18 },
      { label: 'Standard 12%', rate: 12 },
      { label: 'Essential 5%', rate: 5 },
      { label: 'Luxury 28%', rate: 28 },
    ],
    currency: 'INR',
    b2bInvoiceNote: 'Show your 15-digit GSTIN, SAC/HSN service code (e.g. `9983` for IT/consulting), CGST+SGST or IGST split, and INR formatting.',
    registrationNote: 'Most Indian SaaS, software, marketing, and agency consulting falls under the 18% GST slab; export under LUT is zero-rated.',
    faqs: [
      {
        question: 'How do you extract 18% GST from an inclusive INR invoice?',
        answer: 'Divide the total INR amount by 1.18 to isolate the net fee, then subtract net from gross for the 18% GST amount.',
      },
      {
        question: 'Does India charge 18% GST on foreign freelance exports with an LUT?',
        answer: 'Under a filed Letter of Undertaking (LUT), qualifying service exports in convertible foreign currency are zero-rated for GST.',
      },
    ],
  },
  {
    slug: 'singapore',
    country: 'Singapore',
    region: 'Asia-Pacific',
    taxName: 'Singapore GST',
    localSearchAlias: 'Singapore GST Calculator (9%)',
    standardRate: 9,
    altRates: [
      { label: 'Standard 9%', rate: 9 },
      { label: 'Zero-Rated 0%', rate: 0 },
    ],
    currency: 'SGD',
    b2bInvoiceNote: 'Display "Tax Invoice", your GST Registration No., net SGD amount, and 9% GST line per IRAS requirements.',
    registrationNote: 'Singapore increased GST to 9% in 2024; IRAS registration is mandatory above SGD $1M annual taxable supplies.',
    faqs: [
      {
        question: 'How do you calculate 9% Singapore GST backwards from a total?',
        answer: 'Divide the GST-inclusive total by 1.09 to obtain the net SGD base (or multiply inclusive total by 9/109 to get the GST fraction).',
      },
      {
        question: 'When did Singapore switch from 8% to 9% GST?',
        answer: 'Singapore moved to 9% GST on January 1, 2024.',
      },
    ],
  },
  {
    slug: 'japan',
    country: 'Japan',
    region: 'Asia-Pacific',
    taxName: 'Japanese Consumption Tax (JCT)',
    localSearchAlias: '消費税計算 10%・8% (インボイス制度)',
    standardRate: 10,
    altRates: [
      { label: 'Standard 10%', rate: 10 },
      { label: 'Reduced 8%', rate: 8 },
    ],
    currency: 'JPY',
    b2bInvoiceNote: 'Display your Qualified Invoice (`適格請求書`) T-number (`T+13 digits`), 10% tax breakdown, and zero-decimal Japanese Yen (`¥`) amounts.',
    registrationNote: 'Under Japan’s Qualified Invoice System, registered B2B suppliers issue T-number invoices at 10% JCT.',
    faqs: [
      {
        question: 'How are Yen (JPY) totals formatted with 10% Japanese Consumption Tax?',
        answer: 'ScopeForge formats JPY cleanly without decimals (e.g. ¥100,000 + ¥10,000 JCT = ¥110,000).',
      },
      {
        question: 'How do you extract 10% JCT from a tax-included Yen price?',
        answer: 'Divide the tax-included JPY figure by 1.10 to calculate the ex-tax base.',
      },
    ],
  },
  {
    slug: 'south-korea',
    country: 'South Korea',
    region: 'Asia-Pacific',
    taxName: 'South Korea VAT (부가가치세)',
    localSearchAlias: '부가세 계산기 10% (KRW)',
    standardRate: 10,
    altRates: [{ label: 'Standard 10%', rate: 10 }],
    currency: 'KRW',
    b2bInvoiceNote: 'Issue Tax Invoice (`세금계산서`) with your 10-digit BRN (`사업자등록번호`), supply value (`공급가액`), and 10% VAT (`세액`) in KRW.',
    registrationNote: 'South Korea applies a flat 10% VAT across consulting, design, and software services.',
    faqs: [
      {
        question: 'How do you separate supply value and 10% VAT from KRW total?',
        answer: 'Divide total KRW by 1.10 for 공급가액; ScopeForge formats KRW cleanly with zero decimals (`₩`).',
      },
      {
        question: 'Is KRW zero-decimal formatting automatic?',
        answer: 'Yes—South Korean Won automatically formats with zero decimal places.',
      },
    ],
  },
  {
    slug: 'united-arab-emirates',
    country: 'United Arab Emirates',
    region: 'Americas & Middle East/Africa',
    taxName: 'UAE VAT',
    localSearchAlias: 'UAE VAT Calculator (5%)',
    standardRate: 5,
    altRates: [
      { label: 'Standard 5%', rate: 5 },
      { label: 'Zero-Rated 0%', rate: 0 },
    ],
    currency: 'AED',
    b2bInvoiceNote: 'Label the document "Tax Invoice", include your 15-digit FTA TRN, net AED value, and 5% UAE VAT line.',
    registrationNote: 'FTA UAE VAT registration becomes mandatory above AED 375,000 taxable supplies/imports in the preceding 12 months (voluntary from AED 187,500).',
    faqs: [
      {
        question: 'How do you calculate 5% UAE VAT cleanly?',
        answer: 'Divide an inclusive AED amount by 1.05 to recover the net fee, or add 5% (0.05×) to a net contract fee.',
      },
      {
        question: 'Must AED Tax Invoices display a TRN?',
        answer: 'Yes—any VAT-registered UAE business must show its 15-digit Tax Registration Number (TRN) on tax invoices.',
      },
    ],
  },
  {
    slug: 'saudi-arabia',
    country: 'Saudi Arabia',
    region: 'Americas & Middle East/Africa',
    taxName: 'Saudi Arabia VAT (KSA)',
    localSearchAlias: 'KSA ZATCA VAT Calculator (15%)',
    standardRate: 15,
    altRates: [{ label: 'Standard 15%', rate: 15 }],
    currency: 'SAR',
    b2bInvoiceNote: 'Include your 15-digit ZATCA VAT registration number, Fatoora e-invoice metadata, SAR subtotal, and 15% KSA VAT.',
    registrationNote: 'Saudi Arabia enforces a 15% standard VAT rate above SAR 375,000 annual taxable turnover.',
    faqs: [
      {
        question: 'How do you remove 15% KSA VAT from a gross SAR amount?',
        answer: 'Divide the inclusive SAR amount by 1.15 to calculate the net ex-VAT fee.',
      },
      {
        question: 'Can quotes and scopes be prepared in SAR?',
        answer: 'Yes—select SAR in this calculator or in the main ScopeForge studio to price client scopes directly in Saudi Riyals.',
      },
    ],
  },
  {
    slug: 'south-africa',
    country: 'South Africa',
    region: 'Americas & Middle East/Africa',
    taxName: 'South Africa VAT',
    localSearchAlias: 'South Africa SARS VAT Calculator (15%)',
    standardRate: 15,
    altRates: [{ label: 'Standard 15%', rate: 15 }],
    currency: 'ZAR',
    b2bInvoiceNote: 'Display "Tax Invoice", your 10-digit SARS VAT number, ZAR net value, and 15% VAT column cleanly.',
    registrationNote: 'South African VAT registration is compulsory when taxable supplies exceed ZAR 1 million in any 12-month period.',
    faqs: [
      {
        question: 'How do you extract 15% South African VAT backwards?',
        answer: 'Multiply the VAT-inclusive ZAR total by 15/115 to isolate VAT, or divide by 1.15 for the net ex-VAT amount.',
      },
      {
        question: 'Does ScopeForge support ZAR (`R`) formatting?',
        answer: 'Yes—South African Rand (`ZAR`) is available across this calculator, Quote Generator, Invoice Generator, and Offline Pro app.',
      },
    ],
  },
];
