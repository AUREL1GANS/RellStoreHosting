import { useEffect, useState } from 'react';
import { Check, Cpu, HardDrive, Network, Server, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BillingCycle, ProductItem } from '../data/catalog';
import {
  calculatePlanPrice,
  formatRupiah,
  validateOrderForm,
} from '../utils/hosting';

interface OrderModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

export function OrderModal({ product, onClose }: OrderModalProps) {
  const [selectedPlanId, setSelectedPlanId] = useState<string>('');
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const [region, setRegion] = useState<string>('');
  const [environment, setEnvironment] = useState<string>('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [serverLabel, setServerLabel] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [orderRef, setOrderRef] = useState<string | null>(null);

  useEffect(() => {
    if (product) {
      const defaultPlan = product.plans.find((p) => p.popular) ?? product.plans[0];
      setSelectedPlanId(defaultPlan.id);
      setBillingCycle('monthly');
      setRegion(product.regionOptions[0] ?? '');
      setEnvironment(product.environmentOptions[0] ?? '');
      setErrors({});
      setOrderRef(null);
      setServerLabel(`${product.id}-rell-01`);
    }
  }, [product]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && product) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  const activePlan =
    product?.plans.find((p) => p.id === selectedPlanId) ?? product?.plans[0] ?? null;

  const breakdown = activePlan
    ? calculatePlanPrice(activePlan.monthlyPrice, billingCycle)
    : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateOrderForm({ fullName, email, whatsapp, serverLabel });
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    const suffix = Math.floor(100000 + Math.random() * 899999);
    setOrderRef(`RL-${suffix}`);
  };

  return (
    <AnimatePresence>
      {product && activePlan && breakdown ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-modal-title"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/72 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-blue-400/20 dark:bg-[#081533] md:p-7"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-blue-400/15">
              <div>
                <p className="text-[12.5px] font-semibold text-blue-600 dark:text-[#5DAEFF]">
                  Konfigurasi Layanan
                </p>
                <h2
                  id="order-modal-title"
                  className="mt-0.5 text-xl font-bold text-slate-900 dark:text-white md:text-2xl"
                >
                  Pesan {product.name}
                </h2>
                <p className="mt-1 text-[13.5px] text-slate-600 dark:text-slate-300">
                  {product.fullDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup modal pemesanan"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-blue-400/20 dark:text-slate-300 dark:hover:bg-blue-500/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {orderRef ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <Check className="h-7 w-7" strokeWidth={2.5} />
                </div>
                <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
                  Pesanan Berhasil Dibuat
                </h3>
                <p className="mt-2 text-[14px] text-slate-600 dark:text-slate-300">
                  Ringkasan pesanan Anda telah tercatat dengan kode referensi{' '}
                  <span className="font-mono font-semibold text-blue-600 dark:text-sky-400">
                    {orderRef}
                  </span>
                  . Tim kami segera mengirimkan instruksi pembayaran ke{' '}
                  <span className="font-medium text-slate-900 dark:text-white">{email}</span>.
                </p>
                <div className="mx-auto mt-5 max-w-md rounded-xl border border-slate-200 bg-slate-50 p-4 text-left text-[13.5px] dark:border-blue-400/15 dark:bg-[#0d1f47]">
                  <div className="flex justify-between py-1">
                    <span className="text-slate-500 dark:text-slate-400">Paket</span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {activePlan.name} ({billingCycle === 'annual' ? '12 Bulan' : '1 Bulan'})
                    </span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-500 dark:text-slate-400">Lokasi / OS</span>
                    <span className="font-medium text-slate-900 dark:text-white">
                      {region} · {environment}
                    </span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-500 dark:text-slate-400">Label Server</span>
                    <span className="font-mono text-slate-900 dark:text-white">{serverLabel}</span>
                  </div>
                  <div className="mt-2 flex justify-between border-t border-slate-200 pt-2 dark:border-blue-400/15">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Total</span>
                    <span className="font-bold text-blue-600 dark:text-[#5DAEFF] tabular-nums">
                      {formatRupiah(breakdown.total)}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-gradient-to-r from-[#247dff] to-[#1963ee] px-7 text-[14px] font-semibold text-white hover:from-[#3689ff] hover:to-[#206bf2]"
                >
                  Selesai
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-5" noValidate>
                {/* Billing cycle toggle */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[13.5px] font-semibold text-slate-800 dark:text-slate-100">
                    Pilih Paket &amp; Siklus Tagihan
                  </span>
                  <div className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-[#0d1f47]">
                    <button
                      type="button"
                      onClick={() => setBillingCycle('monthly')}
                      className={`rounded-lg px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors whitespace-nowrap ${
                        billingCycle === 'monthly'
                          ? 'bg-white text-blue-600 shadow-sm dark:bg-blue-600 dark:text-white'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                      }`}
                    >
                      Bulanan
                    </button>
                    <button
                      type="button"
                      onClick={() => setBillingCycle('annual')}
                      className={`rounded-lg px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors whitespace-nowrap ${
                        billingCycle === 'annual'
                          ? 'bg-white text-blue-600 shadow-sm dark:bg-blue-600 dark:text-white'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                      }`}
                    >
                      Tahunan (-15%)
                    </button>
                  </div>
                </div>

                {/* Plans Grid */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {product.plans.map((plan) => {
                    const selected = plan.id === activePlan.id;
                    const price = calculatePlanPrice(plan.monthlyPrice, billingCycle);
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => setSelectedPlanId(plan.id)}
                        className={`rounded-xl border p-3.5 text-left transition-all ${
                          selected
                            ? 'border-blue-500 bg-blue-50/70 ring-1 ring-blue-500/40 dark:border-[#4199ff] dark:bg-blue-500/15'
                            : 'border-slate-200 bg-white hover:border-blue-300 dark:border-blue-400/15 dark:bg-[#0c1c40]/70 dark:hover:border-blue-400/35'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[14px] font-bold text-slate-900 dark:text-white">
                            {plan.name}
                          </span>
                          {plan.popular ? (
                            <span className="text-[11px] font-semibold text-blue-600 dark:text-[#66B4FF]">
                              Favorit
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-1.5 text-[15px] font-bold text-blue-600 dark:text-[#5DAEFF] tabular-nums">
                          {formatRupiah(price.effectiveMonthly)}
                          <span className="text-[11.5px] font-normal text-slate-500 dark:text-slate-400">
                            {' '}
                            / bln
                          </span>
                        </p>
                        <div className="mt-2.5 space-y-1 text-[11.5px] text-slate-600 dark:text-slate-300">
                          <div className="flex items-center gap-1.5">
                            <Cpu className="h-3.5 w-3.5 text-blue-500/80" />
                            <span>{plan.cpu}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Server className="h-3.5 w-3.5 text-blue-500/80" />
                            <span>{plan.ram}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <HardDrive className="h-3.5 w-3.5 text-blue-500/80" />
                            <span>{plan.storage}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Network className="h-3.5 w-3.5 text-blue-500/80" />
                            <span>{plan.bandwidth}</span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Config selects */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="order-region"
                      className="block text-[12.5px] font-medium text-slate-700 dark:text-slate-300"
                    >
                      Lokasi Data Center
                    </label>
                    <select
                      id="order-region"
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                      className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-[13.5px] text-slate-900 dark:border-blue-400/20 dark:bg-[#0d1f47] dark:text-white"
                    >
                      {product.regionOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="order-env"
                      className="block text-[12.5px] font-medium text-slate-700 dark:text-slate-300"
                    >
                      {product.environmentLabel}
                    </label>
                    <select
                      id="order-env"
                      value={environment}
                      onChange={(e) => setEnvironment(e.target.value)}
                      className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-[13.5px] text-slate-900 dark:border-blue-400/20 dark:bg-[#0d1f47] dark:text-white"
                    >
                      {product.environmentOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Contact fields */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="order-fullname"
                      className="block text-[12.5px] font-medium text-slate-700 dark:text-slate-300"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="order-fullname"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Contoh: Andi Pratama"
                      className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-[13.5px] text-slate-900 placeholder:text-slate-400 dark:border-blue-400/20 dark:bg-[#0d1f47] dark:text-white dark:placeholder:text-slate-500"
                    />
                    {errors.fullName ? (
                      <p className="mt-1 text-[12px] text-rose-500">{errors.fullName}</p>
                    ) : null}
                  </div>
                  <div>
                    <label
                      htmlFor="order-email"
                      className="block text-[12.5px] font-medium text-slate-700 dark:text-slate-300"
                    >
                      Alamat Email
                    </label>
                    <input
                      id="order-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@email.com"
                      className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-[13.5px] text-slate-900 placeholder:text-slate-400 dark:border-blue-400/20 dark:bg-[#0d1f47] dark:text-white dark:placeholder:text-slate-500"
                    />
                    {errors.email ? (
                      <p className="mt-1 text-[12px] text-rose-500">{errors.email}</p>
                    ) : null}
                  </div>
                  <div>
                    <label
                      htmlFor="order-whatsapp"
                      className="block text-[12.5px] font-medium text-slate-700 dark:text-slate-300"
                    >
                      Nomor WhatsApp
                    </label>
                    <input
                      id="order-whatsapp"
                      type="tel"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="081234567890"
                      className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-[13.5px] text-slate-900 placeholder:text-slate-400 dark:border-blue-400/20 dark:bg-[#0d1f47] dark:text-white dark:placeholder:text-slate-500"
                    />
                    {errors.whatsapp ? (
                      <p className="mt-1 text-[12px] text-rose-500">{errors.whatsapp}</p>
                    ) : null}
                  </div>
                  <div>
                    <label
                      htmlFor="order-label"
                      className="block text-[12.5px] font-medium text-slate-700 dark:text-slate-300"
                    >
                      Nama / Label Server
                    </label>
                    <input
                      id="order-label"
                      type="text"
                      value={serverLabel}
                      onChange={(e) => setServerLabel(e.target.value)}
                      placeholder="srv-jakarta-01"
                      className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 bg-white px-3 font-mono text-[13px] text-slate-900 placeholder:text-slate-400 dark:border-blue-400/20 dark:bg-[#0d1f47] dark:text-white dark:placeholder:text-slate-500"
                    />
                    {errors.serverLabel ? (
                      <p className="mt-1 text-[12px] text-rose-500">{errors.serverLabel}</p>
                    ) : null}
                  </div>
                </div>

                {/* Price summary */}
                <div className="flex flex-col justify-between gap-4 rounded-xl border border-blue-200 bg-blue-50/60 p-4 sm:flex-row sm:items-center dark:border-blue-400/20 dark:bg-[#0d1f47]/85">
                  <div>
                    <div className="text-[12.5px] text-slate-600 dark:text-slate-300">
                      Total Pembayaran ({breakdown.months} bulan)
                      {breakdown.savings > 0 ? (
                        <span className="ml-2 font-semibold text-emerald-600 dark:text-emerald-400">
                          Hemat {formatRupiah(breakdown.savings)}
                        </span>
                      ) : null}
                    </div>
                    <div className="text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums">
                      {formatRupiah(breakdown.total)}
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex h-11 items-center justify-center rounded-xl bg-gradient-to-r from-[#247dff] to-[#1963ee] px-6 text-[14px] font-semibold text-white shadow-[0_8px_24px_rgba(32,118,255,0.35)] hover:from-[#3689ff] hover:to-[#206bf2] whitespace-nowrap shrink-0 transition-transform active:scale-[0.98]"
                  >
                    Konfirmasi Pesanan
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
