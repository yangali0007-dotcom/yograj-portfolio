import test from 'node:test';
import assert from 'node:assert/strict';
import { buildMailtoHref, validateContactForm } from './contactValidation';

test('validateContactForm rejects empty and invalid inputs', () => {
  const emptyResult = validateContactForm({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.subject);
  assert.ok(emptyResult.errors.message);

  const badEmailResult = validateContactForm({
    name: 'Aarav',
    email: 'invalid-email',
    subject: 'Hello',
    message: 'Checking out your portfolio website!',
  });
  assert.equal(badEmailResult.isValid, false);
  assert.ok(badEmailResult.errors.email);
  assert.equal(badEmailResult.errors.name, undefined);
});

test('validateContactForm accepts valid contact details', () => {
  const validResult = validateContactForm({
    name: 'Aarav Sharma',
    email: 'aarav@example.com',
    subject: 'Internship Inquiry',
    message: 'Hi Yograj, I enjoyed reviewing your projects and would love to connect.',
  });
  assert.equal(validResult.isValid, true);
  assert.deepEqual(validResult.errors, {});
});

test('buildMailtoHref builds properly encoded mailto URL', () => {
  const href = buildMailtoHref('yangali0007@gmail.com', {
    name: 'Aarav Sharma',
    email: 'aarav@example.com',
    subject: 'Internship Inquiry',
    message: 'Let us connect soon.',
  });
  assert.ok(href.startsWith('mailto:yangali0007@gmail.com?subject='));
  assert.ok(href.includes('Internship%20Inquiry'));
  assert.ok(href.includes('Aarav%20Sharma'));
});
