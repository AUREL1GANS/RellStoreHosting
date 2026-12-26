import { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { validateAuthForm } from '../utils/hosting';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
}

export function AuthModal({ open, onClose }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setErrors({});
      setSuccessMsg(null);
    }
  }, [open, mode]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateAuthForm(mode, { name, email, password });
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setSuccessMsg(
      mode === 'login'
        ? `Selamat datang kembali, ${email}.`
        : `Akun untuk ${name} berhasil dibuat. Silakan cek email verifikasi Anda.`
    );
  };

  return (
    <AnimatePresence>
      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-modal-title"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/72 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-blue-400/20 dark:bg-[#081533]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="auth-modal-title"
                  className="text-xl font-bold text-slate-900 dark:text-white"
                >
                  {mode === 'login' ? 'Masuk ke Rell Store' : 'Daftar Akun Baru'}
                </h2>
                <p className="mt-1 text-[13px] text-slate-600 dark:text-slate-300">
                  Kelola layanan RDP, VPS, dan Game Hosting Anda dalam satu panel.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup modal akun"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-blue-400/20 dark:text-slate-300 dark:hover:bg-blue-500/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 rounded-xl bg-slate-100 p-1 dark:bg-[#0d1f47]">
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`rounded-lg py-2 text-[13px] font-semibold transition-colors ${
                  mode === 'login'
                    ? 'bg-white text-blue-600 shadow-sm dark:bg-blue-600 dark:text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => setMode('register')}
                className={`rounded-lg py-2 text-[13px] font-semibold transition-colors ${
                  mode === 'register'
                    ? 'bg-white text-blue-600 shadow-sm dark:bg-blue-600 dark:text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Daftar
              </button>
            </div>

            {successMsg ? (
              <div className="py-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <Check className="h-6 w-6" strokeWidth={2.5} />
                </div>
                <p className="mt-3 text-[14px] font-medium text-slate-800 dark:text-slate-100">
                  {successMsg}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-5 inline-flex h-10 items-center justify-center rounded-xl bg-blue-600 px-6 text-[13.5px] font-semibold text-white hover:bg-blue-500"
                >
                  Tutup
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                {mode === 'register' ? (
                  <div>
                    <label
                      htmlFor="auth-name"
                      className="block text-[12.5px] font-medium text-slate-700 dark:text-slate-300"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="auth-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nama Anda"
                      className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-[13.5px] text-slate-900 dark:border-blue-400/20 dark:bg-[#0d1f47] dark:text-white"
                    />
                    {errors.name ? (
                      <p className="mt-1 text-[12px] text-rose-500">{errors.name}</p>
                    ) : null}
                  </div>
                ) : null}

                <div>
                  <label
                    htmlFor="auth-email"
                    className="block text-[12.5px] font-medium text-slate-700 dark:text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-[13.5px] text-slate-900 dark:border-blue-400/20 dark:bg-[#0d1f47] dark:text-white"
                  />
                  {errors.email ? (
                    <p className="mt-1 text-[12px] text-rose-500">{errors.email}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="auth-password"
                    className="block text-[12.5px] font-medium text-slate-700 dark:text-slate-300"
                  >
                    Kata Sandi
                  </label>
                  <input
                    id="auth-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimal 6 karakter"
                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-[13.5px] text-slate-900 dark:border-blue-400/20 dark:bg-[#0d1f47] dark:text-white"
                  />
                  {errors.password ? (
                    <p className="mt-1 text-[12px] text-rose-500">{errors.password}</p>
                  ) : null}
                </div>

                <button
                  type="submit"
                  className="mt-2 inline-flex h-11 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#247dff] to-[#1963ee] px-5 text-[14px] font-semibold text-white shadow-[0_8px_22px_rgba(32,118,255,0.34)] hover:from-[#3689ff] hover:to-[#206bf2]"
                >
                  {mode === 'login' ? 'Masuk Sekarang' : 'Buat Akun'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
