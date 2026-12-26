import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Database,
  Gamepad2,
  HelpCircle,
  Home,
  Layers,
  Mail,
  Menu,
  Monitor,
  Moon,
  Star,
  Sun,
  UserRound,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PRODUCTS, ProductCategory, ProductItem } from '../data/catalog';
import { formatRupiah } from '../utils/hosting';
import { RellLogo } from './RellLogo';

interface NavbarProps {
  activeSection: string;
  isScrolled: boolean;
  scrollProgress: number;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (sectionId: string) => void;
  onSelectProduct: (product: ProductItem) => void;
  onOpenAuth: () => void;
}

function ProductIcon({ id }: { id: ProductCategory }) {
  const cls = 'h-4 w-4 text-blue-500 dark:text-[#4EA0FF] shrink-0';
  switch (id) {
    case 'rdp':
      return <Monitor className={cls} />;
    case 'vps':
      return <Database className={cls} />;
    case 'game':
      return <Gamepad2 className={cls} />;
    case 'panel':
      return <Star className={cls} />;
  }
}

export function Navbar({
  activeSection,
  isScrolled,
  scrollProgress,
  isDark,
  onToggleTheme,
  onNavigate,
  onSelectProduct,
  onOpenAuth,
}: NavbarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const hoverOpenedAtRef = useRef<number>(0);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const navItems = [
    { id: 'beranda', label: 'Beranda', icon: Home },
    { id: 'tentang', label: 'Tentang Kami', icon: UserRound },
    { id: 'faq', label: 'FAQ', icon: HelpCircle },
    { id: 'kontak', label: 'Kontak', icon: Mail },
  ];

  const handleLinkClick = (sectionId: string) => {
    setDropdownOpen(false);
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-[background-color,border-color,padding,backdrop-filter] duration-200 ${
        isScrolled
          ? 'bg-white/88 dark:bg-[#040c21]/88 backdrop-blur-xl border-b border-slate-200/80 dark:border-blue-400/15 py-3 shadow-sm dark:shadow-[0_10px_30px_rgba(2,8,28,0.45)]'
          : 'bg-transparent border-b border-transparent py-4 md:py-5'
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 md:px-8">
        {/* Brand */}
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('beranda');
          }}
          className="focus-visible:outline-blue-500 rounded-lg"
          aria-label="Rell Store Beranda"
        >
          <RellLogo />
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-7">
          {/* Beranda */}
          <a
            href="#beranda"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('beranda');
            }}
            className={`group relative inline-flex items-center gap-2 py-1.5 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors ${
              activeSection === 'beranda'
                ? 'text-blue-600 dark:text-[#4EA0FF]'
                : 'text-slate-700 hover:text-blue-600 dark:text-slate-200 dark:hover:text-white'
            }`}
          >
            <Home className="h-4 w-4 shrink-0" />
            <span>Beranda</span>
            {activeSection === 'beranda' ? (
              <motion.span
                layoutId="navActiveUnderline"
                className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-blue-600 dark:bg-[#3A94FF]"
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              />
            ) : null}
          </a>

          {/* Produk Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => {
              if (!dropdownOpen) {
                hoverOpenedAtRef.current = Date.now();
                setDropdownOpen(true);
              }
            }}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              onClick={() => {
                if (dropdownOpen && Date.now() - hoverOpenedAtRef.current < 350) {
                  return;
                }
                setDropdownOpen((v) => !v);
              }}
              className={`group relative inline-flex items-center gap-2 py-1.5 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                activeSection === 'produk' || dropdownOpen
                  ? 'text-blue-600 dark:text-[#4EA0FF]'
                  : 'text-slate-700 hover:text-blue-600 dark:text-slate-200 dark:hover:text-white'
              }`}
            >
              <Layers className="h-4 w-4 shrink-0" />
              <span>Produk</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
              {activeSection === 'produk' ? (
                <motion.span
                  layoutId="navActiveUnderline"
                  className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-blue-600 dark:bg-[#3A94FF]"
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                />
              ) : null}
            </button>

            <AnimatePresence>
              {dropdownOpen ? (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: 10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-1/2 top-full z-50 w-[330px] -translate-x-1/2 pt-3"
                >
                  <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-2 shadow-xl shadow-slate-900/10 backdrop-blur-xl dark:border-blue-400/20 dark:bg-[#081430]/95 dark:shadow-[0_18px_50px_rgba(0,8,28,0.75)]">
                    <div className="px-3 py-2 text-[12px] font-medium text-slate-500 dark:text-slate-400">
                      Kategori Layanan Hosting
                    </div>
                    <div className="flex flex-col gap-1">
                      {PRODUCTS.map((product) => (
                        <button
                          key={product.id}
                          role="menuitem"
                          type="button"
                          onClick={() => {
                            setDropdownOpen(false);
                            onSelectProduct(product);
                          }}
                          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-blue-50 dark:hover:bg-blue-500/12"
                        >
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 dark:bg-[#102552] border border-blue-100 dark:border-blue-400/20 shrink-0">
                            <ProductIcon id={product.id} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[13.5px] font-semibold text-slate-900 dark:text-white truncate">
                                {product.name}
                              </span>
                              <span className="text-[11.5px] font-semibold text-blue-600 dark:text-[#60AEFF] tabular-nums shrink-0">
                                {formatRupiah(product.startingPrice)}
                              </span>
                            </div>
                            <p className="text-[12px] text-slate-500 dark:text-slate-400 truncate">
                              {product.shortDesc}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                    <div className="mt-1.5 border-t border-slate-100 dark:border-blue-400/10 pt-1.5">
                      <button
                        type="button"
                        onClick={() => handleLinkClick('produk')}
                        className="w-full rounded-xl px-3 py-2 text-center text-[12.5px] font-semibold text-blue-600 hover:bg-blue-50 dark:text-[#5DAEFF] dark:hover:bg-blue-500/12 transition-colors"
                      >
                        Lihat Semua Produk di Halaman
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          {navItems.slice(1).map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`group relative inline-flex items-center gap-2 py-1.5 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'text-blue-600 dark:text-[#4EA0FF]'
                    : 'text-slate-700 hover:text-blue-600 dark:text-slate-200 dark:hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
                {active ? (
                  <motion.span
                    layoutId="navActiveUnderline"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-blue-600 dark:bg-[#3A94FF]"
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Theme toggle matching screenshot sun/moon pill */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            title={isDark ? 'Mode Terang' : 'Mode Gelap'}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-200 bg-white/90 px-2.5 text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-600 dark:border-blue-400/20 dark:bg-[#0d1c3d]/90 dark:text-slate-300 dark:hover:border-blue-400/45 dark:hover:text-white shrink-0"
          >
            <Sun
              className={`h-3.5 w-3.5 transition-opacity ${
                isDark ? 'opacity-45' : 'text-amber-500 opacity-100'
              }`}
            />
            <Moon
              className={`h-3.5 w-3.5 transition-opacity ${
                isDark ? 'text-sky-300 opacity-100' : 'opacity-45'
              }`}
            />
          </button>

          {/* Login / Daftar CTA */}
          <motion.button
            type="button"
            onClick={onOpenAuth}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.16 }}
            className="hidden sm:inline-flex h-10 items-center gap-2 rounded-full bg-gradient-to-r from-[#247dff] to-[#1963ee] px-5 text-[13.5px] font-semibold text-white shadow-[0_6px_22px_rgba(32,118,255,0.38)] hover:from-[#3689ff] hover:to-[#206bf2] whitespace-nowrap shrink-0 transition-colors"
          >
            <UserRound className="h-4 w-4 shrink-0" />
            <span>Login / Daftar</span>
          </motion.button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-700 lg:hidden dark:border-blue-400/20 dark:bg-[#0d1c3d]/90 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Scroll progress indicator */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 left-0 h-[2px] w-full transition-opacity duration-200 ${
          isScrolled ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-blue-500 via-sky-400 to-blue-600 transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-b border-slate-200 bg-white/98 backdrop-blur-xl lg:hidden dark:border-blue-400/15 dark:bg-[#061028]/98"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {navItems.slice(0, 1).map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[15px] font-medium text-slate-800 hover:bg-blue-50 dark:text-slate-100 dark:hover:bg-blue-500/12"
                  >
                    <Icon className="h-4 w-4 text-blue-500 dark:text-[#4EA0FF]" />
                    <span>{item.label}</span>
                  </button>
                );
              })}

              <div className="my-1 rounded-xl border border-slate-200/80 bg-slate-50/80 p-2 dark:border-blue-400/15 dark:bg-[#0a1838]/80">
                <div className="px-2 pb-1.5 text-[12px] font-semibold text-slate-500 dark:text-slate-400">
                  Produk Hosting
                </div>
                <div className="grid grid-cols-1 gap-1">
                  {PRODUCTS.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        onSelectProduct(product);
                      }}
                      className="flex items-center justify-between rounded-lg px-2.5 py-2 text-left hover:bg-white dark:hover:bg-blue-500/12"
                    >
                      <span className="inline-flex items-center gap-2.5 text-[14px] font-medium text-slate-800 dark:text-slate-100">
                        <ProductIcon id={product.id} />
                        {product.name}
                      </span>
                      <span className="text-[12px] font-semibold text-blue-600 dark:text-[#5DAEFF] tabular-nums">
                        {formatRupiah(product.startingPrice)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {navItems.slice(1).map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[15px] font-medium text-slate-800 hover:bg-blue-50 dark:text-slate-100 dark:hover:bg-blue-500/12"
                  >
                    <Icon className="h-4 w-4 text-blue-500 dark:text-[#4EA0FF]" />
                    <span>{item.label}</span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth();
                }}
                className="mt-2 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#247dff] to-[#1963ee] px-5 text-[14px] font-semibold text-white"
              >
                <UserRound className="h-4 w-4" />
                <span>Login / Daftar</span>
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
