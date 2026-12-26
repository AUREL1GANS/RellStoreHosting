import {
  ANNUAL_DISCOUNT_RATE,
  BillingCycle,
  ProductCategory,
  ProductItem,
} from '../data/catalog';

export interface PriceBreakdown {
  baseMonthly: number;
  effectiveMonthly: number;
  total: number;
  savings: number;
  months: number;
}

export function calculatePlanPrice(
  monthlyPrice: number,
  cycle: BillingCycle,
  discountRate: number = ANNUAL_DISCOUNT_RATE
): PriceBreakdown {
  const safePrice = Math.max(0, Math.round(monthlyPrice));
  if (cycle === 'annual') {
    const months = 12;
    const rawTotal = safePrice * months;
    const total = Math.round(rawTotal * (1 - discountRate));
    const savings = rawTotal - total;
    return {
      baseMonthly: safePrice,
      effectiveMonthly: Math.round(total / months),
      total,
      savings,
      months,
    };
  }
  return {
    baseMonthly: safePrice,
    effectiveMonthly: safePrice,
    total: safePrice,
    savings: 0,
    months: 1,
  };
}

export function formatRupiah(amount: number): string {
  const rounded = Math.round(Math.max(0, amount));
  return `Rp ${rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
}

export function filterProducts(
  products: ProductItem[],
  category: ProductCategory | 'all'
): ProductItem[] {
  if (category === 'all') {
    return products;
  }
  return products.filter((item) => item.id === category);
}

export function getNextIndex(current: number, length: number): number {
  if (length <= 0) return 0;
  return (current + 1) % length;
}

export function getPrevIndex(current: number, length: number): number {
  if (length <= 0) return 0;
  return (current - 1 + length) % length;
}

export function calculateScrollProgress(
  scrollY: number,
  docHeight: number,
  viewportHeight: number
): number {
  const maxScroll = Math.max(0, docHeight - viewportHeight);
  if (maxScroll === 0) return 0;
  const ratio = scrollY / maxScroll;
  return Math.min(1, Math.max(0, ratio));
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateOrderForm(input: {
  fullName: string;
  email: string;
  whatsapp: string;
  serverLabel: string;
}): ValidationResult {
  const errors: Record<string, string> = {};
  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Nama lengkap minimal 2 karakter.';
  }
  if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Masukkan alamat email yang valid.';
  }
  const digits = input.whatsapp.replace(/\D/g, '');
  if (digits.length < 9 || digits.length > 15) {
    errors.whatsapp = 'Nomor WhatsApp harus 9–15 digit.';
  }
  if (input.serverLabel.trim().length < 3) {
    errors.serverLabel = 'Label server minimal 3 karakter.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateContactForm(input: {
  name: string;
  email: string;
  message: string;
}): ValidationResult {
  const errors: Record<string, string> = {};
  if (input.name.trim().length < 2) {
    errors.name = 'Nama wajib diisi (min. 2 karakter).';
  }
  if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Format email tidak valid.';
  }
  if (input.message.trim().length < 10) {
    errors.message = 'Pesan minimal 10 karakter.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateAuthForm(
  mode: 'login' | 'register',
  input: {
    name?: string;
    email: string;
    password: string;
  }
): ValidationResult {
  const errors: Record<string, string> = {};
  if (mode === 'register' && (input.name?.trim().length ?? 0) < 2) {
    errors.name = 'Nama lengkap minimal 2 karakter.';
  }
  if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Masukkan email yang valid.';
  }
  if (input.password.length < 6) {
    errors.password = 'Kata sandi minimal 6 karakter.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}
