import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/catalog';
import {
  calculatePlanPrice,
  calculateScrollProgress,
  filterProducts,
  formatRupiah,
  getNextIndex,
  getPrevIndex,
  validateAuthForm,
  validateContactForm,
  validateOrderForm,
} from './hosting';

test('calculatePlanPrice handles monthly and discounted annual billing', () => {
  const monthly = calculatePlanPrice(50000, 'monthly');
  assert.equal(monthly.total, 50000);
  assert.equal(monthly.savings, 0);
  assert.equal(monthly.months, 1);

  const annual = calculatePlanPrice(100000, 'annual', 0.15);
  assert.equal(annual.total, 1020000);
  assert.equal(annual.savings, 180000);
  assert.equal(annual.effectiveMonthly, 85000);
  assert.equal(annual.months, 12);
});

test('formatRupiah formats Indonesian currency cleanly', () => {
  assert.equal(formatRupiah(0), 'Rp 0');
  assert.equal(formatRupiah(50000), 'Rp 50.000');
  assert.equal(formatRupiah(1250000), 'Rp 1.250.000');
});

test('filterProducts filters by category or returns all', () => {
  assert.equal(filterProducts(PRODUCTS, 'all').length, PRODUCTS.length);
  const vpsOnly = filterProducts(PRODUCTS, 'vps');
  assert.equal(vpsOnly.length, 1);
  assert.equal(vpsOnly[0].id, 'vps');
});

test('carousel index helpers wrap cleanly in both directions', () => {
  assert.equal(getNextIndex(0, 3), 1);
  assert.equal(getNextIndex(2, 3), 0);
  assert.equal(getPrevIndex(0, 3), 2);
  assert.equal(getPrevIndex(1, 3), 0);
  assert.equal(getNextIndex(0, 0), 0);
});

test('calculateScrollProgress clamps between 0 and 1', () => {
  assert.equal(calculateScrollProgress(-10, 2000, 900), 0);
  assert.equal(calculateScrollProgress(550, 2000, 900), 0.5);
  assert.equal(calculateScrollProgress(2500, 2000, 900), 1);
  assert.equal(calculateScrollProgress(0, 800, 900), 0);
});

test('validateOrderForm validates fields properly', () => {
  const invalid = validateOrderForm({
    fullName: 'A',
    email: 'bademail',
    whatsapp: '123',
    serverLabel: 'hi',
  });
  assert.equal(invalid.valid, false);
  assert.equal(Object.keys(invalid.errors).length, 4);

  const valid = validateOrderForm({
    fullName: 'Andi Pratama',
    email: 'andi@example.com',
    whatsapp: '081234567890',
    serverLabel: 'srv-sg-01',
  });
  assert.equal(valid.valid, true);
});

test('validateContactForm and validateAuthForm catch invalid inputs', () => {
  assert.equal(
    validateContactForm({ name: 'Budi', email: 'budi@mail.id', message: 'Halo, saya mau tanya paket VPS.' }).valid,
    true
  );
  assert.equal(
    validateContactForm({ name: 'B', email: 'x', message: 'pendek' }).valid,
    false
  );
  assert.equal(
    validateAuthForm('login', { email: 'user@rell.id', password: 'secret' }).valid,
    true
  );
  assert.equal(
    validateAuthForm('register', { name: '', email: 'user@rell.id', password: '123' }).valid,
    false
  );
});
