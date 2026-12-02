import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {ArrowRight} from 'lucide-react';
import {ASSETS, getProductById} from '../data/catalog';
import {FadeInSection, PageShell, usePageMeta} from '../components/MotionPrimitives';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {SafeImage} from '../components/SafeImage';
import {ProductCard} from '../components/ProductCard';
import {RajasthaniGateCard, RajasthaniHeroOrnament} from '../components/RajasthaniGateCard';

interface WeavingCapital {
  id: string;
  tabLabel: string;
  region: string;
  title: string;
  shortLine: string;
  loomHours: string;
  image: string;
  imageAlt: string;
  isPortrait: boolean;
  link: string;
  linkLabel: string;
  featuredProductIds: string[];
}

const WEAVING_CAPITALS: WeavingCapital[] = [
  {
    id: 'varanasi',
    tabLabel: '01 · Varanasi',
    region: 'Madanpura, Varanasi',
    title: 'Kadwa Pit-Loom Banarasi',
    shortLine: 'Two-weaver tilli brocade with snag-free reverse zari on pure Katan silk.',
    loomHours: '240–320 Loom Hours',
    image: ASSETS.craftspersonBanarasi,
    imageAlt:
      'Master Banarasi karigar weaving deep peacock teal Katan silk and antique gold zari on a Madanpura wooden pit loom',
    isPortrait: true,
    link: '/collections/banarasi-silk',
    linkLabel: 'All Banarasi Sarees',
    featuredProductIds: ['zar-001', 'zar-028'],
  },
  {
    id: 'kanchipuram',
    tabLabel: '02 · Kanchipuram',
    region: 'Kanchipuram, Tamil Nadu',
    title: 'Three-Shuttle Korvai Silk',
    shortLine: 'High-twist three-ply mulberry silk interlocked with temple-gold borders.',
    loomHours: '280–360 Loom Hours',
    image: ASSETS.craftspersonKanchipuram,
    imageAlt:
      'Kanchipuram master weaver interlocking sindoori crimson body with temple-gold border on a teakwood handloom',
    isPortrait: true,
    link: '/collections/kanjivaram-silk',
    linkLabel: 'All Kanjivaram Sarees',
    featuredProductIds: ['zar-002', 'zar-014'],
  },
  {
    id: 'patan',
    tabLabel: '03 · Patan',
    region: 'Patan, Gujarat',
    title: 'Double-Ikat Patola',
    shortLine: 'Warp and weft hand-resist dyed for razor-sharp reversible navratna symmetry.',
    loomHours: '320–420 Loom Hours',
    image: ASSETS.detailPatolaPallu,
    imageAlt:
      'Macro view of authentic Patan Patola double-ikat navratna geometric silk weave in heirloom jewel tones',
    isPortrait: false,
    link: '/collections/patola-silk',
    linkLabel: 'All Patola Sarees',
    featuredProductIds: ['zar-017', 'zar-021'],
  },
  {
    id: 'chanderi',
    tabLabel: '04 · Chanderi',
    region: 'Chanderi, Madhya Pradesh',
    title: 'Translucent Silk-Cotton',
    shortLine: 'Unbleached silk warp woven with handspun cotton and needle-inserted coin butis.',
    loomHours: '120–160 Loom Hours',
    image: ASSETS.detailChanderiPallu,
    imageAlt:
      'Close-up textile detail of pearl-ivory Chanderi silk-cotton saree with antique brass coin butis and sage selvedge',
    isPortrait: false,
    link: '/collections/chanderi-sarees',
    linkLabel: 'All Chanderi Sarees',
    featuredProductIds: ['zar-003', 'zar-011'],
  },
  {
    id: 'yeola',
    tabLabel: '05 · Yeola & Bhagalpur',
    region: 'Maharashtra & Bihar',
    title: 'Tapestry Paithani & Tussar',
    shortLine: 'Hand-counted peacock muniya pallus alongside earthy handspun wild tussar silk.',
    loomHours: '180–360 Loom Hours',
    image: ASSETS.detailPaithaniPallu,
    imageAlt:
      'Detailed weave of Yeola Paithani peacock-teal silk and antique gold tapestry pallu',
    isPortrait: false,
    link: '/collections/handloom-collection',
    linkLabel: 'All Handloom Sarees',
    featuredProductIds: ['zar-005', 'zar-013'],
  },
  {
    id: 'jaipur',
    tabLabel: '06 · Phulia & Jaipur',
    region: 'Bengal & Jaipur Karkhana',
    title: 'Jamdani & Botanical Zardozi',
    shortLine: 'Floating bamboo-spool Jamdani motifs and sheer kora organza stitched on wood addas.',
    loomHours: '140–210 Loom Hours',
    image: ASSETS.craftspersonZardozi,
    imageAlt:
      'Artisan hands working delicate antique brass zardozi embroidery over translucent sage silk organza on a wooden adda frame',
    isPortrait: true,
    link: '/collections/organza-sarees',
    linkLabel: 'All Organza & Jamdani',
    featuredProductIds: ['zar-004', 'zar-018'],
  },
];

const CRAFT_SPECIMENS = [
  {
    step: '01 · Pure Silk & Zari',
    title: 'Silk-Core Brass Thread',
    image: ASSETS.zariMacro,
    alt: 'Macro close-up of antique burnished brass zari woven over deep peacock teal silk',
  },
  {
    step: '02 · Three-Shuttle Lock',
    title: 'Korvai Temple Border',
    image: ASSETS.detailCrimsonPallu,
    alt: 'Detail of three-shuttle Kanjivaram crimson and gold temple korvai border',
  },
  {
    step: '03 · Handwoven Sheen',
    title: 'Champagne Tissue Pallu',
    image: ASSETS.detailChampagnePallu,
    alt: 'Close-up shimmer of ZARIYA champagne gold handwoven tissue silk pallu',
  },
  {
    step: '04 · Fine Extra-Weft',
    title: 'Chanderi Ashrafi Butis',
    image: ASSETS.detailChanderiPallu,
    alt: 'Close-up of pearl-ivory Chanderi silk-cotton coin motifs',
  },
];

const HERITAGE_HIGHLIGHT_IDS = ['zar-005', 'zar-026', 'zar-025', 'zar-022'];

export function HeritagePage() {
  usePageMeta(
    'Our Heritage',
    'Discover the master handlooms, pure silk weaves, and heirloom sarees behind ZARIYA.'
  );

  const [activeCapitalIdx, setActiveCapitalIdx] = useState(0);
  const prefersReduced = useReducedMotion();
  const activeCapital = WEAVING_CAPITALS[activeCapitalIdx];

  const capitalProducts = activeCapital.featuredProductIds
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const heritageHighlights = HERITAGE_HIGHLIGHT_IDS.map((id) => getProductById(id)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  return (
    <PageShell className="bg-[#F5F3EC]">
      {/* 1. Living Handloom Heritage Hero */}
      <section className="relative overflow-hidden border-b border-[#C3A66B]/35 bg-[#0C2B27] py-12 text-[#E8E5D9] sm:py-16">
        <SafeImage
          src={ASSETS.heroCourtyard4k}
          alt="Sunlit Rajasthani sandstone palace colonnade and carved arches"
          fallbackTitle="ZARIYA Royal Heritage"
          priority
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-22"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#09211E] via-[#0C2B27]/90 to-[#0C2B27]/76"
        />
        <RajasthaniHeroOrnament />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <Breadcrumbs tone="on-dark" items={[{label: 'Home', to: '/'}, {label: 'Our Heritage'}]} />

          <div className="mt-5 sm:mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <p className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#FFE3A3]">
                <span aria-hidden="true" className="text-[#C3A66B]">
                  ◆
                </span>
                Living Handloom Heritage
              </p>
              <h1 className="mt-2.5 sm:mt-4 font-display text-[30px] font-normal leading-[1.08] text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-[52px] [text-wrap:balance]">
                Ancestral Looms, Woven Today.
              </h1>
              <p className="mt-3 sm:mt-4 max-w-xl text-[13px] sm:text-base leading-relaxed text-[#E8E5D9]/85">
                Every ZARIYA saree traces directly to third-generation master karigars across
                Varanasi, Kanchipuram, Patan, Chanderi, Yeola, and Jaipur—honouring unhurried
                pit-loom craft, pure mulberry silk, and soft-burnished antique zari.
              </p>

              {/* Craft Provenance Metrics */}
              <div className="mt-6 grid grid-cols-3 gap-4 border-t border-[#C3A66B]/25 pt-5">
                <div>
                  <span className="block text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-[#E8E5D9]/60">
                    Craft Guilds
                  </span>
                  <span className="mt-1 block font-display text-xl sm:text-2xl tabular-nums text-[#FFE3A3]">
                    6 Capitals
                  </span>
                </div>
                <div>
                  <span className="block text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-[#E8E5D9]/60">
                    Loom Time
                  </span>
                  <span className="mt-1 block font-display text-xl sm:text-2xl tabular-nums text-[#FFE3A3]">
                    240–420 Hrs
                  </span>
                </div>
                <div>
                  <span className="block text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-[#E8E5D9]/60">
                    Authenticity
                  </span>
                  <span className="mt-1 block font-display text-xl sm:text-2xl tabular-nums text-[#FFE3A3]">
                    100% Pure Silk
                  </span>
                </div>
              </div>

              <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 bg-[#D6B97C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0C2B27] hover:bg-[#F5F3EC] transition-colors whitespace-nowrap"
                >
                  Explore Our Sarees
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/collections"
                  className="inline-flex items-center gap-2 border border-[#C3A66B]/55 px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#FFE3A3] hover:border-[#FFE3A3] hover:text-white transition-colors whitespace-nowrap"
                >
                  12 Craft Houses
                </Link>
              </div>
            </div>

            {/* Right Layered Rajasthani Palace Gate Weaver & Saree Portraits (top on mobile, right on desktop) */}
            <div className="order-1 lg:order-2 lg:col-span-6 flex items-center justify-center lg:justify-end">
              <div className="relative flex items-end justify-center lg:justify-end">
                <div className="w-[235px] sm:w-[295px] lg:w-[315px] xl:w-[335px] drop-shadow-[0_18px_36px_rgba(0,0,0,0.5)]">
                  <RajasthaniGateCard
                    src={ASSETS.craftspersonBanarasi}
                    alt="Master handloom karigar weaving peacock silk and antique gold zari on an ancestral pit loom"
                    fallbackTitle="Master Handloom Lineage"
                    priority
                    imageClassName="object-cover object-top"
                    bottomGradientHeight="h-[44%]"
                  >
                    <p className="text-[8.5px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C3A66B] truncate">
                      Madanpura Pit Loom
                    </p>
                    <h2 className="mt-0.5 font-display text-sm sm:text-base lg:text-lg font-medium leading-snug text-[#FFE3A3] truncate">
                      Third-Generation Craft
                    </h2>
                  </RajasthaniGateCard>
                </div>

                <div className="-ml-8 mb-4 w-[122px] sm:-ml-10 sm:mb-6 sm:w-[155px] lg:w-[168px] xl:w-[180px] drop-shadow-[0_14px_28px_rgba(0,0,0,0.55)]">
                  <RajasthaniGateCard
                    src={ASSETS.lookbookPalaceVerandah}
                    alt="Mayur Peacock Katan Banarasi Silk Saree draped in palace arches"
                    fallbackTitle="Mayur Peacock Katan"
                    priority
                    imageClassName="object-cover object-top"
                    showPillarsDetail={false}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Six Weaving Capitals — Saree Showcase by Origin */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#303431]/12 pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E8249]">
                Provenance by Origin
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-normal text-[#123F3A] sm:text-4xl">
                Six Weaving Capitals
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Regional Weaving Capitals"
              className="grid grid-cols-2 sm:grid-cols-3 lg:inline-flex w-full lg:w-auto items-center gap-1 border border-[#303431]/15 bg-[#E8E5D9]/60 p-1"
            >
              {WEAVING_CAPITALS.map((capital, idx) => {
                const isSelected = activeCapitalIdx === idx;
                return (
                  <button
                    key={capital.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCapitalIdx(idx)}
                    className={`px-2.5 sm:px-3 py-2 text-[11px] sm:text-xs font-medium text-center transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#123F3A] text-[#E8E5D9]'
                        : 'text-[#303431]/75 hover:text-[#123F3A]'
                    }`}
                  >
                    {capital.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCapital.id}
              initial={prefersReduced ? false : {opacity: 0, y: 8}}
              animate={{opacity: 1, y: 0}}
              exit={prefersReduced ? {opacity: 1} : {opacity: 0}}
              transition={{duration: 0.2}}
              className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10"
            >
              {/* Left Loom Portrait */}
              <div className="lg:col-span-5 mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:max-w-none drop-shadow-[0_14px_26px_rgba(18,63,58,0.18)]">
                <RajasthaniGateCard
                  src={activeCapital.image}
                  alt={activeCapital.imageAlt}
                  fallbackTitle={activeCapital.title}
                  imageClassName={`object-cover ${
                    activeCapital.isPortrait ? 'object-top' : 'object-center'
                  }`}
                  bottomGradientHeight="h-[40%]"
                >
                  <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#EAD298] tabular-nums truncate">
                    {activeCapital.loomHours}
                  </p>
                  <p className="mt-0.5 font-display text-sm sm:text-base italic text-[#F5F3EC] truncate">
                    {activeCapital.region}
                  </p>
                </RajasthaniGateCard>
              </div>

              {/* Right Crisp Header + 2 Shoppable Sarees from this Weaving Capital */}
              <div className="lg:col-span-7">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E8249]">
                      {activeCapital.region}
                    </p>
                    <h3 className="mt-1 font-display text-2xl sm:text-3xl font-normal text-[#123F3A]">
                      {activeCapital.title}
                    </h3>
                    <p className="mt-1.5 max-w-xl text-sm text-[#303431]/78">
                      {activeCapital.shortLine}
                    </p>
                  </div>
                  <Link
                    to={activeCapital.link}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#123F3A] hover:text-[#9E8249] transition-colors whitespace-nowrap shrink-0"
                  >
                    {activeCapital.linkLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="mt-5 sm:mt-6 grid grid-cols-2 gap-3.5 sm:gap-5">
                  {capitalProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 3. Visual Weave & Zari Detail Gallery */}
      <section className="border-y border-[#303431]/12 bg-[#E8E5D9]/55 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E8249]">
                Materiality
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-normal text-[#123F3A] sm:text-4xl">
                Pure Silk &amp; Tested Zari
              </h2>
            </div>
          </div>

          <div className="mt-7 sm:mt-9 grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4">
            {CRAFT_SPECIMENS.map((item, idx) => (
              <FadeInSection
                key={item.step}
                delay={idx * 0.04}
                className="border border-[#C3A66B]/35 bg-[#F5F3EC] p-2 sm:p-2.5"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#E8E5D9]">
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="pt-2.5 px-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9E8249] truncate">
                    {item.step}
                  </p>
                  <h3 className="mt-0.5 font-display text-base sm:text-lg font-medium text-[#123F3A] truncate">
                    {item.title}
                  </h3>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Highlighted Handloom Heirloom Sarees */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#303431]/12 pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E8249]">
                Heirloom Sarees
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-normal text-[#123F3A] sm:text-4xl">
                Woven to Endure
              </h2>
            </div>

            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#123F3A] hover:text-[#9E8249] transition-colors whitespace-nowrap shrink-0"
            >
              Shop All Sarees
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4">
            {heritageHighlights.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
