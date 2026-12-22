import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateProjectEstimate,
  convertFromToman,
  DEFAULT_PRICING_CONFIG,
  formatCompactCurrency,
  formatCurrency,
  formatToman,
  generateTrackingCode,
  getCostShareBreakdown,
  getPricingAdvisories,
} from './pricingEngine';

test('calculates corporate website baseline estimate in Toman', () => {
  const result = calculateProjectEstimate(
    {
      projectType: 'pt-corporate',
      devMethod: 'dm-customized',
      designLevel: 'dl-basic',
      pageCount: 5,
      languagesCount: 1,
      selectedFeatureIds: [],
      currency: 'TOMAN',
    },
    DEFAULT_PRICING_CONFIG
  );

  assert.equal(result.baseAmount, 28_000_000);
  assert.equal(result.pagesCost, 0);
  assert.equal(result.languagesCost, 0);
  assert.equal(result.subtotal, 28_000_000);
  assert.ok(result.estimatedMin < result.subtotal);
  assert.ok(result.estimatedMax > result.subtotal);
  assert.equal(result.requiresExpertReview, false);
});

test('adds extra pages, multi-language surcharge, features, and deduplicates IDs', () => {
  const result = calculateProjectEstimate(
    {
      projectType: 'pt-ecommerce',
      devMethod: 'dm-full',
      designLevel: 'dl-premium',
      pageCount: 10,
      languagesCount: 2,
      selectedFeatureIds: ['ec-gateway', 'ec-gateway', 'ai-chatbot'],
      currency: 'USD',
    },
    DEFAULT_PRICING_CONFIG
  );

  assert.equal(result.currency, 'USD');
  assert.ok(result.pagesCost > 0);
  assert.ok(result.languagesCost > 0);
  assert.ok(result.featuresTotal > 0);
  const featureRows = result.breakdown.filter((b) => b.id === 'ec-gateway');
  assert.equal(featureRows.length, 1);
  assert.ok(result.estimatedMax >= result.estimatedMin);
});

test('applies valid discount code and ignores unknown codes', () => {
  const withDiscount = calculateProjectEstimate(
    {
      projectType: 'pt-landing',
      devMethod: 'dm-customized',
      designLevel: 'dl-basic',
      pageCount: 1,
      languagesCount: 1,
      selectedFeatureIds: [],
      currency: 'TOMAN',
      discountCode: 'edxwelcome',
    },
    DEFAULT_PRICING_CONFIG
  );

  assert.equal(withDiscount.discountApplied, 'EDXWELCOME');
  assert.ok(withDiscount.discountAmount > 0);

  const withoutDiscount = calculateProjectEstimate(
    {
      projectType: 'pt-landing',
      devMethod: 'dm-customized',
      designLevel: 'dl-basic',
      pageCount: 1,
      languagesCount: 1,
      selectedFeatureIds: [],
      currency: 'TOMAN',
      discountCode: 'FAKE99',
    },
    DEFAULT_PRICING_CONFIG
  );

  assert.equal(withoutDiscount.discountApplied, null);
  assert.equal(withoutDiscount.discountAmount, 0);
});

test('flags expert review for complex web apps or >40 pages', () => {
  const result = calculateProjectEstimate(
    {
      projectType: 'pt-corporate',
      devMethod: 'dm-customized',
      designLevel: 'dl-basic',
      pageCount: 50,
      languagesCount: 1,
      selectedFeatureIds: [],
      currency: 'TOMAN',
    },
    DEFAULT_PRICING_CONFIG
  );
  assert.equal(result.requiresExpertReview, true);
});

test('generates well-formed tracking codes', () => {
  const code = generateTrackingCode('EDX');
  assert.match(code, /^EDX-[A-Z0-9]{6}$/);
});

test('detects overlapping CRM/CMS selections and e-commerce gateway tip', () => {
  const crmDup = getPricingAdvisories({
    projectType: 'pt-crm',
    selectedFeatureIds: ['crm-basic'],
  });
  assert.ok(crmDup.some((a) => a.id === 'dup-crm' && a.removeIds?.includes('crm-basic')));

  const cmsConflict = getPricingAdvisories({
    projectType: 'pt-cms',
    selectedFeatureIds: ['cms-none'],
  });
  assert.ok(cmsConflict.some((a) => a.id === 'conflict-cms' && a.addIds?.includes('cms-custom')));

  const ecTip = getPricingAdvisories({
    projectType: 'pt-ecommerce',
    selectedFeatureIds: [],
  });
  assert.ok(ecTip.some((a) => a.id === 'tip-ec-gateway'));
});

test('computes cost share segments and preserves historical foreign currency labels', () => {
  const result = calculateProjectEstimate(
    {
      projectType: 'pt-corporate',
      devMethod: 'dm-semi',
      designLevel: 'dl-pro',
      pageCount: 10,
      languagesCount: 2,
      selectedFeatureIds: ['seo-tech'],
      currency: 'TOMAN',
    },
    DEFAULT_PRICING_CONFIG
  );
  const shares = getCostShareBreakdown(result);
  assert.equal(shares.length, 4);
  assert.ok(shares.every((s) => s.percent >= 2));

  assert.equal(convertFromToman(10_000_000, 'USD', DEFAULT_PRICING_CONFIG.currencyRates), 120);
  assert.equal(convertFromToman(10_000_000, 'EUR', DEFAULT_PRICING_CONFIG.currencyRates), 110);

  assert.ok(formatToman(28_000_000).includes('تومان'));
  assert.ok(formatCurrency(1200, 'USD').includes('USD'));
  assert.ok(formatCurrency(900, 'EUR').includes('EUR'));
  assert.equal(formatCompactCurrency(1200, 'USD'), '$1,200 (USD)');
  assert.equal(formatCompactCurrency(900, 'EUR'), '€900 (EUR)');
});

test('supports all specialized service project types and tailored advisories', () => {
  const med = calculateProjectEstimate(
    {
      projectType: 'pt-medical',
      devMethod: 'dm-semi',
      designLevel: 'dl-pro',
      pageCount: 6,
      languagesCount: 1,
      selectedFeatureIds: ['fn-booking', 'seo-tech'],
      currency: 'TOMAN',
    },
    DEFAULT_PRICING_CONFIG
  );
  assert.ok(med.estimatedMin > 30_000_000);
  assert.ok(med.breakdown.some((b) => b.id === 'pt-medical'));

  const realestate = calculateProjectEstimate(
    {
      projectType: 'pt-realestate',
      devMethod: 'dm-customized',
      designLevel: 'dl-basic',
      pageCount: 5,
      languagesCount: 1,
      selectedFeatureIds: [],
      currency: 'TOMAN',
    },
    DEFAULT_PRICING_CONFIG
  );
  assert.equal(realestate.baseAmount, 34_000_000);

  const medAdvice = getPricingAdvisories({
    projectType: 'pt-medical',
    selectedFeatureIds: [],
  });
  assert.ok(medAdvice.some((a) => a.id === 'tip-medical-booking' && a.addIds?.includes('fn-booking')));
});
