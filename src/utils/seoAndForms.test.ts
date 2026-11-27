import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildSeoMetadata,
  formatAnimatedStat,
  getAppStoreUrlForDevice,
  resolveRoute,
  validateCompanyEnquiry,
} from './seoAndForms';

test('resolveRoute maps teen and company paths accurately', () => {
  assert.equal(resolveRoute('/'), 'teen');
  assert.equal(resolveRoute('/teen'), 'teen');
  assert.equal(resolveRoute('/teen/'), 'teen');
  assert.equal(resolveRoute('/company'), 'company');
  assert.equal(resolveRoute('/company/'), 'company');
  assert.equal(resolveRoute('/for-brands'), 'company');
});

test('getAppStoreUrlForDevice selects App Store for Apple devices and Google Play otherwise', () => {
  assert.equal(
    getAppStoreUrlForDevice('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)'),
    'https://apps.apple.com/in/app/funngro/id1579361075',
  );
  assert.equal(
    getAppStoreUrlForDevice('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 5),
    'https://apps.apple.com/in/app/funngro/id1579361075',
  );
  assert.equal(
    getAppStoreUrlForDevice('Mozilla/5.0 (Linux; Android 14; Pixel 8)'),
    'https://play.google.com/store/apps/details?id=com.wishbanc.funngro',
  );
  assert.equal(
    getAppStoreUrlForDevice('Mozilla/5.0 (Windows NT 10.0; Win64; x64)'),
    'https://play.google.com/store/apps/details?id=com.wishbanc.funngro',
  );
});

test('formatAnimatedStat formats Indian locale numbers with suffixes', () => {
  assert.equal(formatAnimatedStat(5000, 1, '+'), '5,000+');
  assert.equal(formatAnimatedStat(70, 0.5, ' Lakh+'), '35 Lakh+');
  assert.equal(formatAnimatedStat(12, 1.5, '+'), '12+');
  assert.equal(formatAnimatedStat(1000, -0.2, '+'), '0+');
});

test('buildSeoMetadata returns distinct titles, descriptions, canonicals, and JSON-LD schemas', () => {
  const teenSeo = buildSeoMetadata('teen', 'https://www.funngro.com');
  const companySeo = buildSeoMetadata('company', 'https://www.funngro.com');

  assert.equal(teenSeo.title, 'Funngro for Teens | Earn Money Online & Build Skills in India');
  assert.equal(companySeo.title, 'Funngro for Companies | Hire Young Talent in India');
  assert.notEqual(teenSeo.description, companySeo.description);
  assert.equal(teenSeo.canonicalUrl, 'https://www.funngro.com/teen');
  assert.equal(companySeo.canonicalUrl, 'https://www.funngro.com/company');
  assert.equal(teenSeo.schemas.length, 4);
  assert.equal(companySeo.schemas.length, 4);
});

test('validateCompanyEnquiry catches invalid fields and passes valid briefs', () => {
  const invalid = validateCompanyEnquiry({
    companyName: '',
    contactName: 'A',
    workEmail: 'not-an-email',
    phone: '123',
    category: '',
    projectBrief: 'Too short',
  });

  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.companyName);
  assert.ok(invalid.errors.contactName);
  assert.ok(invalid.errors.workEmail);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.category);
  assert.ok(invalid.errors.projectBrief);

  const valid = validateCompanyEnquiry({
    companyName: 'FinStack India',
    contactName: 'Rohan Sharma',
    workEmail: 'rohan@finstack.in',
    phone: '+91 9876543210',
    category: 'Content Creation',
    projectBrief: 'Looking for 150 college creators to test our UPI savings tracker and create reels.',
  });

  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});
