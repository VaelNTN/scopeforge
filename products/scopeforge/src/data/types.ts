export type NicheCategory = 'Development' | 'Design' | 'Marketing' | 'Media' | 'Consulting';

export type CurrencyCode = 'USD' | 'EUR' | 'GBP';

export interface DeliverableItem {
  id: string;
  title: string;
  description: string;
  hours: number;
  rate: number;
  included: boolean;
}

export interface MilestoneItem {
  id: string;
  label: string;
  percentage: number;
  timing: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface NicheTemplate {
  slug: string;
  name: string;
  shortName: string;
  category: NicheCategory;
  seoTitle: string;
  metaDescription: string;
  heroSubtitle: string;
  typicalBudgetRange: string;
  typicalDurationWeeks: number;
  defaultHourlyRate: number;
  defaultRevisionRounds: number;
  deliverables: DeliverableItem[];
  milestones: MilestoneItem[];
  outOfScope: string[];
  paymentTerms: string;
  scopeCreepTips: string[];
  faqs: FaqItem[];
  relatedSlugs: string[];
}
