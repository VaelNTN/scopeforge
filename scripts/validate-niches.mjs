import { NICHES } from '../products/scopeforge/src/data/niches.ts';

const errors = [];
const slugs = new Set();

if (NICHES.length < 125) {
  errors.push(`Expected at least 125 niches, found ${NICHES.length}`);
}

for (const niche of NICHES) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(niche.slug)) {
    errors.push(`[${niche.slug}] Invalid kebab-case slug`);
  }
  if (slugs.has(niche.slug)) {
    errors.push(`[${niche.slug}] Duplicate slug`);
  }
  slugs.add(niche.slug);

  if (niche.seoTitle.length < 30 || niche.seoTitle.length > 70) {
    errors.push(`[${niche.slug}] seoTitle length (${niche.seoTitle.length}) should be 30–70 chars`);
  }
  if (niche.metaDescription.length < 90 || niche.metaDescription.length > 170) {
    errors.push(`[${niche.slug}] metaDescription length (${niche.metaDescription.length}) should be 90–170 chars`);
  }
  if (niche.deliverables.length < 5) {
    errors.push(`[${niche.slug}] Expected >= 5 deliverables, got ${niche.deliverables.length}`);
  }
  for (const d of niche.deliverables) {
    if (d.hours <= 0 || d.rate <= 0) {
      errors.push(`[${niche.slug}] Deliverable "${d.title}" must have positive hours and rate`);
    }
  }
  const milestoneSum = niche.milestones.reduce((acc, m) => acc + m.percentage, 0);
  if (Math.abs(milestoneSum - 100) > 0.01) {
    errors.push(`[${niche.slug}] Milestones sum to ${milestoneSum}%, expected 100%`);
  }
  if (niche.outOfScope.length < 4) {
    errors.push(`[${niche.slug}] Expected >= 4 outOfScope clauses, got ${niche.outOfScope.length}`);
  }
  if (niche.faqs.length < 3) {
    errors.push(`[${niche.slug}] Expected >= 3 FAQs, got ${niche.faqs.length}`);
  }
}

for (const niche of NICHES) {
  for (const rel of niche.relatedSlugs) {
    if (!slugs.has(rel)) {
      errors.push(`[${niche.slug}] relatedSlug "${rel}" does not exist`);
    }
    if (rel === niche.slug) {
      errors.push(`[${niche.slug}] relatedSlugs should not self-reference`);
    }
  }
}

if (errors.length > 0) {
  console.error('Niche validation FAILED:\n' + errors.map((e) => ` - ${e}`).join('\n'));
  process.exit(1);
}

console.log(`Niche validation PASSED: ${NICHES.length}/${NICHES.length} niches verified with 0 errors.`);
