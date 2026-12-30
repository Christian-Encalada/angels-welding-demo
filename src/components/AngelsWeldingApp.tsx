import React, { useMemo, useState } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'motion/react';
import NumberFlow from '@number-flow/react';
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  Flame,
  ShieldCheck,
  Ruler,
  SlidersHorizontal,
  Check,
  Menu,
  X,
  Send,
  Globe,
} from 'lucide-react';
import {
  BUSINESS,
  COPY,
  PHOTOS,
  type EstimatorCategory,
  type Lang,
} from '../data/content';

const SPRING = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 28,
  mass: 0.9,
};

const EASE_OUT_QUART = [0.22, 1, 0.36, 1] as const;

type ServiceFilter = 'all' | 'architectural' | 'access' | 'structural';
type OpenerChoice = 'none' | 'eagle' | 'viking' | 'liftmaster';

export default function AngelsWeldingApp() {
  const [lang, setLang] = useState<Lang>('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [serviceFilter, setServiceFilter] = useState<ServiceFilter>('all');

  // Interactive Project Scope Estimator State
  const [estTab, setEstTab] = useState<EstimatorCategory>('gates');
  const [gateWidth, setGateWidth] = useState(16);
  const [gateHeight, setGateHeight] = useState(6);
  const [gateOpener, setGateOpener] = useState<OpenerChoice>('liftmaster');

  const [stairHeight, setStairHeight] = useState(10);
  const [stairDiameter, setStairDiameter] = useState(60);
  const [stairBalcony, setStairBalcony] = useState(18);

  const [fenceLength, setFenceLength] = useState(160);
  const [fenceHeight, setFenceHeight] = useState(6);
  const [fenceWalkGate, setFenceWalkGate] = useState(true);

  const [bldgWidth, setBldgWidth] = useState(30);
  const [bldgLength, setBldgLength] = useState(40);
  const [bldgHeight, setBldgHeight] = useState(12);

  const [specsAttached, setSpecsAttached] = useState(false);

  // Contact form state
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formCity, setFormCity] = useState<string>('Conroe');
  const [formService, setFormService] = useState('Custom Driveway Gates');
  const [formDetails, setFormDetails] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const t = COPY[lang];

  const filteredServices = useMemo(() => {
    if (serviceFilter === 'all') return t.services.items;
    return t.services.items.filter((item) => item.category === serviceFilter);
  }, [serviceFilter, t.services.items]);

  // Real geometric / physical planning numbers (zero fabricated pricing or ratings)
  const scopeMetrics = useMemo(() => {
    switch (estTab) {
      case 'gates': {
        const areaSqFt = gateWidth * gateHeight;
        return {
          primaryValue: areaSqFt,
          primaryUnit: t.estimator.readout.unitSqFt,
          secondaryValue: gateWidth,
          secondaryUnit: t.estimator.readout.unitFt,
          specSummaryEn: `Custom Driveway Gate — ${gateWidth} ft wide × ${gateHeight} ft tall (${areaSqFt} sq ft), Operator: ${COPY.en.estimator.controls.openerOptions[gateOpener]}`,
          specSummaryEs: `Portón de Entrada — ${gateWidth} pies ancho × ${gateHeight} pies alto (${areaSqFt} pies²), Operador: ${COPY.es.estimator.controls.openerOptions[gateOpener]}`,
          serviceEn: 'Custom Driveway Gates',
          serviceEs: 'Portones de Entrada a la Medida',
        };
      }
      case 'stairs': {
        // Standard ~7.5" rise per tread => ~1.6 treads per vertical foot
        const treads = Math.max(10, Math.round((stairHeight * 12) / 7.5));
        const spiralRailFt = Math.round((Math.PI * (stairDiameter / 12) * (treads / 12)) + stairBalcony);
        return {
          primaryValue: treads,
          primaryUnit: t.estimator.readout.unitTreads,
          secondaryValue: spiralRailFt,
          secondaryUnit: t.estimator.readout.unitFt,
          specSummaryEn: `Spiral Stairs — ${stairHeight} ft rise, ${stairDiameter}" diameter (~${treads} treads), + ${stairBalcony} ft balcony railing`,
          specSummaryEs: `Escalera de Caracol — ${stairHeight} pies altura, ${stairDiameter}" diámetro (~${treads} escalones), + ${stairBalcony} pies de barandal`,
          serviceEn: 'Spiral Stairs',
          serviceEs: 'Escaleras de Caracol',
        };
      }
      case 'fences': {
        // Standard 8-ft steel post spacing + walk gate posts
        const posts = Math.ceil(fenceLength / 8) + 1 + (fenceWalkGate ? 2 : 0);
        return {
          primaryValue: posts,
          primaryUnit: t.estimator.readout.unitPosts,
          secondaryValue: fenceLength,
          secondaryUnit: t.estimator.readout.unitFt,
          specSummaryEn: `Custom Metal Fence — ${fenceLength} linear ft × ${fenceHeight} ft tall (~${posts} steel posts)${fenceWalkGate ? ' + walk-through metal gate' : ''}`,
          specSummaryEs: `Cerca de Metal — ${fenceLength} pies lineales × ${fenceHeight} pies alto (~${posts} postes de acero)${fenceWalkGate ? ' + puerta peatonal de metal' : ''}`,
          serviceEn: 'Custom Metal Fences',
          serviceEs: 'Cercas de Metal a la Medida',
        };
      }
      case 'buildings': {
        const footprint = bldgWidth * bldgLength;
        const perimeter = 2 * (bldgWidth + bldgLength);
        return {
          primaryValue: footprint,
          primaryUnit: t.estimator.readout.unitSqFt,
          secondaryValue: perimeter,
          secondaryUnit: t.estimator.readout.unitFt,
          specSummaryEn: `Metal Building — ${bldgWidth} ft × ${bldgLength} ft (${footprint} sq ft footprint), ${bldgHeight} ft eave height`,
          specSummaryEs: `Edificio de Metal — ${bldgWidth} pies × ${bldgLength} pies (${footprint} pies²), ${bldgHeight} pies altura lateral`,
          serviceEn: 'Metal Buildings',
          serviceEs: 'Edificios de Metal',
        };
      }
    }
  }, [
    estTab,
    gateWidth,
    gateHeight,
    gateOpener,
    stairHeight,
    stairDiameter,
    stairBalcony,
    fenceLength,
    fenceHeight,
    fenceWalkGate,
    bldgWidth,
    bldgLength,
    bldgHeight,
    t.estimator.readout,
  ]);

  const handleAttachSpecs = () => {
    setFormService(lang === 'en' ? scopeMetrics.serviceEn : scopeMetrics.serviceEs);
    setFormDetails(lang === 'en' ? scopeMetrics.specSummaryEn : scopeMetrics.specSummaryEs);
    setSpecsAttached(true);
    setTimeout(() => setSpecsAttached(false), 3500);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Angels Welding Quote] ${formService} — ${formCity}, TX`
    );
    const body = encodeURIComponent(
      [
        `Name: ${formName || 'Not provided'}`,
        `Phone: ${formPhone || 'Not provided'}`,
        `City: ${formCity}, TX`,
        `Service: ${formService}`,
        `Language: ${lang === 'en' ? 'English' : 'Español'}`,
        '',
        'Project Notes & Dimensions:',
        formDetails || 'Requesting consultation and on-site measurement.',
      ].join('\n')
    );
    setFormSubmitted(true);
    window.location.href = `mailto:${BUSINESS.email}?subject=${subject}&body=${body}`;
  };

  const handleToggleLang = (next: Lang) => {
    setLang(next);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = next;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-forge-950 text-alabaster relative">
        {/* Sticky Navigation Header */}
        <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-forge-950/90 backdrop-blur-md">
          <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            {/* Brand Mark */}
            <a
              href="#"
              className="flex items-center gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-spark rounded-md"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-spark/40 bg-amber-spark/10 text-amber-spark">
                <Flame className="h-4.5 w-4.5" strokeWidth={2.2} />
              </span>
              <div className="leading-tight">
                <span className="block font-[var(--font-display)] text-base font-bold tracking-tight text-alabaster">
                  {BUSINESS.name}
                </span>
                <span className="block font-[var(--font-mono)] text-[10px] uppercase tracking-[0.16em] text-steel-400">
                  Conroe · Houston, TX
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-steel-300">
              <a href="#services" className="hover:text-alabaster transition-colors whitespace-nowrap">
                {t.nav.services}
              </a>
              <a href="#estimator" className="hover:text-alabaster transition-colors whitespace-nowrap">
                {t.nav.estimator}
              </a>
              <a href="#operators" className="hover:text-alabaster transition-colors whitespace-nowrap">
                {t.nav.operators}
              </a>
              <a href="#contact" className="hover:text-alabaster transition-colors whitespace-nowrap">
                {t.nav.contact}
              </a>
            </nav>

            {/* Right Controls: Bilingual Pill + Direct Phone CTA */}
            <div className="flex items-center gap-2.5 shrink-0">
              {/* Bilingual EN / ES Spring Pill */}
              <div
                className="relative flex items-center rounded-full border border-white/10 bg-forge-900 p-0.5 text-xs font-medium"
                role="group"
                aria-label="Language switcher"
              >
                {(['en', 'es'] as const).map((code) => {
                  const active = lang === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => handleToggleLang(code)}
                      className={`relative z-10 px-2.5 py-1 rounded-full transition-colors cursor-pointer uppercase font-[var(--font-mono)] tracking-wider ${
                        active ? 'text-forge-950 font-semibold' : 'text-steel-400 hover:text-alabaster'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="lang-pill"
                          transition={SPRING}
                          className="absolute inset-0 -z-10 rounded-full bg-amber-spark"
                        />
                      )}
                      {code}
                    </button>
                  );
                })}
              </div>

              <motion.a
                href={BUSINESS.phoneHref}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16, ease: EASE_OUT_QUART }}
                className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-amber-spark px-3.5 py-2 text-xs font-semibold text-forge-950 hover:bg-amber-400 transition-colors whitespace-nowrap"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{BUSINESS.phoneDisplay}</span>
              </motion.a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((o) => !o)}
                className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-forge-900 text-steel-300 hover:text-alabaster cursor-pointer"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: EASE_OUT_QUART }}
                className="lg:hidden border-t border-white/[0.08] bg-forge-900 px-4 py-4"
              >
                <div className="flex flex-col gap-3 text-sm font-medium">
                  <a
                    href="#services"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-1.5 text-steel-300 hover:text-alabaster"
                  >
                    {t.nav.services}
                  </a>
                  <a
                    href="#estimator"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-1.5 text-steel-300 hover:text-alabaster"
                  >
                    {t.nav.estimator}
                  </a>
                  <a
                    href="#operators"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-1.5 text-steel-300 hover:text-alabaster"
                  >
                    {t.nav.operators}
                  </a>
                  <a
                    href="#contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-1.5 text-steel-300 hover:text-alabaster"
                  >
                    {t.nav.contact}
                  </a>
                  <a
                    href={BUSINESS.phoneHref}
                    className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-amber-spark px-4 py-2.5 text-sm font-semibold text-forge-950"
                  >
                    <Phone className="h-4 w-4" />
                    <span>{t.nav.callNow}</span>
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* HERO SECTION */}
        <section className="relative overflow-hidden border-b border-white/[0.08] iron-grid-bg">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              {/* Left Copy Column */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.62, ease: EASE_OUT_QUART }}
                className="lg:col-span-7"
              >
                <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/10 bg-forge-900/90 px-3.5 py-1.5 text-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-spark" />
                  <span className="font-[var(--font-mono)] uppercase tracking-wider text-steel-300">
                    {t.hero.eyebrow}
                  </span>
                  <span className="text-white/20">|</span>
                  <span className="inline-flex items-center gap-1 font-medium text-amber-spark">
                    <Globe className="h-3 w-3" />
                    {t.nav.bilingualBadge}
                  </span>
                </div>

                <h1 className="mt-6 font-[var(--font-display)] text-4xl font-bold tracking-tight text-alabaster sm:text-5xl lg:text-6xl leading-[1.06]">
                  {t.hero.headlineLine1}
                  <span className="block text-amber-spark mt-1">{t.hero.headlineLine2}</span>
                </h1>

                <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-steel-300">
                  {t.hero.subhead}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <motion.a
                    href="#contact"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.16, ease: EASE_OUT_QUART }}
                    className="inline-flex items-center gap-2 rounded-lg bg-amber-spark px-6 py-3.5 text-sm font-semibold text-forge-950 hover:bg-amber-400 transition-colors"
                  >
                    <span>{t.hero.primaryCta}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </motion.a>
                  <motion.a
                    href="#estimator"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.16, ease: EASE_OUT_QUART }}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-forge-900 px-6 py-3.5 text-sm font-semibold text-alabaster hover:border-white/30 hover:bg-forge-800 transition-colors"
                  >
                    <SlidersHorizontal className="h-4 w-4 text-amber-spark" />
                    <span>{t.hero.secondaryCta}</span>
                  </motion.a>
                </div>

                {/* Verified Business Spec Bar (Zero Invented Stats) */}
                <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/[0.08] pt-6">
                  <div>
                    <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-wider text-steel-400">
                      {t.hero.ownerLabel}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-alabaster">{BUSINESS.owner}</p>
                  </div>
                  <div>
                    <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-wider text-steel-400">
                      {t.hero.directLineLabel}
                    </p>
                    <a
                      href={BUSINESS.phoneHref}
                      className="mt-1 block text-sm font-semibold text-amber-spark hover:underline"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                  <div>
                    <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-wider text-steel-400">
                      {t.hero.serviceAreaLabel}
                    </p>
                    <p className="mt-1 text-sm font-medium text-steel-300">
                      {t.hero.serviceAreaValue}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Right Authentic Documentary Photography Frame */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.68, delay: 0.08, ease: EASE_OUT_QUART }}
                className="lg:col-span-5"
              >
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-forge-900">
                  <div className="aspect-[4/5] w-full overflow-hidden">
                    <img
                      src={PHOTOS.heroWelding}
                      alt="Industrial steel welding sparks in fabrication workshop"
                      className="h-full w-full object-cover object-center"
                      loading="eager"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forge-950 via-forge-950/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-forge-950/85 px-4 py-3 backdrop-blur-sm">
                      <div>
                        <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-amber-spark">
                          {BUSINESS.name}
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-alabaster">
                          {BUSINESS.owner} · {BUSINESS.phoneDisplay}
                        </p>
                      </div>
                      <a
                        href={BUSINESS.phoneHref}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-spark text-forge-950 hover:bg-amber-400 transition-colors"
                        aria-label="Call Angels Welding"
                      >
                        <Phone className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* GATE OPERATOR BRANDS STRIP */}
        <section
          id="operators"
          className="border-b border-white/[0.08] bg-forge-900/70"
        >
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <p className="font-[var(--font-mono)] text-xs uppercase tracking-[0.18em] text-amber-spark">
                  {t.operators.eyebrow}
                </p>
                <h2 className="mt-1.5 font-[var(--font-display)] text-2xl font-bold tracking-tight text-alabaster">
                  {t.operators.title}
                </h2>
                <p className="mt-1.5 text-sm text-steel-400">{t.operators.note}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {BUSINESS.gateOperators.map((brand) => (
                  <div
                    key={brand}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-forge-950 px-5 py-3"
                  >
                    <ShieldCheck className="h-4 w-4 text-amber-spark" />
                    <span className="font-[var(--font-display)] text-base font-semibold tracking-tight text-alabaster">
                      {brand}
                    </span>
                  </div>
                ))}
                <div className="rounded-xl border border-dashed border-white/15 bg-forge-950/60 px-4 py-3 text-sm font-medium text-steel-300">
                  {t.operators.andMore}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FABRICATION SERVICES DIRECTORY */}
        <section id="services" className="py-20 sm:py-24 border-b border-white/[0.08]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.58, ease: EASE_OUT_QUART }}
              className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
            >
              <div className="max-w-2xl">
                <p className="font-[var(--font-mono)] text-xs uppercase tracking-[0.18em] text-amber-spark">
                  {t.services.eyebrow}
                </p>
                <h2 className="mt-2 font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-alabaster">
                  {t.services.title}
                </h2>
                <p className="mt-3 text-base text-steel-300">{t.services.subtitle}</p>
              </div>

              {/* Filter Tabs with Spring Indicator */}
              <div className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-forge-900 p-1">
                {(['all', 'architectural', 'access', 'structural'] as const).map((key) => {
                  const active = serviceFilter === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setServiceFilter(key)}
                      className={`relative z-10 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        active ? 'text-forge-950 font-semibold' : 'text-steel-400 hover:text-alabaster'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="service-filter-pill"
                          transition={SPRING}
                          className="absolute inset-0 -z-10 rounded-lg bg-amber-spark"
                        />
                      )}
                      {t.services.filters[key]}
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Services Grid */}
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredServices.map((service) => (
                <motion.div
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.42, ease: EASE_OUT_QUART }}
                  className="group rounded-2xl border border-white/[0.08] bg-forge-900/80 p-6 hover:border-amber-spark/40 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-[var(--font-mono)] text-xs font-semibold text-amber-spark">
                      {service.code}
                    </span>
                    <span className="h-px w-8 bg-white/10 group-hover:bg-amber-spark/50 transition-colors" />
                  </div>
                  <h3 className="mt-4 font-[var(--font-display)] text-xl font-semibold text-alabaster">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-steel-400">
                    {service.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* AUTHENTIC EDITORIAL METALWORK GALLERY */}
        <section className="py-20 sm:py-24 border-b border-white/[0.08] bg-forge-900/40">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.58, ease: EASE_OUT_QUART }}
              className="max-w-2xl"
            >
              <p className="font-[var(--font-mono)] text-xs uppercase tracking-[0.18em] text-amber-spark">
                {t.showcase.eyebrow}
              </p>
              <h2 className="mt-2 font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-alabaster">
                {t.showcase.title}
              </h2>
            </motion.div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {t.showcase.cards.map((card) => (
                <motion.article
                  key={card.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, ease: EASE_OUT_QUART }}
                  className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-forge-950 flex flex-col"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-forge-900">
                    <img
                      src={card.photo}
                      alt={card.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <span className="font-[var(--font-mono)] text-[11px] uppercase tracking-wider text-amber-spark">
                      {card.tag}
                    </span>
                    <h3 className="mt-1.5 font-[var(--font-display)] text-lg font-semibold text-alabaster">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm text-steel-400 leading-relaxed">
                      {card.caption}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* INTERACTIVE NUMBERFLOW PROJECT SCOPE ESTIMATOR */}
        <section id="estimator" className="py-20 sm:py-24 border-b border-white/[0.08] iron-grid-bg">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.58, ease: EASE_OUT_QUART }}
              className="max-w-2xl"
            >
              <p className="font-[var(--font-mono)] text-xs uppercase tracking-[0.18em] text-amber-spark">
                {t.estimator.eyebrow}
              </p>
              <h2 className="mt-2 font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-alabaster">
                {t.estimator.title}
              </h2>
              <p className="mt-3 text-base text-steel-300">{t.estimator.subtitle}</p>
            </motion.div>

            {/* Category Switcher Tabs */}
            <div className="mt-8 inline-flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-forge-900 p-1.5">
              {(['gates', 'stairs', 'fences', 'buildings'] as const).map((tab) => {
                const active = estTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setEstTab(tab)}
                    className={`relative z-10 rounded-lg px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                      active ? 'text-forge-950 font-semibold' : 'text-steel-300 hover:text-alabaster'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="estimator-tab-pill"
                        transition={SPRING}
                        className="absolute inset-0 -z-10 rounded-lg bg-amber-spark"
                      />
                    )}
                    {t.estimator.tabs[tab]}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-12">
              {/* Sliders & Controls */}
              <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-forge-900 p-6 sm:p-8">
                {estTab === 'gates' && (
                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center justify-between text-sm">
                        <label htmlFor="gate-width" className="font-medium text-alabaster">
                          {t.estimator.controls.gateWidth}
                        </label>
                        <span className="font-[var(--font-mono)] text-amber-spark font-semibold">
                          <NumberFlow value={gateWidth} suffix={` ${t.estimator.readout.unitFt}`} />
                        </span>
                      </div>
                      <input
                        id="gate-width"
                        type="range"
                        min={10}
                        max={24}
                        step={1}
                        value={gateWidth}
                        onChange={(e) => setGateWidth(Number(e.target.value))}
                        className="forge-slider mt-3"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-sm">
                        <label htmlFor="gate-height" className="font-medium text-alabaster">
                          {t.estimator.controls.gateHeight}
                        </label>
                        <span className="font-[var(--font-mono)] text-amber-spark font-semibold">
                          <NumberFlow value={gateHeight} suffix={` ${t.estimator.readout.unitFt}`} />
                        </span>
                      </div>
                      <input
                        id="gate-height"
                        type="range"
                        min={4}
                        max={8}
                        step={1}
                        value={gateHeight}
                        onChange={(e) => setGateHeight(Number(e.target.value))}
                        className="forge-slider mt-3"
                      />
                    </div>

                    <div>
                      <p className="text-sm font-medium text-alabaster mb-2.5">
                        {t.estimator.controls.gateOpener}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {(['none', 'eagle', 'viking', 'liftmaster'] as const).map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setGateOpener(opt)}
                            className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer ${
                              gateOpener === opt
                                ? 'border-amber-spark bg-amber-spark/15 text-alabaster'
                                : 'border-white/10 bg-forge-950/70 text-steel-300 hover:border-white/25'
                            }`}
                          >
                            {t.estimator.controls.openerOptions[opt]}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {estTab === 'stairs' && (
                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center justify-between text-sm">
                        <label htmlFor="stair-height" className="font-medium text-alabaster">
                          {t.estimator.controls.stairHeight}
                        </label>
                        <span className="font-[var(--font-mono)] text-amber-spark font-semibold">
                          <NumberFlow value={stairHeight} suffix={` ${t.estimator.readout.unitFt}`} />
                        </span>
                      </div>
                      <input
                        id="stair-height"
                        type="range"
                        min={8}
                        max={20}
                        step={1}
                        value={stairHeight}
                        onChange={(e) => setStairHeight(Number(e.target.value))}
                        className="forge-slider mt-3"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-sm">
                        <label htmlFor="stair-diameter" className="font-medium text-alabaster">
                          {t.estimator.controls.stairDiameter}
                        </label>
                        <span className="font-[var(--font-mono)] text-amber-spark font-semibold">
                          <NumberFlow value={stairDiameter} suffix='"' />
                        </span>
                      </div>
                      <input
                        id="stair-diameter"
                        type="range"
                        min={48}
                        max={72}
                        step={6}
                        value={stairDiameter}
                        onChange={(e) => setStairDiameter(Number(e.target.value))}
                        className="forge-slider mt-3"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-sm">
                        <label htmlFor="stair-balcony" className="font-medium text-alabaster">
                          {t.estimator.controls.stairBalcony}
                        </label>
                        <span className="font-[var(--font-mono)] text-amber-spark font-semibold">
                          <NumberFlow value={stairBalcony} suffix={` ${t.estimator.readout.unitFt}`} />
                        </span>
                      </div>
                      <input
                        id="stair-balcony"
                        type="range"
                        min={0}
                        max={60}
                        step={2}
                        value={stairBalcony}
                        onChange={(e) => setStairBalcony(Number(e.target.value))}
                        className="forge-slider mt-3"
                      />
                    </div>
                  </div>
                )}

                {estTab === 'fences' && (
                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center justify-between text-sm">
                        <label htmlFor="fence-length" className="font-medium text-alabaster">
                          {t.estimator.controls.fenceLength}
                        </label>
                        <span className="font-[var(--font-mono)] text-amber-spark font-semibold">
                          <NumberFlow value={fenceLength} suffix={` ${t.estimator.readout.unitFt}`} />
                        </span>
                      </div>
                      <input
                        id="fence-length"
                        type="range"
                        min={40}
                        max={600}
                        step={10}
                        value={fenceLength}
                        onChange={(e) => setFenceLength(Number(e.target.value))}
                        className="forge-slider mt-3"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-sm">
                        <label htmlFor="fence-height" className="font-medium text-alabaster">
                          {t.estimator.controls.fenceHeight}
                        </label>
                        <span className="font-[var(--font-mono)] text-amber-spark font-semibold">
                          <NumberFlow value={fenceHeight} suffix={` ${t.estimator.readout.unitFt}`} />
                        </span>
                      </div>
                      <input
                        id="fence-height"
                        type="range"
                        min={4}
                        max={8}
                        step={1}
                        value={fenceHeight}
                        onChange={(e) => setFenceHeight(Number(e.target.value))}
                        className="forge-slider mt-3"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => setFenceWalkGate((v) => !v)}
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-sm font-medium transition-colors cursor-pointer ${
                        fenceWalkGate
                          ? 'border-amber-spark bg-amber-spark/15 text-alabaster'
                          : 'border-white/10 bg-forge-950/70 text-steel-300'
                      }`}
                    >
                      <span>{t.estimator.controls.fenceWalkGate}</span>
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                          fenceWalkGate
                            ? 'border-amber-spark bg-amber-spark text-forge-950'
                            : 'border-white/25'
                        }`}
                      >
                        {fenceWalkGate && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                      </span>
                    </button>
                  </div>
                )}

                {estTab === 'buildings' && (
                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center justify-between text-sm">
                        <label htmlFor="bldg-width" className="font-medium text-alabaster">
                          {t.estimator.controls.bldgWidth}
                        </label>
                        <span className="font-[var(--font-mono)] text-amber-spark font-semibold">
                          <NumberFlow value={bldgWidth} suffix={` ${t.estimator.readout.unitFt}`} />
                        </span>
                      </div>
                      <input
                        id="bldg-width"
                        type="range"
                        min={20}
                        max={60}
                        step={5}
                        value={bldgWidth}
                        onChange={(e) => setBldgWidth(Number(e.target.value))}
                        className="forge-slider mt-3"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-sm">
                        <label htmlFor="bldg-length" className="font-medium text-alabaster">
                          {t.estimator.controls.bldgLength}
                        </label>
                        <span className="font-[var(--font-mono)] text-amber-spark font-semibold">
                          <NumberFlow value={bldgLength} suffix={` ${t.estimator.readout.unitFt}`} />
                        </span>
                      </div>
                      <input
                        id="bldg-length"
                        type="range"
                        min={20}
                        max={100}
                        step={5}
                        value={bldgLength}
                        onChange={(e) => setBldgLength(Number(e.target.value))}
                        className="forge-slider mt-3"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-sm">
                        <label htmlFor="bldg-height" className="font-medium text-alabaster">
                          {t.estimator.controls.bldgHeight}
                        </label>
                        <span className="font-[var(--font-mono)] text-amber-spark font-semibold">
                          <NumberFlow value={bldgHeight} suffix={` ${t.estimator.readout.unitFt}`} />
                        </span>
                      </div>
                      <input
                        id="bldg-height"
                        type="range"
                        min={10}
                        max={18}
                        step={2}
                        value={bldgHeight}
                        onChange={(e) => setBldgHeight(Number(e.target.value))}
                        className="forge-slider mt-3"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Live NumberFlow Readout Panel */}
              <div className="lg:col-span-5 rounded-2xl border border-amber-spark/30 bg-forge-900 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-amber-spark/30 bg-amber-spark/10 px-3 py-1 text-xs font-[var(--font-mono)] text-amber-spark">
                    <Ruler className="h-3.5 w-3.5" />
                    <span>{t.estimator.readout.badge}</span>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <div className="rounded-xl border border-white/10 bg-forge-950 p-4">
                      <p className="text-xs text-steel-400">
                        {t.estimator.readout.primaryMetricLabel[estTab]}
                      </p>
                      <div className="mt-2 font-[var(--font-display)] text-3xl sm:text-4xl font-bold text-alabaster tabular-nums">
                        <NumberFlow value={scopeMetrics.primaryValue} />
                      </div>
                      <p className="mt-0.5 font-[var(--font-mono)] text-xs text-amber-spark">
                        {scopeMetrics.primaryUnit}
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-forge-950 p-4">
                      <p className="text-xs text-steel-400">
                        {t.estimator.readout.secondaryMetricLabel[estTab]}
                      </p>
                      <div className="mt-2 font-[var(--font-display)] text-3xl sm:text-4xl font-bold text-alabaster tabular-nums">
                        <NumberFlow value={scopeMetrics.secondaryValue} />
                      </div>
                      <p className="mt-0.5 font-[var(--font-mono)] text-xs text-steel-400">
                        {scopeMetrics.secondaryUnit}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-xs leading-relaxed text-steel-400">
                    {t.estimator.readout.disclaimer}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/[0.08]">
                  <motion.button
                    type="button"
                    onClick={handleAttachSpecs}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.16, ease: EASE_OUT_QUART }}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-spark px-5 py-3.5 text-sm font-semibold text-forge-950 hover:bg-amber-400 transition-colors cursor-pointer"
                  >
                    <span>{t.estimator.readout.sendSpecsCta}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </motion.button>
                  {specsAttached && (
                    <p className="mt-2.5 text-center text-xs font-medium text-amber-spark">
                      {t.estimator.readout.copiedFeedback}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICE AREA STRIP */}
        <section className="py-16 border-b border-white/[0.08] bg-forge-900/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="font-[var(--font-mono)] text-xs uppercase tracking-[0.18em] text-amber-spark">
                  {t.area.eyebrow}
                </p>
                <h2 className="mt-2 font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-alabaster">
                  {t.area.title}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-steel-300">{t.area.subtitle}</p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {BUSINESS.cities.map((city) => (
                  <span
                    key={city}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-forge-950 px-4 py-2 text-sm font-medium text-alabaster"
                  >
                    <MapPin className="h-3.5 w-3.5 text-amber-spark" />
                    {city}, {BUSINESS.state}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ANGEL GARCIA CONTACT CARD & QUOTE FORM */}
        <section id="contact" className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12">
              {/* Angel Garcia Direct Contact Card */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.58, ease: EASE_OUT_QUART }}
                className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-white/10 bg-forge-900 p-6 sm:p-8"
              >
                <div>
                  <p className="font-[var(--font-mono)] text-xs uppercase tracking-[0.18em] text-amber-spark">
                    {t.contact.eyebrow}
                  </p>
                  <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-tight text-alabaster">
                    {t.contact.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-steel-300">
                    {t.contact.subtitle}
                  </p>

                  <div className="mt-8 space-y-4">
                    <a
                      href={BUSINESS.phoneHref}
                      className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-forge-950 p-4 hover:border-amber-spark/40 transition-colors"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-spark/15 text-amber-spark">
                        <Phone className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-wider text-steel-400">
                          {t.contact.phoneLabel}
                        </p>
                        <p className="mt-0.5 text-base font-semibold text-alabaster">
                          {BUSINESS.phoneDisplay}
                        </p>
                      </div>
                    </a>

                    <a
                      href={BUSINESS.emailHref}
                      className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-forge-950 p-4 hover:border-amber-spark/40 transition-colors"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-spark/15 text-amber-spark">
                        <Mail className="h-4.5 w-4.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-wider text-steel-400">
                          {t.contact.emailLabel}
                        </p>
                        <p className="mt-0.5 text-sm sm:text-base font-semibold text-alabaster break-all">
                          {BUSINESS.email}
                        </p>
                      </div>
                    </a>

                    <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-forge-950 p-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/5 text-steel-300">
                        <MapPin className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-wider text-steel-400">
                          {t.contact.areaLabel}
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-alabaster">
                          {t.hero.serviceAreaValue}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 border-t border-white/[0.08] pt-5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-alabaster">{BUSINESS.owner}</p>
                    <p className="text-xs text-steel-400">{t.contact.cardRole}</p>
                  </div>
                  <span className="rounded-full border border-amber-spark/30 bg-amber-spark/10 px-3 py-1 text-xs font-medium text-amber-spark">
                    {t.nav.bilingualBadge}
                  </span>
                </div>
              </motion.div>

              {/* Quote Request Form */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.58, delay: 0.06, ease: EASE_OUT_QUART }}
                className="lg:col-span-7 rounded-2xl border border-white/10 bg-forge-900 p-6 sm:p-8"
              >
                <h3 className="font-[var(--font-display)] text-2xl font-bold text-alabaster">
                  {t.contact.formTitle}
                </h3>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-steel-300 mb-1.5">
                        {t.contact.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        placeholder={t.contact.namePlaceholder}
                        className="w-full rounded-xl border border-white/10 bg-forge-950 px-3.5 py-2.5 text-sm text-alabaster placeholder:text-steel-400/60 focus:border-amber-spark focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-medium text-steel-300 mb-1.5">
                        {t.contact.phoneInputLabel}
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={formPhone}
                        onChange={(e) => setFormPhone(e.target.value)}
                        placeholder={t.contact.phonePlaceholder}
                        className="w-full rounded-xl border border-white/10 bg-forge-950 px-3.5 py-2.5 text-sm text-alabaster placeholder:text-steel-400/60 focus:border-amber-spark focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-city" className="block text-xs font-medium text-steel-300 mb-1.5">
                        {t.contact.cityLabel}
                      </label>
                      <select
                        id="contact-city"
                        value={formCity}
                        onChange={(e) => setFormCity(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-forge-950 px-3.5 py-2.5 text-sm text-alabaster focus:border-amber-spark focus:outline-none"
                      >
                        {BUSINESS.cities.map((c) => (
                          <option key={c} value={c}>
                            {c}, TX
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="contact-service" className="block text-xs font-medium text-steel-300 mb-1.5">
                        {t.contact.serviceLabel}
                      </label>
                      <select
                        id="contact-service"
                        value={formService}
                        onChange={(e) => setFormService(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-forge-950 px-3.5 py-2.5 text-sm text-alabaster focus:border-amber-spark focus:outline-none"
                      >
                        {t.services.items.map((item) => (
                          <option key={item.id} value={item.title}>
                            {item.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-details" className="block text-xs font-medium text-steel-300 mb-1.5">
                      {t.contact.detailsLabel}
                    </label>
                    <textarea
                      id="contact-details"
                      rows={4}
                      value={formDetails}
                      onChange={(e) => setFormDetails(e.target.value)}
                      placeholder={t.contact.detailsPlaceholder}
                      className="w-full rounded-xl border border-white/10 bg-forge-950 px-3.5 py-2.5 text-sm text-alabaster placeholder:text-steel-400/60 focus:border-amber-spark focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <motion.button
                      type="submit"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.16, ease: EASE_OUT_QUART }}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-spark px-6 py-3.5 text-sm font-semibold text-forge-950 hover:bg-amber-400 transition-colors cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      <span>{t.contact.submitCta}</span>
                    </motion.button>

                    <p className="text-xs text-steel-400">
                      {t.contact.callInstead}{' '}
                      <a href={BUSINESS.phoneHref} className="font-semibold text-alabaster hover:text-amber-spark">
                        {BUSINESS.phoneDisplay}
                      </a>
                    </p>
                  </div>

                  {formSubmitted && (
                    <p className="rounded-xl border border-amber-spark/30 bg-amber-spark/10 px-4 py-3 text-xs text-amber-spark">
                      {t.contact.submittedNote}
                    </p>
                  )}
                </form>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-white/[0.08] bg-forge-950 py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-[var(--font-display)] text-base font-bold text-alabaster">
                {BUSINESS.name}
              </p>
              <p className="mt-1 text-xs text-steel-400">{t.footer.tagline}</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-steel-400">
              <span>{t.footer.rights}</span>
              <a href={BUSINESS.phoneHref} className="text-steel-300 hover:text-amber-spark transition-colors">
                {BUSINESS.phoneDisplay}
              </a>
              <a href={BUSINESS.emailHref} className="text-steel-300 hover:text-amber-spark transition-colors">
                {BUSINESS.email}
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
