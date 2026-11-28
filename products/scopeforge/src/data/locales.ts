import type { CurrencyCode } from './types.ts';

export type LocaleCode = 'nl' | 'es' | 'de' | 'fr' | 'pt';
export type LocalizedToolKind = 'vat' | 'hourly' | 'quote' | 'invoice';

export interface LocaleHub {
  lang: LocaleCode;
  languageName: string;
  flagLabel: string;
  title: string;
  metaDescription: string;
  badge: string;
  heroTitle: string;
  heroSubtitle: string;
  ctaPrimary: string;
  ctaPro: string;
  defaultCurrency: CurrencyCode;
  proPitchTitle: string;
  proPitchBody: string;
  toolsHeading: string;
}

export interface LocalizedTool {
  lang: LocaleCode;
  tool: string;
  kind: LocalizedToolKind;
  title: string;
  metaDescription: string;
  badge: string;
  h1: string;
  lead: string;
  defaultCurrency: CurrencyCode;
  defaultTaxRate?: number;
  taxPresets?: Array<{ label: string; rate: number; currency?: CurrencyCode }>;
  defaultHourlyRate?: number;
  labels: {
    currency: string;
    amount: string;
    taxRate: string;
    modeAdd: string;
    modeRemove: string;
    net: string;
    tax: string;
    gross: string;
    hourlyRate: string;
    hoursPerWeek: string;
    billableWeeks: string;
    unbillablePct: string;
    dayRate: string;
    monthlyGross: string;
    annualGross: string;
    w2Eq: string;
    projectTitle: string;
    clientName: string;
    studioName: string;
    itemsLabel: string;
    subtotal: string;
    total: string;
    copyBtn: string;
    printBtn: string;
    copiedLabel: string;
    proCta: string;
  };
  faqs: Array<{ question: string; answer: string }>;
}

export const LOCALE_HUBS: LocaleHub[] = [
  {
    lang: 'nl',
    languageName: 'Nederlands',
    flagLabel: 'NL / BE',
    title: 'Gratis BTW Calculator, Uurtarief, Offerte & Factuur Tools | ScopeForge',
    metaDescription:
      'Gratis Nederlandstalige tools zonder account voor freelancers & agencies in België en Nederland: 21% BTW berekenen, uurtarief → jaarloon, offertes & facturen in 152 valuta’s.',
    badge: 'Nederlands (BE & NL) · 0 Maandelijkse Kosten',
    heroTitle: 'Gratis Freelance Tools zonder Account of Maandabonnement',
    heroSubtitle:
      'Bereken 21% BTW (incl./excl.), reken je netto uurtarief door, maak strakke B2B-offertes en print facturen direct vanuit je browser in EUR of 152 valuta’s.',
    ctaPrimary: 'Open Engelse SOW Studio (150 Templates) →',
    ctaPro: 'Koop Pro Desktop App ($24 eenmalig)',
    defaultCurrency: 'EUR',
    proPitchTitle: 'Liever alles offline & wit-gelabeld zonder SaaS-abonnement?',
    proPitchBody:
      'Met ScopeForge Pro ($24 eenmalig via Polar.sh, geen maandelijks abonnement) download je de complete offline studio met 150 templates, 20 calculators, Client Portals en OpenRouter $0/$5 AI.',
    toolsHeading: 'Nederlandstalige Calculators & Generatoren',
  },
  {
    lang: 'es',
    languageName: 'Español',
    flagLabel: 'ES / LATAM',
    title: 'Calculadora IVA, Tarifa Freelance, Presupuestos y Facturas Gratis | ScopeForge',
    metaDescription:
      'Herramientas gratuitas sin registro para freelancers y agencias: calculadora de IVA (21% / 16% / 10%), tarifa por hora a salario anual, generador de presupuestos y facturas en 152 monedas.',
    badge: 'Español (ES & LATAM) · Sin Registro',
    heroTitle: 'Herramientas Freelance Gratuitas sin Suscripción Mensual',
    heroSubtitle:
      'Calcula el IVA inverso o directo, convierte tu tarifa por hora en ingreso anual, genera presupuestos profesionales y crea facturas listas para imprimir en 152 monedas.',
    ctaPrimary: 'Abrir Estudio SOW (150 Plantillas) →',
    ctaPro: 'Obtener Pro Offline ($24 pago único)',
    defaultCurrency: 'EUR',
    proPitchTitle: '¿Prefieres todo offline y sin marca de agua para clientes?',
    proPitchBody:
      'Con ScopeForge Pro ($24 pago único en Polar.sh, sin cuotas mensuales) obtienes la app de escritorio offline con 150 plantillas, 20 herramientas, portales para clientes e IA OpenRouter desde $0.',
    toolsHeading: 'Calculadoras y Generadores en Español',
  },
  {
    lang: 'de',
    languageName: 'Deutsch',
    flagLabel: 'DE / AT / CH',
    title: 'MwSt Rechner (19%/8.1%), Stundensatz, Angebot & Rechnung Kostenlos | ScopeForge',
    metaDescription:
      'Kostenlose Freelancer-Tools ohne Anmeldung für Deutschland, Österreich & Schweiz: 19% MwSt Rechner, Stundensatz-zu-Gehalt, Angebots-Generator & Rechnungsvorlage in 152 Währungen.',
    badge: 'Deutsch (DACH) · Ohne Anmeldung',
    heroTitle: 'Kostenlose Freelancer-Tools ohne monatliche Abo-Falle',
    heroSubtitle:
      'Berechnen Sie 19%/20%/8,1% MwSt brutto/netto, kalkulieren Sie Ihren Stundensatz & Tagessatz, und erstellen Sie saubere B2B-Angebote und Rechnungen direkt im Browser.',
    ctaPrimary: 'SOW-Studio Öffnen (150 Vorlagen) →',
    ctaPro: 'Pro Offline App ($24 einmalig)',
    defaultCurrency: 'EUR',
    proPitchTitle: 'Alle 150 Vorlagen & 20 Rechner komplett offline ohne Abo?',
    proPitchBody:
      'Mit ScopeForge Pro (einmalig $24 statt $39/Monat CRM-Abo) laden Sie das lokale Desktop-Studio mit Kundenportal, Rechnungs-Ledger und OpenRouter $0/$5 KI herunter.',
    toolsHeading: 'Deutsche Rechner & Generatoren',
  },
  {
    lang: 'fr',
    languageName: 'Français',
    flagLabel: 'FR / BE / CH / CA',
    title: 'Calcul TVA (20%/21%), Calculateur TJM, Devis & Facture Gratuit | ScopeForge',
    metaDescription:
      'Outils gratuits sans inscription pour freelances et agences : calcul TVA HT/TTC (20%, 21%, 8.1%), calculateur TJM et salaire annuel, générateur de devis et factures en 152 devises.',
    badge: 'Français (FR / BE / CH / CA) · Sans Inscription',
    heroTitle: 'Outils Freelance Gratuits sans Abonnement Mensuel',
    heroSubtitle:
      'Convertissez instantanément HT ↔ TTC (20% FR, 21% BE, 8,1% CH), calculez votre TJM et revenu net, et générez des devis et factures B2B dans 152 devises.',
    ctaPrimary: 'Ouvrir le Studio SOW (150 Modèles) →',
    ctaPro: 'Télécharger Pro Offline (24 $ à vie)',
    defaultCurrency: 'EUR',
    proPitchTitle: 'Exports PDF/Word sans filigrane & Studio complet hors ligne ?',
    proPitchBody:
      'Avec ScopeForge Pro (paiement unique de 24 $, zéro abonnement), accédez à l’app autonome 150 modèles, 20 calculateurs, Portail Client et IA OpenRouter gratuite ou à $5.',
    toolsHeading: 'Calculateurs & Générateurs en Français',
  },
  {
    lang: 'pt',
    languageName: 'Português',
    flagLabel: 'PT / BR',
    title: 'Calculadora IVA (23%), Valor Hora Freelancer, Orçamento e Fatura Grátis | ScopeForge',
    metaDescription:
      'Ferramentas gratuitas sem registo para freelancers e agências: calculadora de IVA (23% / 13% / 6%), valor hora a salário anual, gerador de orçamento e fatura em EUR, BRL e 152 moedas.',
    badge: 'Português (PT & BR) · Sem Registo',
    heroTitle: 'Ferramentas Freelancer Gratuitas sem Mensalidades',
    heroSubtitle:
      'Calcule IVA líquido/bruto, converta seu valor/hora em faturamento anual e crie orçamentos e faturas prontas para imprimir em EUR, BRL ou 152 moedas.',
    ctaPrimary: 'Abrir Estúdio SOW (150 Modelos) →',
    ctaPro: 'Adquirir Pro Offline ($24 pagamento único)',
    defaultCurrency: 'EUR',
    proPitchTitle: 'Quer tudo offline sem assinatura mensal de CRM?',
    proPitchBody:
      'Com o ScopeForge Pro ($24 pagamento único na Polar.sh), baixe o app desktop completo com 150 modelos, 20 ferramentas, Portal do Cliente e IA OpenRouter.',
    toolsHeading: 'Calculadoras e Geradores em Português',
  },
];

const LABELS = {
  nl: {
    currency: 'Munteenheid (152 ISO)',
    amount: 'Bedrag',
    taxRate: 'BTW / Belasting (%)',
    modeAdd: 'BTW toevoegen (Excl. → Incl.)',
    modeRemove: 'BTW eruit halen (Incl. → Excl.)',
    net: 'Netto (Excl. BTW)',
    tax: 'BTW-bedrag',
    gross: 'Bruto (Incl. BTW)',
    hourlyRate: 'Uurtarief',
    hoursPerWeek: 'Werkuren / week',
    billableWeeks: 'Factureerbare weken / jaar',
    unbillablePct: 'Niet-factureerbaar (sales/admin %)',
    dayRate: 'Dagtarief (8u)',
    monthlyGross: 'Maandomzet (gem.)',
    annualGross: 'Jaaromzet (bruto)',
    w2Eq: 'Vergelijkbaar brutosalaris',
    projectTitle: 'Projecttitel',
    clientName: 'Klant / Bedrijf',
    studioName: 'Jouw Studio / Naam',
    itemsLabel: 'Regels (Omschrijving | Aantal | Prijs)',
    subtotal: 'Subtotaal',
    total: 'Totaalbedrag',
    copyBtn: 'Kopieer Markdown',
    printBtn: 'Printen / Opslaan als PDF',
    copiedLabel: 'Gekopieerd ✓',
    proCta: 'Unlock Volledige Pro Desktop App ($24 eenmalig) →',
  },
  es: {
    currency: 'Moneda (152 ISO)',
    amount: 'Importe',
    taxRate: 'IVA / Impuesto (%)',
    modeAdd: 'Añadir IVA (Neto → Total)',
    modeRemove: 'Quitar IVA (Total → Neto)',
    net: 'Base Imponible (Neto)',
    tax: 'Cuota IVA',
    gross: 'Total con IVA',
    hourlyRate: 'Tarifa por Hora',
    hoursPerWeek: 'Horas / Semana',
    billableWeeks: 'Semanas facturables / Año',
    unbillablePct: 'Horas no facturables (%)',
    dayRate: 'Tarifa Diaria (8h)',
    monthlyGross: 'Media Mensual',
    annualGross: 'Facturación Anual',
    w2Eq: 'Equivalente Salario Bruto',
    projectTitle: 'Título del Proyecto',
    clientName: 'Cliente / Empresa',
    studioName: 'Tu Estudio / Nombre',
    itemsLabel: 'Líneas (Concepto | Cant. | Precio)',
    subtotal: 'Subtotal',
    total: 'Total',
    copyBtn: 'Copiar Markdown',
    printBtn: 'Imprimir / Guardar PDF',
    copiedLabel: 'Copiado ✓',
    proCta: 'Desbloquear App Pro Offline ($24 pago único) →',
  },
  de: {
    currency: 'Währung (152 ISO)',
    amount: 'Betrag',
    taxRate: 'MwSt / Steuersatz (%)',
    modeAdd: 'MwSt aufschlagen (Netto → Brutto)',
    modeRemove: 'MwSt herausrechnen (Brutto → Netto)',
    net: 'Nettobetrag',
    tax: 'MwSt-Betrag',
    gross: 'Bruttobetrag',
    hourlyRate: 'Stundensatz',
    hoursPerWeek: 'Wochenstunden',
    billableWeeks: 'Abrechenbare Wochen / Jahr',
    unbillablePct: 'Nicht abrechenbar (Akquise %)',
    dayRate: 'Tagessatz (8h)',
    monthlyGross: 'Monatsumsatz (Ø)',
    annualGross: 'Jahresumsatz (Brutto)',
    w2Eq: 'Vergleichbares Angestelltengehalt',
    projectTitle: 'Projekttitel',
    clientName: 'Kunde / Firma',
    studioName: 'Ihr Studio / Name',
    itemsLabel: 'Positionen (Titel | Menge | Preis)',
    subtotal: 'Zwischensumme',
    total: 'Gesamtbetrag',
    copyBtn: 'Markdown kopieren',
    printBtn: 'Drucken / Als PDF speichern',
    copiedLabel: 'Kopiert ✓',
    proCta: 'Pro Desktop-App freischalten ($24 einmalig) →',
  },
  fr: {
    currency: 'Devise (152 ISO)',
    amount: 'Montant',
    taxRate: 'Taux TVA (%)',
    modeAdd: 'Ajouter la TVA (HT → TTC)',
    modeRemove: 'Retirer la TVA (TTC → HT)',
    net: 'Montant HT',
    tax: 'Montant TVA',
    gross: 'Montant TTC',
    hourlyRate: 'Taux Horaire',
    hoursPerWeek: 'Heures / Semaine',
    billableWeeks: 'Semaines facturées / An',
    unbillablePct: 'Temps non facturable (%)',
    dayRate: 'TJM (Tarif Jour 8h)',
    monthlyGross: 'CA Mensuel Moyen',
    annualGross: 'CA Annuel Brut',
    w2Eq: 'Équivalent Salaire Brut',
    projectTitle: 'Nom du Projet',
    clientName: 'Client / Société',
    studioName: 'Votre Studio / Nom',
    itemsLabel: 'Lignes (Prestation | Qté | Prix)',
    subtotal: 'Total HT',
    total: 'Total TTC',
    copyBtn: 'Copier en Markdown',
    printBtn: 'Imprimer / Enregistrer en PDF',
    copiedLabel: 'Copié ✓',
    proCta: 'Débloquer l’App Pro Hors Ligne (24 $ à vie) →',
  },
  pt: {
    currency: 'Moeda (152 ISO)',
    amount: 'Valor',
    taxRate: 'IVA / Imposto (%)',
    modeAdd: 'Adicionar IVA (Líquido → Bruto)',
    modeRemove: 'Extrair IVA (Bruto → Líquido)',
    net: 'Valor Líquido',
    tax: 'Valor do IVA',
    gross: 'Valor Bruto',
    hourlyRate: 'Valor por Hora',
    hoursPerWeek: 'Horas / Semana',
    billableWeeks: 'Semanas faturáveis / Ano',
    unbillablePct: 'Horas não faturáveis (%)',
    dayRate: 'Diária (8h)',
    monthlyGross: 'Média Mensal',
    annualGross: 'Faturamento Anual',
    w2Eq: 'Salário CLT Equivalente',
    projectTitle: 'Título do Projeto',
    clientName: 'Cliente / Empresa',
    studioName: 'Seu Estúdio / Nome',
    itemsLabel: 'Itens (Descrição | Qtd | Valor)',
    subtotal: 'Subtotal',
    total: 'Total Geral',
    copyBtn: 'Copiar Markdown',
    printBtn: 'Imprimir / Salvar PDF',
    copiedLabel: 'Copiado ✓',
    proCta: 'Desbloquear App Pro Offline ($24 único) →',
  },
};

export const LOCALIZED_TOOLS: LocalizedTool[] = [
  // ================= NL =================
  {
    lang: 'nl',
    tool: 'btw-berekenen',
    kind: 'vat',
    title: 'Gratis BTW Berekenen (21%, 9%, 6% & 12%) — Incl. naar Excl. | ScopeForge',
    metaDescription:
      'Direct 21% BTW berekenen of terugrekenen van inclusief naar exclusief BTW voor België en Nederland, gratis en zonder account in EUR of 152 valuta’s.',
    badge: 'België & Nederland · BTW Calculator',
    h1: 'Gratis BTW Berekenen (21%, 9% & 6%)',
    lead: 'Reken razendsnel inclusief BTW om naar exclusief BTW of tel 21%, 12%, 9% of 6% BTW bij je offerte of factuur op.',
    defaultCurrency: 'EUR',
    defaultTaxRate: 21,
    taxPresets: [
      { label: 'Standaard 21%', rate: 21, currency: 'EUR' },
      { label: 'BE Verlaagd 12%', rate: 12, currency: 'EUR' },
      { label: 'NL Laag 9%', rate: 9, currency: 'EUR' },
      { label: 'BE Laag 6%', rate: 6, currency: 'EUR' },
    ],
    labels: LABELS.nl,
    faqs: [
      {
        question: 'Hoe reken ik inclusief 21% BTW terug naar exclusief BTW?',
        answer: 'Deel het totaalbedrag inclusief BTW door 1,21. Voorbeeld: €1.210 / 1,21 = €1.000 netto en €210 BTW.',
      },
      {
        question: 'Werkt deze BTW-calculator voor zowel België als Nederland?',
        answer: 'Ja—gebruik de 1-klik knoppen voor 21% (standaard BE/NL), 12% & 6% (BE), of 9% (NL), plus eigen percentages.',
      },
    ],
  },
  {
    lang: 'nl',
    tool: 'uurtarief-berekenen',
    kind: 'hourly',
    title: 'Gratis Freelance Uurtarief & Dagtarief Calculator (NL/BE) | ScopeForge',
    metaDescription:
      'Bereken wat jouw freelance uurtarief oplevert per dag, per maand en per jaar na niet-factureerbare acquisitie-uren en zelfstandigenkosten.',
    badge: 'Freelance Tarief & Inkomen · 152 Valuta’s',
    h1: 'Freelance Uurtarief → Jaaromzet Calculator',
    lead: 'Zet je uurtarief om in een realistisch dagtarief (8u), maandomzet en vergelijkbaar brutosalaris na 20% niet-factureerbare admin/sales.',
    defaultCurrency: 'EUR',
    defaultHourlyRate: 85,
    labels: LABELS.nl,
    faqs: [
      {
        question: 'Welk percentage niet-factureerbare uren is realistisch voor een freelancer?',
        answer: 'Reken gemiddeld 20% tot 30% voor offertes maken, boekhouding, klantcalls en marketing.',
      },
      {
        question: 'Waarom ligt een freelance uurtarief hoger dan een bruto uurloon in loondienst?',
        answer: 'Als zelfstandige draag je zelf vakantiedagen, ziekteverzekering, pensioenopbouw, laptops/licenties en leeglooprisico.',
      },
    ],
  },
  {
    lang: 'nl',
    tool: 'offerte-maken',
    kind: 'quote',
    title: 'Gratis Zakelijke Offerte Maken (PDF & Markdown) | ScopeForge',
    metaDescription:
      'Maak gratis en zonder account een overzichtelijke B2B-offerte met posten, 21% BTW en PDF-export in EUR of 152 valuta’s.',
    badge: 'Gratis Offerte Generator · Zonder Account',
    h1: 'Gratis B2B Offerte Maken & Printen',
    lead: 'Voeg leveringen en prijzen toe, kies je BTW-percentage en exporteer direct als nette Markdown of printklare PDF.',
    defaultCurrency: 'EUR',
    defaultTaxRate: 21,
    labels: LABELS.nl,
    faqs: [
      {
        question: 'Kan ik offertes maken zonder mij te registreren?',
        answer: 'Ja—alles draait volledig lokaal in je browser zonder account, watermerk op je calculatie of opslag op onze servers.',
      },
      {
        question: 'Hoe koppel ik een goedgekeurde offerte aan een waterdicht contract?',
        answer: 'Gebruik de ScopeForge SOW Studio met 150 templates of ontgrendel Pro ($24 eenmalig) voor Word-export en interactieve Client Portals.',
      },
    ],
  },
  {
    lang: 'nl',
    tool: 'factuur-maken',
    kind: 'invoice',
    title: 'Gratis Factuur Maken & Printen (BTW 21% & IBAN) | ScopeForge',
    metaDescription:
      'Maak direct gratis een freelance factuur met factuurregels, 21% BTW en printklare PDF-opmaak zonder abonnement of account.',
    badge: 'Gratis Factuur Generator · BE & NL',
    h1: 'Gratis Factuur Maken zonder SaaS-Abonnement',
    lead: 'Stel binnen 60 seconden een overzichtelijke factuur op met automatische 21% BTW-berekening en printklaar PDF-voorbeeld.',
    defaultCurrency: 'EUR',
    defaultTaxRate: 21,
    labels: LABELS.nl,
    faqs: [
      {
        question: 'Zijn mijn klantgegevens privé?',
        answer: 'Volledig—facturen worden 100% lokaal op jouw eigen apparaat opgebouwd.',
      },
      {
        question: 'Ondersteunt de factuurtool zowel 21% BTW als 0% BTW verlegd?',
        answer: 'Ja—stel het BTW-percentage in op 21%, 9%, 6% of 0% voor intracommunautaire facturen.',
      },
    ],
  },

  // ================= ES =================
  {
    lang: 'es',
    tool: 'calculadora-iva',
    kind: 'vat',
    title: 'Calculadora de IVA Gratis (21%, 16%, 10% y 4%) — Directo e Inverso | ScopeForge',
    metaDescription:
      'Calcula o extrae el IVA (21% España, 16% México, 10% y 4%) al instante en EUR, USD o MXN sin registro.',
    badge: 'España y LATAM · Calculadora IVA',
    h1: 'Calculadora de IVA Gratis (Añadir o Quitar IVA)',
    lead: 'Convierte importes netos a total con IVA o extrae el IVA al 21%, 16% o 10% al instante.',
    defaultCurrency: 'EUR',
    defaultTaxRate: 21,
    taxPresets: [
      { label: 'ES General 21%', rate: 21, currency: 'EUR' },
      { label: 'MX General 16%', rate: 16, currency: 'MXN' },
      { label: 'ES Reducido 10%', rate: 10, currency: 'EUR' },
      { label: 'ES Superred. 4%', rate: 4, currency: 'EUR' },
    ],
    labels: LABELS.es,
    faqs: [
      {
        question: '¿Cómo quitar el 21% de IVA a un precio final?',
        answer: 'Divide el precio total entre 1,21 para obtener la base imponible exacta.',
      },
      {
        question: '¿Sirve también para el 16% de IVA en México?',
        answer: 'Sí—pulsa el botón MX 16% para cambiar automáticamente a 16% y formato MXN.',
      },
    ],
  },
  {
    lang: 'es',
    tool: 'tarifa-freelance',
    kind: 'hourly',
    title: 'Calculadora de Tarifa Freelance por Hora y Salario Anual | ScopeForge',
    metaDescription:
      'Convierte tu tarifa por hora en ingreso mensual, facturación anual y salario bruto equivalente en 152 monedas.',
    badge: 'Tarifa Freelance · 152 Monedas',
    h1: 'Calculadora de Tarifa por Hora a Salario',
    lead: 'Descubre tu facturación anual realista descontando horas no facturables de ventas y gestión.',
    defaultCurrency: 'EUR',
    defaultHourlyRate: 60,
    labels: LABELS.es,
    faqs: [
      {
        question: '¿Cuántas semanas al año trabaja un freelancer de media?',
        answer: 'Descontando festivos y vacaciones, lo más prudente es calcular sobre 46 a 48 semanas facturables.',
      },
      {
        question: '¿Cómo cobrar mejor sin discutir el precio por hora?',
        answer: 'Usa la tarifa por hora como suelo interno y entrega presupuestos cerrados por proyecto.',
      },
    ],
  },
  {
    lang: 'es',
    tool: 'generador-presupuestos',
    kind: 'quote',
    title: 'Generador de Presupuestos Freelance Gratis (PDF y Markdown) | ScopeForge',
    metaDescription:
      'Crea presupuestos detallados por partidas con IVA, descuentos y exportación rápida sin cuentas ni suscripciones.',
    badge: 'Generador de Presupuestos · Sin Registro',
    h1: 'Generador de Presupuestos y Cotizaciones Gratis',
    lead: 'Detalla entregables, aplica IVA y comparte o imprime tu presupuesto profesional en segundos.',
    defaultCurrency: 'EUR',
    defaultTaxRate: 21,
    labels: LABELS.es,
    faqs: [
      {
        question: '¿Puedo cambiar la moneda a USD, MXN, COP o ARS?',
        answer: 'Sí—tienes 152 monedas ISO 4217 disponibles al instante.',
      },
      {
        question: '¿El generador guarda mis precios en la nube?',
        answer: 'No—todo se calcula en tu navegador con total privacidad.',
      },
    ],
  },
  {
    lang: 'es',
    tool: 'generador-facturas',
    kind: 'invoice',
    title: 'Generador de Facturas Gratis para Autónomos y Agencias | ScopeForge',
    metaDescription:
      'Genera facturas profesionales con desglose de IVA e impresión PDF al instante en 152 divisas sin suscripción.',
    badge: 'Facturación Gratis · Sin Cuenta',
    h1: 'Generador de Facturas Profesionales Gratis',
    lead: 'Introduce conceptos, aplica el tipo de IVA correspondiente e imprime en PDF limpio en 1 minuto.',
    defaultCurrency: 'EUR',
    defaultTaxRate: 21,
    labels: LABELS.es,
    faqs: [
      {
        question: '¿Puedo emitir facturas sin IVA (0%) para clientes internacionales?',
        answer: 'Sí—ajusta el porcentaje de impuesto a 0% con un clic.',
      },
      {
        question: '¿Qué ofrece ScopeForge Pro por $24 pago único?',
        answer: 'Aplicación offline descargable con 150 plantillas SOW, libro fiscal trimestral y exportación a Word.',
      },
    ],
  },

  // ================= DE =================
  {
    lang: 'de',
    tool: 'mwst-rechner',
    kind: 'vat',
    title: 'Kostenloser MwSt Rechner (19%, 20%, 8,1% & 7%) — Brutto & Netto | ScopeForge',
    metaDescription:
      'Sofort 19% MwSt (DE), 20% USt (AT) oder 8,1% MWST (CH) von Netto zu Brutto oder rückwärts berechnen in EUR und CHF.',
    badge: 'DACH MwSt Rechner · Kostenlos',
    h1: 'Kostenloser Mehrwertsteuer-Rechner (DE / AT / CH)',
    lead: 'Berechnen Sie 19%, 20%, 8,1% oder 7% Umsatzsteuer exakt vom Netto- oder Bruttobetrag in EUR und CHF.',
    defaultCurrency: 'EUR',
    defaultTaxRate: 19,
    taxPresets: [
      { label: 'DE 19%', rate: 19, currency: 'EUR' },
      { label: 'AT 20%', rate: 20, currency: 'EUR' },
      { label: 'CH 8.1%', rate: 8.1, currency: 'CHF' },
      { label: 'DE Erm. 7%', rate: 7, currency: 'EUR' },
    ],
    labels: LABELS.de,
    faqs: [
      {
        question: 'Wie rechnet man 19% MwSt aus dem Bruttobetrag heraus?',
        answer: 'Teilen Sie den Bruttobetrag durch 1,19 (z. B. 1.190 € / 1,19 = 1.000 € netto + 190 € MwSt).',
      },
      {
        question: 'Funktioniert der Rechner auch mit dem Schweizer Satz von 8,1%?',
        answer: 'Ja—klicken Sie auf "CH 8.1%", um direkt 8,1% MWST und CHF einzustellen.',
      },
    ],
  },
  {
    lang: 'de',
    tool: 'stundensatz-rechner',
    kind: 'hourly',
    title: 'Freelancer Stundensatz-zu-Gehalt & Tagessatz Rechner | ScopeForge',
    metaDescription:
      'Wandeln Sie Ihren Freelancer-Stundensatz realistisch in Tagessatz, Monatsumsatz, Jahresumsatz und vergleichbares Gehalt um.',
    badge: 'DACH Honorar-Rechner · 152 Währungen',
    h1: 'Freelancer Stundensatz & Tagessatz Rechner',
    lead: 'Kalkulieren Sie realistische Jahresumsätze inklusive unbezahlter Akquisezeit und Selbstständigen-Gemeinkosten.',
    defaultCurrency: 'EUR',
    defaultHourlyRate: 95,
    labels: LABELS.de,
    faqs: [
      {
        question: 'Wie wird der 8h-Tagessatz aus dem Stundensatz berechnet?',
        answer: 'Ihr Stundensatz multipliziert mit 8 Stunden ergibt den Standard-Tagessatz.',
      },
      {
        question: 'Warum rechnet man mit ~20% nicht abrechenbarer Arbeitszeit?',
        answer: 'Angebote, Buchhaltung, Abstimmungen und Vertrieb werden meist nicht direkt fakturiert.',
      },
    ],
  },
  {
    lang: 'de',
    tool: 'angebot-erstellen',
    kind: 'quote',
    title: 'Kostenloser Angebots-Generator für Freelancer & Agenturen | ScopeForge',
    metaDescription:
      'Erstellen Sie strukturierte B2B-Angebote mit Positionen, Rabatt, 19% MwSt und PDF-Druck ohne Anmeldung.',
    badge: 'Angebots-Generator · Ohne Login',
    h1: 'Kostenlos B2B-Angebot erstellen & drucken',
    lead: 'Positionen erfassen, 19% oder 8,1% MwSt wählen und als Markdown kopieren oder sauber als PDF drucken.',
    defaultCurrency: 'EUR',
    defaultTaxRate: 19,
    labels: LABELS.de,
    faqs: [
      {
        question: 'Werden meine Kundendaten an einen Server gesendet?',
        answer: 'Nein—alle Eingaben bleiben zu 100% lokal in Ihrem Browser.',
      },
      {
        question: 'Kann ich Angebote in CHF für Schweizer Kunden erstellen?',
        answer: 'Ja—wählen Sie einfach CHF aus 152 verfügbaren Weltwährungen.',
      },
    ],
  },
  {
    lang: 'de',
    tool: 'rechnung-schreiben',
    kind: 'invoice',
    title: 'Kostenlos Rechnung schreiben (PDF & 19% MwSt) | ScopeForge',
    metaDescription:
      'Schreiben Sie kostenlos saubere Rechnungen mit Leistungspositionen und 19% MwSt-Ausweis direkt als PDF.',
    badge: 'Rechnungs-Generator · DACH',
    h1: 'Kostenlos Rechnung schreiben ohne Abo',
    lead: 'Schnelle Rechnungsvorlage für Freelancer mit automatischer Netto/MwSt/Brutto-Berechnung.',
    defaultCurrency: 'EUR',
    defaultTaxRate: 19,
    labels: LABELS.de,
    faqs: [
      {
        question: 'Kann ich als Kleinunternehmer 0% MwSt einstellen?',
        answer: 'Ja—setzen Sie den Steuersatz einfach auf 0% und ergänzen Sie Ihren § 19 UStG Hinweis in den Notizen.',
      },
      {
        question: 'Was bietet ScopeForge Pro für einmalig $24?',
        answer: 'Komplette Offline-Desktop-App mit 150 Projektvertrags-Vorlagen, EÜR-Kassenbuch und Word-Export.',
      },
    ],
  },

  // ================= FR =================
  {
    lang: 'fr',
    tool: 'calcul-tva',
    kind: 'vat',
    title: 'Calcul TVA Gratuit (20%, 21%, 8,1% & 10%) — HT en TTC | ScopeForge',
    metaDescription:
      'Calculez gratuitement la TVA française (20%), belge (21%) ou suisse (8,1%) : passez du HT au TTC ou inversement en EUR et CHF.',
    badge: 'FR / BE / CH · Calculatrice TVA',
    h1: 'Calcul TVA Gratuit (Conversion HT ↔ TTC)',
    lead: 'Ajoutez ou extrayez instantanément la TVA à 20% (France), 21% (Belgique) ou 8,1% (Suisse) en EUR ou CHF.',
    defaultCurrency: 'EUR',
    defaultTaxRate: 20,
    taxPresets: [
      { label: 'FR Normal 20%', rate: 20, currency: 'EUR' },
      { label: 'BE Standard 21%', rate: 21, currency: 'EUR' },
      { label: 'CH Normale 8.1%', rate: 8.1, currency: 'CHF' },
      { label: 'FR Réduit 10%', rate: 10, currency: 'EUR' },
    ],
    labels: LABELS.fr,
    faqs: [
      {
        question: 'Comment calculer le montant HT à partir du TTC (TVA 20%) ?',
        answer: 'Divisez simplement le montant TTC par 1,20 pour obtenir le montant exact Hors Taxes.',
      },
      {
        question: 'Cet outil fonctionne-t-il pour la TVA belge à 21% ?',
        answer: 'Oui—cliquez sur le bouton "BE Standard 21%" ou ajustez librement le taux.',
      },
    ],
  },
  {
    lang: 'fr',
    tool: 'calculateur-tjm',
    kind: 'hourly',
    title: 'Calculateur TJM Freelance & Revenu Annuel (FR/BE/CH) | ScopeForge',
    metaDescription:
      'Calculez votre TJM (Tarif Journalier Moyen), chiffre d’affaires mensuel/annuel et équivalent salaire brut à partir de votre taux horaire.',
    badge: 'Calculateur TJM · 152 Devises',
    h1: 'Calculateur TJM & Chiffre d’Affaires Freelance',
    lead: 'Estimez votre TJM 8h et votre chiffre d’affaires annuel réaliste en tenant compte du temps non facturable.',
    defaultCurrency: 'EUR',
    defaultHourlyRate: 80,
    labels: LABELS.fr,
    faqs: [
      {
        question: 'Comment passer du taux horaire au TJM ?',
        answer: 'Le TJM standard correspond à 8 heures de facturation par jour (ex. 80 €/h = 640 €/jour).',
      },
      {
        question: 'Combien de jours facturés par an prévoir ?',
        answer: 'En comptant ~20% de prospection/admin sur 48 semaines, vous facturez environ 180 à 200 jours utiles par an.',
      },
    ],
  },
  {
    lang: 'fr',
    tool: 'generateur-devis',
    kind: 'quote',
    title: 'Générateur de Devis Freelance Gratuit (PDF & Markdown) | ScopeForge',
    metaDescription:
      'Créez un devis client structuré avec lignes chiffrées, TVA 20%/21% et export PDF ou Markdown sans créer de compte.',
    badge: 'Devis B2B Gratuit · Sans Inscription',
    h1: 'Générateur de Devis Freelance Gratuit',
    lead: 'Chiffrez vos prestations, appliquez la TVA (20% FR / 21% BE) et exportez votre devis prêt à signer.',
    defaultCurrency: 'EUR',
    defaultTaxRate: 20,
    labels: LABELS.fr,
    faqs: [
      {
        question: 'Puis-je créer un devis en EUR, CHF ou CAD ?',
        answer: 'Oui—152 devises mondiales sont intégrées nativement.',
      },
      {
        question: 'Comment protéger un devis accepté contre les demandes hors périmètre ?',
        answer: 'Utilisez le studio ScopeForge SOW avec clauses d’exclusion et avenants payants.',
      },
    ],
  },
  {
    lang: 'fr',
    tool: 'generateur-facture',
    kind: 'invoice',
    title: 'Générateur de Facture Gratuit sans Inscription (HT/TTC) | ScopeForge',
    metaDescription:
      'Générez gratuitement une facture freelance conforme avec calcul automatique HT, TVA et TTC prête à imprimer en PDF.',
    badge: 'Facture Gratuite · FR / BE / CH',
    h1: 'Générateur de Facture Freelance Gratuit',
    lead: 'Éditez vos lignes de prestation, calculez le TTC et exportez en PDF propre directement depuis votre navigateur.',
    defaultCurrency: 'EUR',
    defaultTaxRate: 20,
    labels: LABELS.fr,
    faqs: [
      {
        question: 'Puis-je facturer en franchise de TVA (0% — art. 293 B du CGI) ?',
        answer: 'Oui—mettez le taux de TVA à 0% et indiquez la mention légale dans les notes.',
      },
      {
        question: 'Que débloque ScopeForge Pro à 24 $ paiement unique ?',
        answer: 'L’application hors ligne complète (150 modèles, Portail Client, Livre comptable et IA OpenRouter).',
      },
    ],
  },

  // ================= PT =================
  {
    lang: 'pt',
    tool: 'calculadora-iva',
    kind: 'vat',
    title: 'Calculadora de IVA Grátis (23%, 13%, 6%) — Com ou Sem IVA | ScopeForge',
    metaDescription:
      'Calcule ou retire o IVA (23% Continente, 22% Madeira, 13% e 6%) em EUR ou BRL gratuitamente e sem registo.',
    badge: 'Portugal & Brasil · Calculadora IVA',
    h1: 'Calculadora de IVA Grátis (Incluir ou Extrair)',
    lead: 'Adicione 23% de IVA ao valor líquido ou extraia o IVA do preço final com um clique.',
    defaultCurrency: 'EUR',
    defaultTaxRate: 23,
    taxPresets: [
      { label: 'PT Continente 23%', rate: 23, currency: 'EUR' },
      { label: 'PT Madeira 22%', rate: 22, currency: 'EUR' },
      { label: 'PT Intermédia 13%', rate: 13, currency: 'EUR' },
      { label: 'PT Reduzida 6%', rate: 6, currency: 'EUR' },
    ],
    labels: LABELS.pt,
    faqs: [
      {
        question: 'Como calcular o valor sem IVA a 23%?',
        answer: 'Divida o montante com IVA por 1,23 para apurar o valor líquido exato.',
      },
      {
        question: 'Funciona em Reais (BRL) e Euros (EUR)?',
        answer: 'Sim—selecione EUR, BRL ou qualquer uma das 152 moedas ISO 4217.',
      },
    ],
  },
  {
    lang: 'pt',
    tool: 'valor-hora-freelancer',
    kind: 'hourly',
    title: 'Calculadora Valor Hora Freelancer e Faturamento Anual | ScopeForge',
    metaDescription:
      'Converta seu valor por hora em diária, faturamento mensal, faturamento anual bruto e salário equivalente em EUR ou BRL.',
    badge: 'Valor Hora · 152 Moedas',
    h1: 'Calculadora Valor Hora Freelancer → Anual',
    lead: 'Calcule quanto você precisa cobrar por hora considerando horas comerciais não faturáveis e férias.',
    defaultCurrency: 'EUR',
    defaultHourlyRate: 55,
    labels: LABELS.pt,
    faqs: [
      {
        question: 'Como transformar o valor/hora em diária de projeto?',
        answer: 'Multiplique seu valor/hora por 8 horas para definir o valor padrão da diária.',
      },
      {
        question: 'Por que descontar ~20% de horas não faturáveis?',
        answer: 'Prospecção, orçamentos e burocracia consomem tempo produtivo que precisa ser diluído na sua tarifa.',
      },
    ],
  },
  {
    lang: 'pt',
    tool: 'gerador-orcamento',
    kind: 'quote',
    title: 'Gerador de Orçamento Freelancer Grátis (PDF e Markdown) | ScopeForge',
    metaDescription:
      'Crie orçamentos B2B detalhados com itens, impostos/IVA e impressão em PDF sem criar conta.',
    badge: 'Orçamento Grátis · Sem Cadastro',
    h1: 'Gerador de Orçamento Profissional Grátis',
    lead: 'Monte propostas e orçamentos em EUR ou BRL com total automático e exportação imediata.',
    defaultCurrency: 'EUR',
    defaultTaxRate: 23,
    labels: LABELS.pt,
    faqs: [
      {
        question: 'Posso gerar orçamentos em BRL (R$) e USD ($)?',
        answer: 'Sim—alterne facilmente entre BRL, EUR, USD e mais 149 moedas.',
      },
      {
        question: 'Preciso criar conta para imprimir ou copiar?',
        answer: 'Não—tudo funciona direto no seu navegador de forma 100% privada.',
      },
    ],
  },
  {
    lang: 'pt',
    tool: 'gerador-fatura',
    kind: 'invoice',
    title: 'Gerador de Fatura e Recibo Freelancer Grátis (EUR / BRL) | ScopeForge',
    metaDescription:
      'Gere faturas profissionais prontas para imprimir com cálculo automático de IVA/impostos em 152 moedas.',
    badge: 'Fatura Grátis · PT & BR',
    h1: 'Gerador de Fatura / Cobrança Grátis',
    lead: 'Crie cobranças limpas com descrição de serviços, IVA e visualização pronta para PDF.',
    defaultCurrency: 'EUR',
    defaultTaxRate: 23,
    labels: LABELS.pt,
    faqs: [
      {
        question: 'Funciona para cobranças internacionais sem IVA?',
        answer: 'Sim—basta ajustar a alíquota para 0%.',
      },
      {
        question: 'O que vem no ScopeForge Pro ($24 pagamento único)?',
        answer: 'App desktop offline completo com 150 modelos de contrato/SOW, Portal do Cliente e IA via OpenRouter.',
      },
    ],
  },
];
