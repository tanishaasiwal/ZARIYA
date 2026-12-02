import React, {useMemo, useRef, useState} from 'react';
import {Link} from 'react-router-dom';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {ArrowLeft, ArrowRight} from 'lucide-react';
import {JOURNAL_ENTRIES} from '../data/editorial';
import {ASSETS, formatINR, getProductById, PRODUCTS} from '../data/catalog';
import {PageShell, usePageMeta} from '../components/MotionPrimitives';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {SafeImage} from '../components/SafeImage';
import {ProductCard} from '../components/ProductCard';
import {RajasthaniGateCard, RajasthaniHeroOrnament} from '../components/RajasthaniGateCard';

type EditorialCategory = 'All' | 'Craft Chronicle' | 'Lookbook' | 'Material Study';

interface LookbookPlateItem {
  id: string;
  plateCode: string;
  title: string;
  setting: string;
  image: string;
  productId: string;
}

const LOOKBOOK_GALLERY: LookbookPlateItem[] = [
  {
    id: 'plate-01',
    plateCode: 'Look 01',
    title: 'Mayur Peacock Banarasi',
    setting: 'Jaipur Verandah',
    image: ASSETS.lookbookPalaceVerandah,
    productId: 'zar-001',
  },
  {
    id: 'plate-02',
    plateCode: 'Look 02',
    title: 'Kashi Ivory & Gold Bridal',
    setting: 'Dawn Courtyard',
    image: ASSETS.lookbookCourtyard,
    productId: 'zar-008',
  },
  {
    id: 'plate-03',
    plateCode: 'Look 03',
    title: 'Suhana Champagne Tissue',
    setting: 'Gilded Gallery',
    image: ASSETS.champagneZariCheckTissue,
    productId: 'zar-026',
  },
  {
    id: 'plate-04',
    plateCode: 'Look 04',
    title: 'Sindoori Temple Korvai',
    setting: 'Bridal Haveli',
    image: ASSETS.bridalCrimson,
    productId: 'zar-002',
  },
  {
    id: 'plate-05',
    plateCode: 'Look 05',
    title: 'Meher Rose-Champagne',
    setting: 'Evening Salon',
    image: ASSETS.champagneRosePearlTissue,
    productId: 'zar-027',
  },
  {
    id: 'plate-06',
    plateCode: 'Look 06',
    title: 'Gulbagh Sage Organza',
    setting: 'Twilight Teak Room',
    image: ASSETS.lookbookTwilightOrganza,
    productId: 'zar-004',
  },
];

const CATEGORIES: EditorialCategory[] = ['All', 'Craft Chronicle', 'Lookbook', 'Material Study'];

export function JournalPage() {
  usePageMeta(
    'Lookbook & Journal',
    'Seasonal fashion lookbook, saree draping inspiration, and curated handloom edits from ZARIYA.'
  );

  const [selectedCategory, setSelectedCategory] = useState<EditorialCategory>('All');
  const [selectedSlug, setSelectedSlug] = useState<string>(JOURNAL_ENTRIES[1].slug);
  const [activePlateId, setActivePlateId] = useState<string>(LOOKBOOK_GALLERY[0].id);
  const readingAnchorRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const filteredEntries = useMemo(() => {
    if (selectedCategory === 'All') return JOURNAL_ENTRIES;
    return JOURNAL_ENTRIES.filter((entry) => entry.category === selectedCategory);
  }, [selectedCategory]);

  const activeEntry =
    filteredEntries.find((entry) => entry.slug === selectedSlug) ??
    filteredEntries[0] ??
    JOURNAL_ENTRIES[0];

  const activeIndexInFiltered = Math.max(
    0,
    filteredEntries.findIndex((entry) => entry.slug === activeEntry.slug)
  );

  const handleSelectEntry = (slug: string) => {
    setSelectedSlug(slug);
    readingAnchorRef.current?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'nearest',
    });
  };

  const handleCategoryChange = (cat: EditorialCategory) => {
    setSelectedCategory(cat);
    const matching =
      cat === 'All' ? JOURNAL_ENTRIES : JOURNAL_ENTRIES.filter((e) => e.category === cat);
    if (matching.length > 0 && !matching.some((e) => e.slug === selectedSlug)) {
      setSelectedSlug(matching[0].slug);
    }
  };

  const handleStepDispatch = (delta: number) => {
    if (filteredEntries.length === 0) return;
    const nextIdx =
      (activeIndexInFiltered + delta + filteredEntries.length) % filteredEntries.length;
    handleSelectEntry(filteredEntries[nextIdx].slug);
  };

  const activeHeroProduct = getProductById(activeEntry.featuredProductIds[0]);
  const heroSecondaryImage =
    activeHeroProduct?.images[1] ?? activeHeroProduct?.images[0] ?? activeEntry.coverImage;
  const heroSecondaryAlt = activeHeroProduct
    ? `${activeHeroProduct.name} alternate drape view`
    : activeEntry.title;

  const entryProducts = useMemo(() => {
    const direct = activeEntry.featuredProductIds
      .map((id) => getProductById(id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));

    if (direct.length >= 3) return direct.slice(0, 3);

    const extras = PRODUCTS.filter(
      (p) => !direct.some((d) => d.id === p.id) && (p.isFeatured || p.fabric === 'Tissue Silk')
    );
    return [...direct, ...extras].slice(0, 3);
  }, [activeEntry]);

  const activePlate =
    LOOKBOOK_GALLERY.find((plate) => plate.id === activePlateId) ?? LOOKBOOK_GALLERY[0];
  const activePlateProduct = getProductById(activePlate.productId);

  return (
    <PageShell className="bg-[#F5F3EC]">
      {/* 1. Editorial Lookbook Masthead Hero */}
      <section className="relative overflow-hidden border-b border-[#C3A66B]/35 bg-[#0C2B27] py-12 text-[#F5F3EC] sm:py-16">
        <SafeImage
          src={ASSETS.lookbookPalaceVerandah}
          alt="Jaipur sandstone palace colonnade"
          fallbackTitle="The ZARIYA Lookbook & Journal"
          priority
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#09211E] via-[#0C2B27]/92 to-[#0C2B27]/76"
        />
        <RajasthaniHeroOrnament />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <Breadcrumbs tone="on-dark" items={[{label: 'Home', to: '/'}, {label: 'Lookbook & Journal'}]} />

          <div className="mt-5 sm:mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial Narrative, Numeric Highlights & Filter Strip (below image on mobile, left on desktop) */}
            <div className="order-2 lg:order-1 flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#FFE3A3]">
                  <span aria-hidden="true" className="text-[#C3A66B]">
                    ◆
                  </span>
                  The ZARIYA Journal &amp; Autumn Lookbook
                </p>
                <h1 className="mt-2.5 sm:mt-3.5 font-display text-[32px] font-normal leading-[1.06] text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-[54px] [text-wrap:balance]">
                  Stories Woven in Silk &amp; Stillness.
                </h1>
                <p className="mt-3 sm:mt-4 max-w-xl text-[13px] sm:text-base leading-relaxed text-[#E8E5D9]/85">
                  Field chronicles from the pit looms of Varanasi and Patan, sunlit bridal
                  minimalism photographed across Jaipur courtyards, and quiet material studies on
                  authentic silk-core zari and handspun tissue.
                </p>

                {/* Editorial Dispatch Numeric Grid */}
                <div className="mt-6 grid grid-cols-3 gap-4 border-t border-[#C3A66B]/25 pt-5">
                  <div>
                    <span className="block text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-[#E8E5D9]/60">
                      Dispatches
                    </span>
                    <span className="mt-1 block font-display text-xl sm:text-2xl tabular-nums text-[#FFE3A3]">
                      {JOURNAL_ENTRIES.length} Stories
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-[#E8E5D9]/60">
                      Lookbook
                    </span>
                    <span className="mt-1 block font-display text-xl sm:text-2xl tabular-nums text-[#FFE3A3]">
                      {LOOKBOOK_GALLERY.length} Plates
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-[#E8E5D9]/60">
                      Edition
                    </span>
                    <span className="mt-1 block font-display text-xl sm:text-2xl text-[#FFE3A3]">
                      Autumn 2026
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 sm:mt-7 grid grid-cols-2 sm:inline-flex w-full sm:w-auto items-center gap-1 border border-[#C3A66B]/40 bg-[#123F3A]/90 p-1">
                {CATEGORIES.map((category) => {
                  const isSelected = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => handleCategoryChange(category)}
                      className={`px-3 sm:px-3.5 py-2 text-[11px] sm:text-xs font-medium text-center transition-colors whitespace-nowrap shrink-0 ${
                        isSelected
                          ? 'bg-[#D6B97C] text-[#0C2B27] font-semibold'
                          : 'text-[#E8E5D9]/82 hover:text-[#FFE3A3]'
                      }`}
                    >
                      {category === 'All' ? 'All Stories' : category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Dual Rajasthani Palace Gate Editorial Plates (top on mobile, right on desktop) */}
            <div className="order-1 lg:order-2 lg:col-span-6 flex items-center justify-center lg:justify-end">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeEntry.slug}
                  initial={prefersReduced ? false : {opacity: 0}}
                  animate={{opacity: 1}}
                  exit={prefersReduced ? {opacity: 1} : {opacity: 0}}
                  transition={{duration: 0.22}}
                  className="relative flex items-end justify-center lg:justify-end"
                >
                  <div className="w-[235px] sm:w-[295px] lg:w-[315px] xl:w-[335px] drop-shadow-[0_18px_36px_rgba(0,0,0,0.5)]">
                    <RajasthaniGateCard
                      src={activeEntry.coverImage}
                      alt={activeEntry.title}
                      fallbackTitle={activeEntry.title}
                      priority
                      imageClassName="object-cover object-top"
                      bottomGradientHeight="h-[44%]"
                    >
                      <p className="text-[8.5px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C3A66B] truncate">
                        {activeEntry.kicker}
                      </p>
                      <p className="mt-0.5 font-display text-sm sm:text-base lg:text-lg font-medium leading-snug text-[#FFE3A3] line-clamp-2">
                        {activeEntry.title}
                      </p>
                    </RajasthaniGateCard>
                  </div>

                  <div className="-ml-8 mb-4 w-[122px] sm:-ml-10 sm:mb-6 sm:w-[155px] lg:w-[168px] xl:w-[180px] drop-shadow-[0_14px_28px_rgba(0,0,0,0.55)]">
                    <RajasthaniGateCard
                      src={heroSecondaryImage}
                      alt={heroSecondaryAlt}
                      fallbackTitle={activeHeroProduct?.name ?? activeEntry.title}
                      priority
                      imageClassName="object-cover object-top"
                      showPillarsDetail={false}
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shoppable Saree Editorial Edit — Visual Showcase First */}
      <section ref={readingAnchorRef} className="py-10 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left/Main Visual Saree Feature (8 columns) */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeEntry.slug}
                  initial={prefersReduced ? false : {opacity: 0, y: 6}}
                  animate={{opacity: 1, y: 0}}
                  exit={prefersReduced ? {opacity: 1} : {opacity: 0}}
                  transition={{duration: 0.2}}
                >
                  {/* Crisp Minimal Header */}
                  <div className="flex flex-col justify-between gap-3 border-b border-[#C3A66B]/30 pb-4 sm:flex-row sm:items-end">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9E8249]">
                        Edit {String(activeIndexInFiltered + 1).padStart(2, '0')} · {activeEntry.kicker}
                      </p>
                      <h2 className="mt-1.5 font-display text-2xl font-normal leading-[1.12] text-[#123F3A] sm:text-3xl lg:text-4xl [text-wrap:balance]">
                        {activeEntry.title}
                      </h2>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleStepDispatch(-1)}
                        aria-label="Previous lookbook edit"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#123F3A] hover:text-[#9E8249] transition-colors whitespace-nowrap"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Prev
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStepDispatch(1)}
                        aria-label="Next lookbook edit"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#123F3A] hover:text-[#9E8249] transition-colors whitespace-nowrap"
                      >
                        Next
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Single Concise Caption Line */}
                  <p className="mt-4 max-w-2xl font-display text-lg sm:text-xl italic leading-relaxed text-[#303431]/85">
                    “{activeEntry.pullQuote || activeEntry.excerpt}”
                  </p>

                  {/* Large Visual Saree Portrait + Featured Sarees Showcase */}
                  <div className="mt-6 grid grid-cols-1 items-start gap-6 md:grid-cols-12">
                    <div className="md:col-span-5 mx-auto w-full max-w-[290px] md:max-w-none drop-shadow-[0_14px_26px_rgba(18,63,58,0.18)]">
                      <RajasthaniGateCard
                        src={activeEntry.coverImage}
                        alt={activeEntry.title}
                        fallbackTitle={activeEntry.title}
                        priority
                        imageClassName="object-cover object-top"
                        bottomGradientHeight="h-[38%]"
                      >
                        <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#EAD298] truncate">
                          {activeEntry.kicker}
                        </p>
                      </RajasthaniGateCard>
                    </div>

                    <div className="md:col-span-7">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9E8249]">
                          Featured Sarees
                        </span>
                        <Link
                          to="/shop"
                          className="text-xs font-medium text-[#123F3A] hover:text-[#9E8249] transition-colors whitespace-nowrap"
                        >
                          Shop All →
                        </Link>
                      </div>

                      <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
                        {entryProducts.slice(0, 2).map((product) => (
                          <ProductCard key={product.id} product={product} />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Additional Saree Spotlight Row */}
                  {entryProducts[2] && (
                    <div className="mt-6 border-t border-[#C3A66B]/25 pt-5">
                      <Link
                        to={`/product/${entryProducts[2].slug}`}
                        className="group flex items-center justify-between gap-4 border border-[#C3A66B]/45 bg-[#EFECE1]/75 p-3 sm:p-4 hover:border-[#123F3A] hover:bg-[#E8E5D9] transition-colors"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div className="h-20 w-16 shrink-0 overflow-hidden bg-[#E8E5D9]">
                            <SafeImage
                              src={entryProducts[2].images[0]}
                              alt={entryProducts[2].name}
                              fallbackTitle={entryProducts[2].name}
                              className="h-full w-full object-cover object-top"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9E8249] truncate">
                              {entryProducts[2].collectionName} · {entryProducts[2].fabric}
                            </p>
                            <p className="mt-0.5 font-display text-lg font-medium text-[#123F3A] truncate">
                              {entryProducts[2].name}
                            </p>
                            <p className="mt-0.5 text-xs font-medium tabular-nums text-[#303431]">
                              {formatINR(entryProducts[2].priceINR)}
                            </p>
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1.5 bg-[#123F3A] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E8E5D9] group-hover:bg-[#0C2B27] transition-colors whitespace-nowrap shrink-0">
                          View Saree
                          <ArrowRight className="h-3 w-3" />
                        </span>
                      </Link>
                    </div>
                  )}
                </motion.article>
              </AnimatePresence>
            </div>

            {/* Right Visual Lookbook Selector Rail (4 columns) */}
            <aside className="lg:col-span-4 lg:border-l lg:border-[#303431]/12 lg:pl-7">
              <div className="flex items-center justify-between border-b border-[#303431]/12 pb-3">
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#123F3A]">
                  All Editorial Looks
                </h2>
                <span className="text-xs tabular-nums text-[#9E8249]">
                  {filteredEntries.length} Edits
                </span>
              </div>

              <div className="divide-y divide-[#303431]/10">
                {filteredEntries.map((entry, idx) => {
                  const isActive = entry.slug === activeEntry.slug;
                  return (
                    <button
                      key={entry.slug}
                      type="button"
                      onClick={() => handleSelectEntry(entry.slug)}
                      className={`group flex w-full items-center gap-3.5 py-3 text-left transition-colors ${
                        isActive ? 'opacity-100' : 'opacity-78 hover:opacity-100'
                      }`}
                    >
                      <div className="w-16 shrink-0 drop-shadow-[0_4px_8px_rgba(18,63,58,0.14)]">
                        <RajasthaniGateCard
                          src={entry.coverImage}
                          alt={entry.title}
                          fallbackTitle={entry.title}
                          imageClassName="object-cover object-top"
                          showPillarsDetail={false}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#9E8249] truncate">
                          {String(idx + 1).padStart(2, '0')} · {entry.category}
                        </p>
                        <h3
                          className={`mt-1 font-display text-[17px] leading-snug transition-colors line-clamp-2 ${
                            isActive
                              ? 'text-[#123F3A] underline decoration-[#C3A66B] underline-offset-4'
                              : 'text-[#303431] group-hover:text-[#123F3A]'
                          }`}
                        >
                          {entry.title}
                        </h3>
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 3. Dark Emerald Lookbook Salon — Large Saree Gallery */}
      <section className="bg-[#0C2B27] py-12 text-[#E8E5D9] sm:py-18 lg:py-22">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E8E5D9]/15 pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C3A66B]">
                Autumn 2026 Campaign
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-normal text-[#E8E5D9] sm:text-4xl">
                Signature Saree Lookbook
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#C3A66B] hover:text-[#FFE3A3] transition-colors whitespace-nowrap"
            >
              Shop Complete Catalogue
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Active Large Sculpted Saree Plate (Direct Shop Link) */}
            <div className="lg:col-span-5 mx-auto w-full max-w-[300px] sm:max-w-[350px] lg:max-w-none">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePlate.id}
                  initial={prefersReduced ? false : {opacity: 0, scale: 0.985}}
                  animate={{opacity: 1, scale: 1}}
                  exit={prefersReduced ? {opacity: 1} : {opacity: 0, scale: 0.985}}
                  transition={{duration: 0.24}}
                  className="drop-shadow-[0_18px_36px_rgba(0,0,0,0.48)]"
                >
                  <Link
                    to={activePlateProduct ? `/product/${activePlateProduct.slug}` : '/shop'}
                    className="group block focus-visible:outline-none"
                  >
                    <RajasthaniGateCard
                      src={activePlate.image}
                      alt={activePlate.title}
                      fallbackTitle={activePlate.title}
                      imageClassName="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      bottomGradientHeight="h-[42%]"
                    >
                      <p className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#EAD298] tabular-nums truncate">
                        {activePlate.plateCode} ·{' '}
                        {activePlateProduct ? formatINR(activePlateProduct.priceINR) : activePlate.setting}
                      </p>
                      <p className="mt-0.5 font-display text-base sm:text-xl text-[#F5F3EC] group-hover:text-[#FFE3A3] transition-colors truncate">
                        {activePlateProduct?.name ?? activePlate.title}
                      </p>
                    </RajasthaniGateCard>
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Interactive 6-Saree Visual Plate Showcase */}
            <div className="flex flex-col gap-5 lg:col-span-7">
              <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4">
                {LOOKBOOK_GALLERY.map((plate) => {
                  const isSelected = plate.id === activePlate.id;
                  const plateProduct = getProductById(plate.productId);
                  return (
                    <button
                      key={plate.id}
                      type="button"
                      onClick={() => setActivePlateId(plate.id)}
                      className={`group text-left transition-all duration-300 focus-visible:outline-none ${
                        isSelected ? '-translate-y-1 opacity-100' : 'opacity-80 hover:opacity-100'
                      }`}
                    >
                      <div
                        className={`relative aspect-[3/4] w-full overflow-hidden border transition-colors bg-[#123F3A] ${
                          isSelected
                            ? 'border-[#FFE3A3] shadow-[0_12px_24px_rgba(0,0,0,0.42)]'
                            : 'border-[#C3A66B]/30 group-hover:border-[#C3A66B]/75'
                        }`}
                      >
                        <SafeImage
                          src={plate.image}
                          alt={plate.title}
                          fallbackTitle={plate.title}
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.05]"
                        />
                      </div>
                      <div className="mt-2 flex items-baseline justify-between gap-2">
                        <p
                          className={`font-display text-sm sm:text-base font-medium leading-tight truncate ${
                            isSelected ? 'text-[#FFE3A3]' : 'text-[#E8E5D9]'
                          }`}
                        >
                          {plate.title}
                        </p>
                        {plateProduct && (
                          <span className="shrink-0 text-[11px] tabular-nums text-[#C3A66B]">
                            {formatINR(plateProduct.priceINR)}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {activePlateProduct && (
                <div className="flex items-center justify-between gap-4 border-t border-[#C3A66B]/25 pt-4">
                  <div className="min-w-0">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#C3A66B] truncate">
                      {activePlate.plateCode} · {activePlateProduct.collectionName}
                    </p>
                    <p className="mt-0.5 font-display text-lg sm:text-xl text-[#F5F3EC] truncate">
                      {activePlateProduct.name}
                    </p>
                  </div>
                  <Link
                    to={`/product/${activePlateProduct.slug}`}
                    className="inline-flex items-center gap-2 bg-[#D6B97C] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0C2B27] hover:bg-[#F5F3EC] transition-colors whitespace-nowrap shrink-0"
                  >
                    Shop Saree
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
