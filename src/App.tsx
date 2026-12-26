import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Database,
  Gamepad2,
  Headphones,
  Mail,
  MessageCircle,
  Monitor,
  Rocket,
  Send,
  ShieldCheck,
  ShoppingCart,
  Star,
  Tag,
  UserRound,
  Youtube,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AuthModal } from './components/AuthModal';
import { BackToTop } from './components/BackToTop';
import { CustomCursor } from './components/CustomCursor';
import { HeroServerVisual } from './components/HeroServerVisual';
import { Navbar } from './components/Navbar';
import { OrderModal } from './components/OrderModal';
import { RellLogo } from './components/RellLogo';
import { SpotlightTiltCard } from './components/SpotlightTiltCard';
import {
  FAQ_ITEMS,
  HERO_CHECKLIST,
  PRODUCTS,
  ProductCategory,
  ProductItem,
  TESTIMONIALS,
} from './data/catalog';
import {
  calculateScrollProgress,
  formatRupiah,
  getNextIndex,
  getPrevIndex,
  validateContactForm,
} from './utils/hosting';

gsap.registerPlugin(ScrollTrigger);

function ProductCardIcon({ id }: { id: ProductCategory }) {
  const cls =
    'h-10 w-10 text-blue-600 dark:text-[#2f8fff] transition-transform duration-200 group-hover:scale-110 group-hover:-translate-y-0.5';
  switch (id) {
    case 'rdp':
      return <Monitor className={cls} strokeWidth={2} />;
    case 'vps':
      return <Database className={cls} strokeWidth={2} />;
    case 'game':
      return <Gamepad2 className={cls} strokeWidth={2} />;
    case 'panel':
      return <Star className={cls} strokeWidth={2} fill="currentColor" />;
  }
}

function DiscordGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.317 4.369a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.211.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037 19.736 19.736 0 0 0-4.885 1.515.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

export default function App() {
  const pageRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const [isDark, setIsDark] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('beranda');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [showAllSpecs, setShowAllSpecs] = useState(false);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactErrors, setContactErrors] = useState<Record<string, string>>({});
  const [contactSent, setContactSent] = useState(false);

  // Sync theme with <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  // Initialize Lenis smooth scroll + GSAP ScrollTrigger sync
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lenis = new Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !reducedMotion,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    const updateScrollState = (y: number) => {
      setIsScrolled(y > 28);
      const progress = calculateScrollProgress(
        y,
        document.documentElement.scrollHeight,
        window.innerHeight
      );
      setScrollProgress(progress);

      const sectionIds = ['beranda', 'produk', 'tentang', 'faq', 'kontak'];
      let current = 'beranda';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    lenis.on('scroll', (e: { scroll: number }) => {
      ScrollTrigger.update();
      updateScrollState(e.scroll);
    });

    const handleNativeScroll = () => {
      updateScrollState(window.scrollY);
    };
    window.addEventListener('scroll', handleNativeScroll, { passive: true });
    updateScrollState(window.scrollY);

    const rafCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.removeEventListener('scroll', handleNativeScroll);
      gsap.ticker.remove(rafCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // GSAP entrance + ScrollTrigger reveals & hero parallax
  useEffect(() => {
    const ctx = gsap.context(() => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) return;

      // Hero crisp entrance
      gsap.fromTo(
        '.hero-stagger',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      // Subtle continuous scroll parallax on server visual
      gsap.to('.hero-parallax-cloud', {
        y: -26,
        ease: 'none',
        scrollTrigger: {
          trigger: '#beranda',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero-parallax-servers', {
        y: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: '#beranda',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Scroll-triggered reveals
      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      // Staggered reveal for product cards
      gsap.fromTo(
        '.product-card-reveal',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.09,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '#produk-grid',
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleNavigate = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -74, duration: 1.05 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleScrollTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.0 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateContactForm({
      name: contactName,
      email: contactEmail,
      message: contactMessage,
    });
    if (!res.valid) {
      setContactErrors(res.errors);
      return;
    }
    setContactErrors({});
    setContactSent(true);
    setContactName('');
    setContactEmail('');
    setContactMessage('');
  };

  const activeTestimonial = TESTIMONIALS[testimonialIdx];

  const trustFeatures = [
    {
      icon: Zap,
      title: 'Instant Activation',
      subtitle: 'Layanan langsung aktif',
    },
    {
      icon: ShieldCheck,
      title: 'Keamanan Terjamin',
      subtitle: 'Data Anda aman',
    },
    {
      icon: Headphones,
      title: 'Support 24/7',
      subtitle: 'Bantuan kapan saja',
    },
    {
      icon: Tag,
      title: 'Harga Bersaing',
      subtitle: 'Kualitas terbaik',
    },
  ];

  const whyItems = [
    {
      icon: Rocket,
      title: 'Aktivasi Super Cepat',
      subtitle: 'Dalam hitungan menit',
    },
    {
      icon: Headphones,
      title: 'Support Profesional',
      subtitle: 'Siap membantu 24/7',
    },
    {
      icon: Tag,
      title: 'Harga Bersahabat',
      subtitle: 'Kualitas premium',
    },
  ];

  return (
    <div
      ref={pageRef}
      className="relative min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#030918] dark:text-slate-50"
    >
      {/* Desktop Custom Cursor */}
      <CustomCursor />

      {/* Background ambient geometric accents matching screenshot (fast radial gradients) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div
          className="hidden dark:block absolute inset-0"
          style={{
            background:
              'radial-gradient(640px 520px at 8% 12%, rgba(16, 68, 184, 0.34), transparent 72%), radial-gradient(760px 560px at 78% 22%, rgba(22, 92, 240, 0.28), transparent 70%), radial-gradient(680px 460px at 50% 68%, rgba(14, 57, 152, 0.16), transparent 72%)',
          }}
        />
        <div
          className="dark:hidden absolute inset-0"
          style={{
            background:
              'radial-gradient(600px 480px at 6% 10%, rgba(147, 197, 253, 0.32), transparent 72%), radial-gradient(720px 520px at 84% 18%, rgba(186, 230, 253, 0.42), transparent 70%)',
          }}
        />
      </div>

      {/* Sticky Navigation Header */}
      <Navbar
        activeSection={activeSection}
        isScrolled={isScrolled}
        scrollProgress={scrollProgress}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onNavigate={handleNavigate}
        onSelectProduct={(product) => setSelectedProduct(product)}
        onOpenAuth={() => setAuthOpen(true)}
      />

      <main className="relative z-10">
        {/* HERO SECTION */}
        <section
          id="beranda"
          className="relative mx-auto max-w-[1280px] px-5 pt-4 pb-8 md:px-8 md:pt-7 lg:pt-8"
        >
          {/* Side angled accent shapes in dark mode like screenshot */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden xl:block absolute -left-12 top-4 h-72 w-28 opacity-45 dark:opacity-100"
          >
            <div className="h-32 w-20 -skew-x-[24deg] rounded-xl bg-gradient-to-br from-blue-600/28 to-transparent border-r border-blue-400/25" />
            <div className="mt-10 ml-3 h-28 w-16 -skew-x-[24deg] rounded-xl bg-gradient-to-tr from-blue-700/20 to-transparent" />
          </div>

          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-4 min-h-[430px] lg:min-h-[465px]">
            {/* Left Copy Column */}
            <div className="relative z-20 lg:col-span-6 xl:col-span-5">
              <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3.5 py-1.5 text-[12.5px] font-medium text-slate-700 shadow-sm backdrop-blur-md dark:border-blue-400/25 dark:bg-[#0b1b3e]/75 dark:text-slate-200">
                <Monitor className="h-3.5 w-3.5 text-blue-600 dark:text-[#5DAEFF]" />
                <span>
                  <strong className="font-semibold text-slate-900 dark:text-white">
                    Rell Store
                  </strong>
                  <span className="mx-1.5 opacity-50">•</span>
                  <span>Your Hosting </span>
                  <span className="text-blue-600 dark:text-[#68b3ff]">Partner</span>
                </span>
              </div>

              <h1 className="hero-stagger mt-5 text-[clamp(2.45rem,5vw,3.95rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-slate-900 dark:text-white [text-wrap:balance]">
                RDP, VPS &amp;
                <span className="block bg-gradient-to-r from-[#2178ff] via-[#3ea0ff] to-[#68c2ff] bg-clip-text text-transparent">
                  Game Hosting
                </span>
              </h1>

              <p className="hero-stagger mt-4 text-[18px] font-bold tracking-[-0.01em] text-slate-800 dark:text-white md:text-[19px]">
                Performa Maksimal, Harga Terbaik!
              </p>

              <p className="hero-stagger mt-3 max-w-[460px] text-[15px] leading-[1.6] text-slate-600 dark:text-[#b4c6e7]">
                Solusi hosting terbaik untuk kebutuhan Anda, mulai dari RDP, VPS hingga Game
                Hosting dengan kualitas server premium.
              </p>

              <div className="hero-stagger mt-7 flex flex-wrap items-center gap-3.5">
                <motion.button
                  type="button"
                  onClick={() => handleNavigate('produk')}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.16 }}
                  className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-gradient-to-r from-[#267eff] to-[#1a64ef] px-7 text-[14.5px] font-semibold text-white shadow-[0_10px_28px_rgba(32,118,255,0.42)] hover:from-[#388aff] hover:to-[#226df5] whitespace-nowrap shrink-0"
                >
                  <ShoppingCart className="h-4 w-4 shrink-0" />
                  <span>Lihat Produk</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </motion.button>

                <motion.button
                  type="button"
                  onClick={() => handleNavigate('kontak')}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex h-12 items-center gap-2.5 rounded-full border border-slate-300 bg-white/85 px-6 text-[14.5px] font-semibold text-slate-800 backdrop-blur-md transition-colors hover:border-blue-400 hover:text-blue-600 dark:border-blue-400/35 dark:bg-[#081635]/65 dark:text-white dark:hover:border-blue-300/70 dark:hover:bg-blue-500/15 whitespace-nowrap shrink-0"
                >
                  <Headphones className="h-4 w-4 shrink-0" />
                  <span>Hubungi Kami</span>
                </motion.button>
              </div>
            </div>

            {/* Right Server Visual + Floating Checklist Card */}
            <div className="relative lg:col-span-6 xl:col-span-7 flex items-end justify-start min-h-[290px] sm:min-h-[360px] lg:min-h-[445px]">
              <div className="relative w-full h-full lg:w-[104%] lg:-ml-8">
                <HeroServerVisual />
              </div>

              {/* Floating Checklist Card matching screenshot right side */}
              <div className="hero-stagger animate-float-slow hidden sm:block sm:absolute sm:right-0 sm:bottom-8 z-30 w-[206px] rounded-2xl border border-slate-200/85 bg-white/92 p-4 shadow-xl shadow-slate-900/8 backdrop-blur-md dark:border-blue-400/24 dark:bg-[#0a1836]/84 dark:shadow-[0_18px_40px_rgba(0,10,36,0.55)]">
                <ul className="space-y-3">
                  {HERO_CHECKLIST.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-[13px] font-medium text-slate-800 dark:text-slate-100"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-400/20 text-teal-600 dark:bg-[#2cd4b8] dark:text-[#04211f]">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span className="whitespace-nowrap">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Mobile checklist strip */}
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:hidden">
            {HERO_CHECKLIST.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white/85 px-3 py-2 text-[12.5px] font-medium text-slate-800 dark:border-blue-400/20 dark:bg-[#0a1836]/80 dark:text-slate-100"
              >
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-teal-400/20 text-teal-600 dark:bg-[#2cd4b8] dark:text-[#04211f]">
                  <Check className="h-2.5 w-2.5" strokeWidth={3} />
                </span>
                <span className="truncate">{item}</span>
              </div>
            ))}
          </div>

          {/* 4-COLUMN TRUST STRIP (matching screenshot) */}
          <div className="gsap-reveal mt-4 lg:mt-1 rounded-2xl border border-slate-200/90 bg-white/85 shadow-sm backdrop-blur-xl dark:border-blue-400/18 dark:bg-[#07122a]/85 dark:shadow-[0_14px_40px_rgba(0,8,28,0.45)]">
            <div className="grid grid-cols-1 divide-y divide-slate-200/80 sm:grid-cols-2 lg:grid-cols-4 sm:divide-y-0 lg:divide-x dark:divide-blue-400/12">
              {trustFeatures.map((feat) => {
                const Icon = feat.icon;
                return (
                  <SpotlightTiltCard
                    key={feat.title}
                    className="rounded-2xl sm:rounded-none first:lg:rounded-l-2xl last:lg:rounded-r-2xl"
                  >
                    <div className="flex items-center justify-start lg:justify-center gap-4 px-6 py-5 transition-colors">
                      <Icon
                        className="h-9 w-9 shrink-0 text-blue-600 dark:text-[#3393ff] transition-transform duration-200 group-hover:scale-110"
                        strokeWidth={2}
                      />
                      <div className="min-w-0">
                        <h2 className="text-[14.5px] font-bold text-slate-900 dark:text-white leading-tight">
                          {feat.title}
                        </h2>
                        <p className="mt-0.5 text-[12.5px] text-slate-500 dark:text-[#98afd4]">
                          {feat.subtitle}
                        </p>
                      </div>
                    </div>
                  </SpotlightTiltCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* PRODUK KAMI SECTION */}
        <section
          id="produk"
          className="relative mx-auto max-w-[1280px] px-5 py-10 md:px-8 md:py-12"
        >
          <div className="gsap-reveal flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-blue-600 dark:text-[#4EA0FF]">
                <span className="h-[2.5px] w-4 rounded-full bg-blue-600 dark:bg-[#3B97FF]" />
                <span>Produk Kami</span>
              </div>
              <h2 className="mt-1.5 text-[clamp(1.75rem,3vw,2.3rem)] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white leading-tight">
                Pilihan Layanan Terbaik
              </h2>
              <p className="mt-1 text-[15px] text-slate-600 dark:text-[#a8bce0]">
                Untuk kebutuhan hosting Anda
              </p>
            </div>

            <motion.button
              type="button"
              onClick={() => setShowAllSpecs((v) => !v)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className="group inline-flex h-11 items-center gap-2 rounded-full border border-slate-300 bg-white/90 px-5 text-[13.5px] font-semibold text-slate-800 transition-colors hover:border-blue-400 hover:text-blue-600 dark:border-blue-400/35 dark:bg-[#081532]/70 dark:text-white dark:hover:border-blue-300/70 dark:hover:bg-blue-500/12 whitespace-nowrap shrink-0"
            >
              <span>{showAllSpecs ? 'Tutup Perbandingan' : 'Lihat Semua Produk'}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.button>
          </div>

          {/* 4 Spotlight + 3D Tilt Product Cards */}
          <div
            id="produk-grid"
            className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {PRODUCTS.map((product) => (
              <div key={product.id} className="product-card-reveal h-full">
                <SpotlightTiltCard
                  enableTilt
                  maxTilt={6}
                  cursorLabel="Pilih"
                  className="h-full rounded-2xl border border-slate-200/90 bg-white/92 shadow-sm dark:border-blue-400/16 dark:bg-[#09152f]/90 dark:shadow-[0_14px_36px_rgba(0,8,28,0.42)]"
                >
                  <div className="flex h-full flex-col p-6">
                    <div className="flex items-start gap-4">
                      <div className="pt-0.5 shrink-0">
                        <ProductCardIcon id={product.id} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-[17px] font-bold text-slate-900 dark:text-white leading-snug">
                          {product.name}
                        </h3>
                        <p className="mt-1.5 text-[13px] leading-[1.52] text-slate-600 dark:text-[#a2b6d8]">
                          {product.shortDesc}
                        </p>
                      </div>
                    </div>

                    <div className="mt-auto pt-6">
                      <div className="text-[12px] font-medium text-slate-500 dark:text-[#98afd4]">
                        Mulai dari
                      </div>
                      <div className="mt-0.5 flex items-baseline gap-1.5">
                        <span className="text-[19px] font-extrabold text-slate-900 dark:text-white tabular-nums">
                          {formatRupiah(product.startingPrice)}
                        </span>
                        <span className="text-[12.5px] text-slate-500 dark:text-[#98afd4]">
                          {product.periodLabel}
                        </span>
                      </div>

                      <motion.button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ duration: 0.14 }}
                        className="group/btn mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#247dff] to-[#1762eb] px-4 text-[13px] font-semibold text-white shadow-[0_6px_18px_rgba(29,110,255,0.34)] hover:from-[#388aff] hover:to-[#226df5] whitespace-nowrap"
                      >
                        <span>Pesan Sekarang</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
                      </motion.button>
                    </div>
                  </div>
                </SpotlightTiltCard>
              </div>
            ))}
          </div>

          {/* Expandable Full Package Comparison Table when clicking "Lihat Semua Produk" */}
          <AnimatePresence>
            {showAllSpecs ? (
              <motion.div
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: 28 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-sm dark:border-blue-400/18 dark:bg-[#081532]/92 md:p-6">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Ringkasan Seluruh Paket Hosting
                  </h3>
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[680px] text-left text-[13.5px]">
                      <thead>
                        <tr className="border-b border-slate-200 text-[12px] font-semibold text-slate-500 dark:border-blue-400/15 dark:text-[#8ea5cc]">
                          <th className="py-3 pr-4">Kategori</th>
                          <th className="py-3 pr-4">Paket</th>
                          <th className="py-3 pr-4">CPU</th>
                          <th className="py-3 pr-4">RAM</th>
                          <th className="py-3 pr-4">Storage</th>
                          <th className="py-3 pr-4">Harga / Bulan</th>
                          <th className="py-3 text-right">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-blue-400/10">
                        {PRODUCTS.flatMap((prod) =>
                          prod.plans.map((plan) => (
                            <tr
                              key={plan.id}
                              className="transition-colors hover:bg-blue-50/50 dark:hover:bg-blue-500/8"
                            >
                              <td className="py-3 pr-4 font-medium text-slate-600 dark:text-slate-300">
                                {prod.name}
                              </td>
                              <td className="py-3 pr-4 font-semibold text-slate-900 dark:text-white">
                                {plan.name}
                              </td>
                              <td className="py-3 pr-4 text-slate-600 dark:text-slate-300 tabular-nums">
                                {plan.cpu}
                              </td>
                              <td className="py-3 pr-4 text-slate-600 dark:text-slate-300 tabular-nums">
                                {plan.ram}
                              </td>
                              <td className="py-3 pr-4 text-slate-600 dark:text-slate-300 tabular-nums">
                                {plan.storage}
                              </td>
                              <td className="py-3 pr-4 font-bold text-blue-600 dark:text-[#5DAEFF] tabular-nums">
                                {formatRupiah(plan.monthlyPrice)}
                              </td>
                              <td className="py-3 text-right">
                                <button
                                  type="button"
                                  onClick={() => setSelectedProduct(prod)}
                                  className="inline-flex h-8 items-center rounded-full bg-blue-600 px-3.5 text-[12px] font-semibold text-white hover:bg-blue-500 whitespace-nowrap"
                                >
                                  Pilih
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </section>

        {/* WHY CHOOSE US + TESTIMONIAL SPLIT SECTION (matching screenshot) */}
        <section
          id="tentang"
          className="relative mx-auto max-w-[1280px] px-5 py-10 md:px-8 md:py-14"
        >
          <div className="gsap-reveal grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0 lg:items-center">
            {/* Left: Mengapa Memilih Rell Store? */}
            <div className="lg:col-span-6 lg:pr-8 lg:border-r lg:border-slate-200 dark:lg:border-blue-400/14">
              <p className="text-[13.5px] font-semibold text-blue-600 dark:text-[#4EA0FF]">
                Mengapa Memilih Rell Store?
              </p>
              <h2 className="mt-1.5 max-w-md text-[clamp(1.5rem,2.4vw,1.95rem)] font-extrabold leading-[1.2] tracking-[-0.02em] text-slate-900 dark:text-white [text-wrap:balance]">
                Karena Kami Selalu Memberikan Yang Terbaik
              </h2>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {whyItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="group flex flex-col items-start gap-2.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-blue-200 bg-blue-50 text-blue-600 transition-transform duration-200 group-hover:scale-110 dark:border-blue-400/22 dark:bg-[#0e204b] dark:text-[#4DA3FF]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-[13.5px] font-bold text-slate-900 dark:text-white leading-snug">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-[12px] text-slate-500 dark:text-[#98afd4] leading-snug">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Apa Kata Pelanggan Kami? + Testimonial Carousel */}
            <div className="lg:col-span-6 lg:pl-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="sm:max-w-[195px] shrink-0">
                  <p className="text-[13.5px] font-semibold text-blue-600 dark:text-[#4EA0FF]">
                    Apa Kata Pelanggan Kami?
                  </p>
                  <h2 className="mt-1.5 text-[clamp(1.4rem,2.2vw,1.7rem)] font-extrabold leading-[1.2] tracking-[-0.02em] text-slate-900 dark:text-white">
                    Kepercayaan Anda, Prioritas Kami
                  </h2>
                  <div className="mt-4 flex items-center gap-2 text-blue-600 dark:text-[#4EA0FF]">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 dark:bg-[#102452]">
                      <Database className="h-4 w-4" />
                    </span>
                    <span className="text-[12px] font-medium text-slate-500 dark:text-[#95acd2]">
                      {testimonialIdx + 1} / {TESTIMONIALS.length} Ulasan
                    </span>
                  </div>
                </div>

                {/* Testimonial Card */}
                <div className="flex-1 min-w-0">
                  <SpotlightTiltCard className="rounded-2xl border border-slate-200 bg-white/92 p-5 shadow-sm dark:border-blue-400/18 dark:bg-[#0b1936]/90">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeTestimonial.id}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="flex items-start gap-4"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-500 dark:border-blue-400/25 dark:bg-[#223456] dark:text-slate-200">
                          <UserRound className="h-6 w-6" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-[14.5px] font-bold text-slate-900 dark:text-white">
                            {activeTestimonial.name}
                          </div>
                          <div className="mt-0.5 flex items-center gap-0.5 text-amber-400" aria-label={`Rating ${activeTestimonial.rating} dari 5`}>
                            {Array.from({ length: activeTestimonial.rating }).map((_, i) => (
                              <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
                            ))}
                          </div>
                          <p className="mt-2.5 text-[13px] leading-[1.55] text-slate-600 dark:text-[#c7d5ec]">
                            &ldquo;{activeTestimonial.quote}&rdquo;
                          </p>
                          <p className="mt-1.5 text-[11.5px] text-slate-500 dark:text-[#8fa6cb]">
                            {activeTestimonial.role}
                          </p>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </SpotlightTiltCard>

                  {/* Carousel controls */}
                  <div className="mt-3.5 flex items-center justify-between px-1">
                    <div className="flex items-center gap-2">
                      {TESTIMONIALS.map((t, idx) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setTestimonialIdx(idx)}
                          aria-label={`Lihat testimoni ${t.name}`}
                          className={`h-2 rounded-full transition-all duration-200 ${
                            idx === testimonialIdx
                              ? 'w-5 bg-blue-600 dark:bg-[#3393ff]'
                              : 'w-2 bg-slate-300 hover:bg-slate-400 dark:bg-slate-600 dark:hover:bg-slate-500'
                          }`}
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setTestimonialIdx((i) => getPrevIndex(i, TESTIMONIALS.length))
                        }
                        aria-label="Testimoni sebelumnya"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition-colors hover:border-blue-400 hover:text-blue-600 dark:border-blue-400/28 dark:bg-[#081532] dark:text-slate-200 dark:hover:border-blue-300/70"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setTestimonialIdx((i) => getNextIndex(i, TESTIMONIALS.length))
                        }
                        aria-label="Testimoni berikutnya"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition-colors hover:border-blue-400 hover:text-blue-600 dark:border-blue-400/28 dark:bg-[#081532] dark:text-slate-200 dark:hover:border-blue-300/70"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section
          id="faq"
          className="relative mx-auto max-w-[1280px] px-5 py-10 md:px-8 md:py-14"
        >
          <div className="gsap-reveal grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-blue-600 dark:text-[#4EA0FF]">
                <span className="h-[2.5px] w-4 rounded-full bg-blue-600 dark:bg-[#3B97FF]" />
                <span>Pertanyaan Umum</span>
              </div>
              <h2 className="mt-1.5 text-[clamp(1.6rem,2.6vw,2.1rem)] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white leading-tight">
                FAQ Layanan Hosting
              </h2>
              <p className="mt-2.5 text-[14.5px] leading-[1.6] text-slate-600 dark:text-[#a8bce0]">
                Informasi singkat mengenai aktivasi otomatis, metode pembayaran, dan dukungan
                teknis 24/7 Rell Store.
              </p>
            </div>

            <div className="lg:col-span-8 space-y-3">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white/90 transition-colors dark:border-blue-400/16 dark:bg-[#09152f]/85"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-[14.5px] font-semibold text-slate-900 dark:text-white">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-blue-600 dark:text-[#5DAEFF] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-4 text-[13.5px] leading-[1.65] text-slate-600 dark:text-[#a8bce0]">
                            {item.answer}
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* KONTAK SECTION */}
        <section
          id="kontak"
          className="relative mx-auto max-w-[1280px] px-5 pt-6 pb-16 md:px-8 md:pb-20"
        >
          <div className="gsap-reveal">
            <SpotlightTiltCard className="rounded-2xl border border-slate-200 bg-white/92 p-6 shadow-sm dark:border-blue-400/18 dark:bg-[#081533]/88 md:p-9">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-blue-600 dark:text-[#4EA0FF]">
                    <span className="h-[2.5px] w-4 rounded-full bg-blue-600 dark:bg-[#3B97FF]" />
                    <span>Hubungi Kami</span>
                  </div>
                  <h2 className="mt-1.5 text-[clamp(1.6rem,2.6vw,2.1rem)] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white leading-tight">
                    Butuh Rekomendasi Server?
                  </h2>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-slate-600 dark:text-[#a8bce0]">
                    Ceritakan kebutuhan RDP, VPS, atau server game Anda. Tim teknis kami siap
                    membantu memilih paket terbaik.
                  </p>

                  <div className="mt-6 space-y-3 text-[13.5px] text-slate-700 dark:text-slate-200">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-[#102452] dark:text-[#5DAEFF]">
                        <Mail className="h-4 w-4" />
                      </span>
                      <span>support@rellstore.id</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-[#102452] dark:text-[#5DAEFF]">
                        <MessageCircle className="h-4 w-4" />
                      </span>
                      <span>WhatsApp &amp; Discord Aktif 24/7</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  {contactSent ? (
                    <div className="flex h-full flex-col items-start justify-center rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 dark:border-emerald-400/20 dark:bg-emerald-500/10">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                        <Check className="h-5 w-5" strokeWidth={2.5} />
                      </div>
                      <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                        Pesan Anda Terkirim
                      </h3>
                      <p className="mt-1 text-[14px] text-slate-600 dark:text-slate-300">
                        Terima kasih telah menghubungi Rell Store. Tim kami akan membalas melalui
                        email dalam waktu kurang dari 15 menit.
                      </p>
                      <button
                        type="button"
                        onClick={() => setContactSent(false)}
                        className="mt-4 inline-flex h-10 items-center rounded-full bg-blue-600 px-5 text-[13px] font-semibold text-white hover:bg-blue-500"
                      >
                        Kirim Pesan Lain
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-4" noValidate>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-[12.5px] font-medium text-slate-700 dark:text-slate-300"
                          >
                            Nama
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            value={contactName}
                            onChange={(e) => setContactName(e.target.value)}
                            placeholder="Nama lengkap Anda"
                            className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-[13.5px] text-slate-900 placeholder:text-slate-400 dark:border-blue-400/20 dark:bg-[#0d1f47] dark:text-white dark:placeholder:text-slate-500"
                          />
                          {contactErrors.name ? (
                            <p className="mt-1 text-[12px] text-rose-500">{contactErrors.name}</p>
                          ) : null}
                        </div>
                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-[12.5px] font-medium text-slate-700 dark:text-slate-300"
                          >
                            Email
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            value={contactEmail}
                            onChange={(e) => setContactEmail(e.target.value)}
                            placeholder="nama@email.com"
                            className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-[13.5px] text-slate-900 placeholder:text-slate-400 dark:border-blue-400/20 dark:bg-[#0d1f47] dark:text-white dark:placeholder:text-slate-500"
                          />
                          {contactErrors.email ? (
                            <p className="mt-1 text-[12px] text-rose-500">{contactErrors.email}</p>
                          ) : null}
                        </div>
                      </div>
                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-[12.5px] font-medium text-slate-700 dark:text-slate-300"
                        >
                          Pesan
                        </label>
                        <textarea
                          id="contact-message"
                          rows={3}
                          value={contactMessage}
                          onChange={(e) => setContactMessage(e.target.value)}
                          placeholder="Tuliskan kebutuhan spesifikasi server atau pertanyaan Anda..."
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[13.5px] text-slate-900 placeholder:text-slate-400 dark:border-blue-400/20 dark:bg-[#0d1f47] dark:text-white dark:placeholder:text-slate-500"
                        />
                        {contactErrors.message ? (
                          <p className="mt-1 text-[12px] text-rose-500">{contactErrors.message}</p>
                        ) : null}
                      </div>
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#247dff] to-[#1762eb] px-6 text-[13.5px] font-semibold text-white shadow-[0_6px_20px_rgba(29,110,255,0.35)] hover:from-[#388aff] hover:to-[#226df5]"
                      >
                        <Send className="h-4 w-4" />
                        <span>Kirim Pesan</span>
                      </motion.button>
                    </form>
                  )}
                </div>
              </div>
            </SpotlightTiltCard>
          </div>
        </section>
      </main>

      {/* FOOTER (matching screenshot structure) */}
      <footer className="relative z-10 border-t border-slate-200 bg-white/90 py-7 dark:border-blue-400/14 dark:bg-[#020816]/95">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-6 px-5 md:flex-row md:px-8">
          <div className="flex flex-col items-center md:items-start">
            <RellLogo />
            <p className="mt-1.5 text-[12px] text-slate-500 dark:text-[#90a7cc]">
              Hosting Solution for a Better Experience
            </p>
          </div>

          <nav
            aria-label="Navigasi footer"
            className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[13.5px] font-medium text-slate-600 dark:text-slate-300"
          >
            {[
              { id: 'beranda', label: 'Beranda' },
              { id: 'produk', label: 'Produk' },
              { id: 'tentang', label: 'Tentang Kami' },
              { id: 'faq', label: 'FAQ' },
              { id: 'kontak', label: 'Kontak' },
            ].map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(link.id);
                }}
                className="transition-colors hover:text-blue-600 dark:hover:text-[#5DAEFF] whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center gap-3.5 text-slate-500 dark:text-slate-200">
              <a
                href="#kontak"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate('kontak');
                }}
                aria-label="Discord Rell Store"
                className="transition-colors hover:text-blue-600 dark:hover:text-[#5DAEFF]"
              >
                <DiscordGlyph className="h-5 w-5" />
              </a>
              <a
                href="#kontak"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate('kontak');
                }}
                aria-label="YouTube Rell Store"
                className="transition-colors hover:text-blue-600 dark:hover:text-[#5DAEFF]"
              >
                <Youtube className="h-5 w-5" />
              </a>
              <a
                href="#kontak"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate('kontak');
                }}
                aria-label="WhatsApp Rell Store"
                className="transition-colors hover:text-blue-600 dark:hover:text-[#5DAEFF]"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href="#kontak"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate('kontak');
                }}
                aria-label="Telegram Rell Store"
                className="transition-colors hover:text-blue-600 dark:hover:text-[#5DAEFF]"
              >
                <Send className="h-4 w-4" />
              </a>
            </div>
            <span
              aria-hidden="true"
              className="hidden h-5 w-px bg-slate-300 dark:bg-blue-400/20 sm:inline-block"
            />
            <span className="text-[12px] text-slate-500 dark:text-[#98afd4] whitespace-nowrap">
              © 2025 Rell Store. All rights reserved.
            </span>
          </div>
        </div>
      </footer>

      {/* Back on Top button with circular scroll progress */}
      <BackToTop
        visible={isScrolled && scrollProgress > 0.08}
        progress={scrollProgress}
        onClick={handleScrollTop}
      />

      {/* Interactive Modals */}
      <OrderModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}
