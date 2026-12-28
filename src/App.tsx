import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Copy,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';

const HERO_IMAGE = '/src/assets/images/hero_twilight_estate_1798469061566.jpg';
const WHY_INVEST_IMAGE = '/src/assets/images/why_invest_tower_1798469065789.jpg';

const PHONE_DISPLAY = '+91 91276-55555';
const PHONE_TEL = 'tel:+919127655555';
const WHATSAPP_NUMBER = '919127655555';

interface MarketMetric {
  label: string;
  value: string;
}

interface PrimeMarket {
  id: string;
  selectLabel: string;
  tag: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  metrics: [MarketMetric, MarketMetric];
  bullets: [string, string];
  dossierSummary: string;
  dossierHighlights: string[];
  inventoryTypes: { label: string; detail: string }[];
}

interface AdvisoryService {
  number: string;
  category: string;
  title: string;
  description: string;
  bullets: [string, string, string];
  idealFor: string;
}

interface DistinctionPoint {
  number: string;
  title: string;
  description: string;
}

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  outcome: string;
}

interface ConsultationForm {
  fullName: string;
  phone: string;
  email: string;
  market: string;
  focus: string;
  budget: string;
  notes: string;
}

const HERO_PILLARS = [
  {
    number: '01',
    kicker: 'CROSS-MARKET REACH',
    title: '4 Prime Corridors',
    detail: 'Bahadurgarh, Gurgaon, Dwarka Exp. & Faridabad',
  },
  {
    number: '02',
    kicker: 'LEGAL DILIGENCE',
    title: 'RERA Vetted',
    detail: 'Verified titles, escrow & developer track records',
  },
  {
    number: '03',
    kicker: 'COMMERCIAL & LUXURY',
    title: 'Retail & Studios',
    detail: 'Harmony Heights shops, serviced studios & homes',
  },
  {
    number: '04',
    kicker: 'PRIORITY INVENTORY',
    title: 'Off-Market Access',
    detail: 'Pre-launch anchor pricing & private resales',
  },
];

const PRIME_MARKETS: PrimeMarket[] = [
  {
    id: 'bahadurgarh',
    selectLabel: 'Bahadurgarh (Sector 37, HL City)',
    tag: 'FEATURED • HL CITY • SECTOR 37, BAHADURGARH',
    title: 'Bahadurgarh (Featured)',
    subtitle: 'Harmony Heights | HL City, Sector 37, Bahadurgarh',
    image: '/src/assets/images/market_bahadurgarh_1798469063633.jpg',
    imageAlt: 'Harmony Heights commercial retail podium and serviced studios along a tree-lined avenue in Sector 37, Bahadurgarh',
    metrics: [
      { label: 'FEATURED PROJECT', value: 'Harmony Heights' },
      { label: 'ASSET MIX', value: 'Shops & Studios' },
    ],
    bullets: [
      '3-Side Open • Highway Visibility • 24-Metre Wide Road',
      'Opposite Upcoming Football Stadium; Near Proposed 500-Bed Hospital, Premium Shops & Luxury Serviced Studios',
    ],
    dossierSummary:
      'Flagship commercial and hospitality-grade studio address inside HL City, Sector 37, positioned to capture institutional medical, sporting, and highway-corridor footfall at West NCR entry pricing.',
    dossierHighlights: [
      'Three-side open corner frontage maximising natural daylight and retail signage visibility',
      'Direct access along a 24-metre wide sector road connecting smoothly to the national highway',
      'Walkable catchment anchored by the upcoming Football Stadium and proposed 500-bed hospital',
      'Dual-asset strategy pairing high-street ground retail with lock-and-leave serviced studios',
    ],
    inventoryTypes: [
      { label: 'High-Street Retail', detail: 'Ground & first-floor flagship showrooms and café suites' },
      { label: 'Luxury Serviced Studios', detail: 'Managed hospitality suites tailored for corporate & NRI yield' },
      { label: 'Anchor Corner Units', detail: 'High-visibility frontage blocks with structured leasing outlook' },
    ],
  },
  {
    id: 'gurgaon',
    selectLabel: 'Gurgaon (Golf Course Rd / DLF Phase V)',
    tag: 'GOLF COURSE ROAD • DLF PHASE V • GOLF COURSE EXT.',
    title: 'Gurgaon',
    subtitle: 'Trophy Golf-Front Sky Residences & Commercial Hubs',
    image: '/src/assets/images/market_gurgaon_1798469065050.jpg',
    imageAlt: 'Ultra-luxury golf-front high-rise residences overlooking manicured green fairways in Gurgaon',
    metrics: [
      { label: 'TYPICAL TICKET', value: '₹6.5 Cr – ₹45 Cr+' },
      { label: '5-YR GROWTH FOCUS', value: '12%–16% p.a.' },
    ],
    bullets: [
      'Private access to off-market DLF Golf-Course residences & trophy penthouses',
      'Pre-launch allocations along Golf Course Extension & prime NCR hubs',
    ],
    dossierSummary:
      'India’s premier institutional luxury corridor where scarcity-backed golf-front inventory, Grade-A commercial towers, and global-standard club ecosystems sustain long-term capital preservation.',
    dossierHighlights: [
      'Quiet seller mandates across DLF Phase V and Golf Course Road towers',
      'Early stack reservations in low-density developments along Golf Course Extension',
      'Comparative psf benchmarking against recent registered transfer deeds',
      'Complete legal chain verification, NOC review, and registry coordination',
    ],
    inventoryTypes: [
      { label: 'Trophy Penthouses', detail: 'Full-floor duplexes overlooking championship golf greens' },
      { label: 'Sky Condominiums', detail: '4 & 5 BHK ultra-luxury residences with private elevator foyers' },
      { label: 'Grade-A Commercial', detail: 'Pre-leased corporate floors and high-street anchor retail' },
    ],
  },
  {
    id: 'dwarka-expressway',
    selectLabel: 'Dwarka Expressway (Sector 113 & NH-48)',
    tag: 'SECTOR 113 • DIPLOMATIC ENCLAVE • NH-48 CORRIDOR',
    title: 'Dwarka Expressway',
    subtitle: 'High-Growth NCR Gateway & Mixed-Use Developments',
    image: '/src/assets/images/market_dwarka_1798469065459.jpg',
    imageAlt: 'Sleek mixed-use luxury towers and illuminated retail boulevard along Dwarka Expressway at dusk',
    metrics: [
      { label: 'TYPICAL TICKET', value: '₹3.5 Cr – ₹18 Cr+' },
      { label: 'CONNECTIVITY', value: '1.5 Mins to IGI T3' },
    ],
    bullets: [
      'High-visibility retail boulevards & premium serviced commercial suites',
      'Luxury high-rise residences adjacent to upcoming Diplomatic Enclave II',
    ],
    dossierSummary:
      'NCR’s fastest-maturing infrastructure axis bridging Delhi’s Diplomatic Enclave II, Yashobhoomi Convention Centre, and IGI Terminal 3 with modern high-rise living and destination retail.',
    dossierHighlights: [
      'Immediate proximity to IGI Airport Terminal 3, Aerocity, and Diplomatic Enclave II',
      'High-street retail corridors benefiting from dense affluent residential delivery',
      'Day-zero allocations across RERA-registered Grade-A national developers',
      'Strong medium-term appreciation catalyst backed by expressway commissioning',
    ],
    inventoryTypes: [
      { label: 'Retail Boulevards', detail: 'Double-height luxury storefronts and F&B terraces' },
      { label: 'Serviced Commercial Suites', detail: 'Executive studios suited for aviation and diplomatic tenants' },
      { label: 'Gateway High-Rises', detail: 'Corner park-facing residences near the Delhi-Gurgaon border' },
    ],
  },
  {
    id: 'faridabad',
    selectLabel: 'Faridabad (Surajkund / Greater Faridabad)',
    tag: 'SURAJKUND • GREENFIELDS • GREATER FARIDABAD',
    title: 'Faridabad',
    subtitle: 'Green-Belt Independent Estates & Value-Growth Floors',
    image: '/src/assets/images/market_faridabad_1798469065868.jpg',
    imageAlt: 'Low-density independent luxury sandstone and teak estate nestled along green-belt gardens in Surajkund, Faridabad',
    metrics: [
      { label: 'TYPICAL TICKET', value: '₹2.8 Cr – ₹18 Cr' },
      { label: 'VALUE ADVANTAGE', value: 'South NCR Gateway' },
    ],
    bullets: [
      'Low-density independent kothis & Aravalli-fringe boutique estates near Surajkund',
      'High-appreciation plotted & luxury builder-floor corridors in Greater Faridabad',
    ],
    dossierSummary:
      'A serene South NCR residential enclave offering expansive land ownership, Aravalli green-belt air quality, and compelling entry valuations relative to neighboring South Delhi and Gurgaon.',
    dossierHighlights: [
      'Curated independent bungalows overlooking protected green corridors near Surajkund',
      'Low-density gated plotted developments with clear freehold conveyancing',
      'Boutique stilt+4 builder floors designed for multi-generational family living',
      'Rapid infrastructure connectivity to South Delhi, Noida, and Jewar corridor',
    ],
    inventoryTypes: [
      { label: 'Independent Estates', detail: 'Custom kothis and Aravalli-fringe landscaped villas' },
      { label: 'Luxury Builder Floors', detail: 'Spacious freehold floors with private lift & reserved parking' },
      { label: 'Gated Residential Plots', detail: 'Prime corner land parcels inside mature townships' },
    ],
  },
];

const ADVISORY_SERVICES: AdvisoryService[] = [
  {
    number: '01.',
    category: 'PRIVATE MANDATES & PRIMARY HOMES',
    title: 'Luxury Residential Buying',
    description:
      "Bespoke acquisition of penthouses, golf-course condominiums, and independent estates tailored to your family's privacy, architectural taste, and school/club proximity.",
    bullets: [
      'Curated shortlists including quiet off-market seller mandates',
      'Independent structural, Vastu, and legal title diligence',
      'Discreet negotiation and end-to-end registration coordination',
    ],
    idealFor: 'End-user families & business principals',
  },
  {
    number: '02.',
    category: 'COMMERCIAL & CROSS-BORDER STRUCTURING',
    title: 'High-Yield NRI & Smart Investments',
    description:
      'Data-backed residential, high-street retail, and serviced studio allocations across Bahadurgarh & NCR engineered for steady rental cash flow and long-term appreciation.',
    bullets: [
      'FEMA, NRE/NRO repatriation, and RERA escrow guidance',
      'Yield-vs-appreciation modeling across Bahadurgarh & NCR corridors',
      'Remote virtual inspections, PoA execution, and banking liaison',
    ],
    idealFor: 'NRIs, global founders & family offices',
  },
  {
    number: '03.',
    category: 'PRIORITY INVENTORY & ANCHOR PRICING',
    title: 'Pre-Launch & Builder Deals',
    description:
      'Early-access allocation to marquee Grade-A developer launches prior to public price revisions, securing preferred floor stacks, views, and flexible payment schedules.',
    bullets: [
      'Priority unit selection at Day-Zero anchor pricing',
      'Developer financial health, RERA escrow & delivery audit',
      'Structured exit-timing benchmarks ahead of possession',
    ],
    idealFor: 'Growth-oriented investors & portfolio upgraders',
  },
  {
    number: '04.',
    category: 'ASSET STEWARDSHIP & EXIT EXECUTION',
    title: 'Portfolio Management',
    description:
      'Ongoing lifecycle management for multi-city real estate holdings—from corporate leasing and tenant curation to timely capital rotation into higher-performing micro-markets.',
    bullets: [
      'Annual mark-to-market valuation & rental yield reviews',
      'Corporate/retail tenant sourcing & lease renewals',
      'Strategic exit planning and 54/54EC capital-gains reinvestment',
    ],
    idealFor: 'Multi-property owners & institutional families',
  },
];

const DISTINCTION_POINTS: DistinctionPoint[] = [
  {
    number: '01.',
    title: 'Developer-Agnostic Counsel',
    description:
      'Mandates are structured around your return horizon, liquidity window, and risk profile—never tied to pushing a single builder’s slow-moving inventory.',
  },
  {
    number: '02.',
    title: 'Regulatory & Title Rigor',
    description:
      'Every commercial and luxury shortlist undergoes RERA escrow verification, chain-of-title checks, encumbrance scrutiny, and developer delivery benchmarking.',
  },
  {
    number: '03.',
    title: 'Cross-Corridor Intelligence',
    description:
      'Direct ground-level pricing visibility across Bahadurgarh, Gurgaon, Dwarka Expressway, and Faridabad enables sharper comparative entry valuation.',
  },
  {
    number: '04.',
    title: 'Single-Point Discretion',
    description:
      'Senior partners oversee acquisition, legal coordination, financing liaison, and post-possession leasing privately under strict confidentiality.',
  },
];

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      '“Their team bypassed generic broker pitches entirely. They benchmarked three competing golf-front towers against recent registered deeds, flagged a cleaner floor stack off-market, and managed every clause through closing without noise.”',
    name: 'Vikramaditya & Meera Kapoor',
    role: 'Managing Partner, Private Equity · New Delhi',
    outcome: 'Acquired ₹19.5 Cr Gurgaon residence at 8% below asking',
  },
  {
    quote:
      '“From Singapore, evaluating commercial retail and serviced studios in Sector 37, Bahadurgarh felt daunting. Avenue Star Realty ran full legal diligence, virtual site walkthroughs, and modelled conservative rental cash flows before we committed.”',
    name: 'Dr. Ananya Deshmukh',
    role: 'Principal Consultant · Singapore & NCR',
    outcome: 'HL City commercial & studio allocation targeting 7.4% net yield',
  },
];

const MARKET_OPTIONS = [
  'Bahadurgarh (Sector 37, HL City)',
  'Gurgaon (Golf Course Rd / DLF Phase V)',
  'Dwarka Expressway (Sector 113 & NH-48)',
  'Faridabad (Surajkund / Greater Faridabad)',
  'Multi-Corridor Portfolio Advisory',
];

const FOCUS_OPTIONS = [
  'Luxury Residential Buying',
  'High-Yield NRI & Smart Investments',
  'Pre-Launch & Builder Deals',
  'Portfolio Management',
  'Harmony Heights — Retail Shops & Studios',
];

const BUDGET_OPTIONS = [
  '₹1 Cr – ₹3 Cr',
  '₹3 Cr – ₹7 Cr',
  '₹7 Cr – ₹15 Cr',
  '₹15 Cr – ₹30 Cr',
  '₹30 Cr+',
];

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  label: string;
}

function ResilientImage({ src, alt, className = '', label }: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#072719] via-[#0C3623] to-[#041A10] text-[#C5A059] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-8 h-8 mb-3 opacity-80" aria-hidden="true" />
        <span className="font-serif text-lg tracking-wide text-white">{label}</span>
        <span className="mt-1 text-xs uppercase tracking-[0.18em] text-[#C5A059]/90">
          Avenue Star Realty
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <span
        className={`inline-flex items-center justify-center border border-[#C5A059] font-serif font-semibold tracking-[0.12em] text-[#C5A059] ${
          compact ? 'w-8 h-8 text-xs' : 'w-9 h-9 text-xs'
        }`}
        aria-hidden="true"
      >
        ASR
      </span>
      <span
        className={`font-serif font-medium tracking-[0.18em] text-white uppercase ${
          compact ? 'text-sm sm:text-base' : 'text-sm sm:text-base lg:text-[17px]'
        }`}
      >
        Avenue Star Realty
      </span>
    </span>
  );
}

function buildWhatsAppMessage(form: ConsultationForm): string {
  const lines = [
    'Hello Avenue Star Realty Advisory Desk,',
    '',
    'I would like to request a confidential private consultation.',
    '',
    `Full Name: ${form.fullName.trim()}`,
    `WhatsApp / Phone: ${form.phone.trim()}`,
  ];
  if (form.email.trim()) {
    lines.push(`Email: ${form.email.trim()}`);
  }
  lines.push(`Target Market: ${form.market}`);
  lines.push(`Advisory Focus: ${form.focus}`);
  lines.push(`Indicative Budget: ${form.budget}`);
  if (form.notes.trim()) {
    lines.push(`Preferences / Timeline: ${form.notes.trim()}`);
  }
  return lines.join('\n');
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMarket, setActiveMarket] = useState<PrimeMarket | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof ConsultationForm, string>>>({});
  const [form, setForm] = useState<ConsultationForm>({
    fullName: '',
    phone: '',
    email: '',
    market: MARKET_OPTIONS[0],
    focus: FOCUS_OPTIONS[0],
    budget: BUDGET_OPTIONS[2],
    notes: '',
  });

  const modalCloseRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveMarket(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (activeMarket) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => modalCloseRef.current?.focus(), 20);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeMarket]);

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const prefillConsultation = (updates: Partial<ConsultationForm>) => {
    setSubmittedMessage(null);
    setCopiedBrief(false);
    setForm((prev) => ({ ...prev, ...updates }));
    setActiveMarket(null);
    scrollToSection('contact');
  };

  const handleFieldChange = (field: keyof ConsultationForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errors: Partial<Record<keyof ConsultationForm, string>> = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 8) {
      errors.phone = 'Please provide a valid WhatsApp or phone number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setCopiedBrief(false);
    setSubmittedMessage(buildWhatsAppMessage(form));
  };

  const handleCopyBrief = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = submittedMessage;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2500);
    }
  };

  const whatsappUrl = submittedMessage
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(submittedMessage)}`
    : `https://wa.me/${WHATSAPP_NUMBER}`;

  return (
    <div className="min-h-screen bg-[#041A10] text-[#072719] flex flex-col">
      {/* Sticky Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#041A10]/95 backdrop-blur-md border-b border-[#C5A059]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-[68px] sm:h-[72px] flex items-center justify-between gap-4 sm:gap-6">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setMobileMenuOpen(false);
            }}
            className="focus-visible:outline-offset-4 whitespace-nowrap shrink-0"
            aria-label="Avenue Star Realty Home"
          >
            <BrandMark compact />
          </a>

          <nav
            className="hidden lg:flex items-center gap-8 text-[11px] font-medium tracking-[0.2em] uppercase text-white/85"
            aria-label="Primary navigation"
          >
            <a
              href="#prime-markets"
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#C5A059] hover:text-[#D9B978] transition-colors duration-200"
            >
              Prime Markets
            </a>
            <a
              href="#advisory"
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#C5A059] hover:text-[#D9B978] transition-colors duration-200"
            >
              Advisory
            </a>
            <a
              href="#why-us"
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#C5A059] hover:text-[#D9B978] transition-colors duration-200"
            >
              Why Us
            </a>
            <a
              href="#contact"
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#C5A059] hover:text-[#D9B978] transition-colors duration-200"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="hidden sm:inline-flex items-center justify-center bg-[#C5A059] hover:bg-[#D9B978] text-[#072719] font-semibold text-[11px] tracking-[0.16em] uppercase px-5 py-3 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book Private Consultation
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-[#C5A059]/40 text-[#C5A059] hover:border-[#C5A059] transition-colors cursor-pointer"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#041A10] border-t border-[#C5A059]/25 px-5 py-6">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {[
                { label: 'Prime Markets', href: '#prime-markets' },
                { label: 'Advisory', href: '#advisory' },
                { label: 'Why Us', href: '#why-us' },
                { label: 'Contact', href: '#contact' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 text-xs font-medium tracking-[0.2em] uppercase text-white/90 hover:text-[#C5A059] border-b border-white/10 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-5 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="w-full py-3.5 px-5 bg-[#C5A059] text-[#072719] font-semibold text-xs tracking-[0.16em] uppercase cursor-pointer"
                >
                  Book Private Consultation
                </button>
                <a
                  href={PHONE_TEL}
                  className="w-full py-3.5 px-5 bg-[#16A34A] text-white font-semibold text-xs tracking-[0.16em] uppercase inline-flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  Call Direct Desk
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="bg-[#041A10] text-white">
          {/* Full-Bleed Architectural Twilight Banner */}
          <div className="relative overflow-hidden border-b border-[#C5A059]/25">
            <ResilientImage
              src={HERO_IMAGE}
              alt="Ultra-luxury architectural twilight residence with illuminated glass terraces and reflecting infinity pool"
              label="Avenue Star Realty Flagship Residences"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#041A10]/95 via-[#041A10]/85 to-[#041A10]/65"
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-24 lg:py-32">
              <div className="flex flex-col items-start text-left max-w-3xl">
                <p className="text-[11px] sm:text-xs font-semibold tracking-[0.26em] uppercase text-[#C5A059] mb-4 sm:mb-5">
                  LUXURY • LIFETIME • LEGACY
                </p>

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif leading-tight font-medium tracking-[-0.015em] text-white">
                  Curating Luxury Homes &amp; Smart Real Estate Investments
                </h1>

                <p className="mt-3 sm:mt-5 text-sm sm:text-base md:text-lg leading-relaxed text-[#F5F4EF]/90 max-w-2xl">
                  Building Tomorrow, Today • Bahadurgarh &amp; NCR Commercial &amp; Luxury Spaces
                </p>

                <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-start gap-3">
                  <a
                    href={PHONE_TEL}
                    className="inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#12843C] text-white font-semibold text-[11px] sm:text-xs tracking-[0.14em] sm:tracking-[0.16em] uppercase px-5 sm:px-6 py-3 sm:py-3.5 transition-colors duration-200 whitespace-nowrap shrink-0"
                  >
                    <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                    <span>Call Direct Desk</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => scrollToSection('prime-markets')}
                    className="inline-flex items-center justify-center gap-1.5 sm:gap-2 border border-[#C5A059] bg-[#041A10]/45 backdrop-blur-[2px] text-[#D9B978] hover:bg-[#C5A059] hover:text-[#041A10] font-semibold text-[11px] sm:text-xs tracking-[0.14em] sm:tracking-[0.16em] uppercase px-5 sm:px-6 py-3 sm:py-3.5 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Explore Prime Markets</span>
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Item Compact 2x2 Stats Grid Below Banner */}
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
            <div className="grid grid-cols-2 gap-4 sm:gap-x-10 sm:gap-y-7">
              {HERO_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="border-b border-[#C5A059]/20 pb-4 sm:pb-6 flex flex-col gap-1 sm:gap-1.5 text-left"
                >
                  <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] sm:tracking-[0.2em] uppercase text-[#C5A059] tabular-nums leading-snug">
                    {pillar.number} • {pillar.kicker}
                  </p>
                  <h2 className="font-serif text-lg sm:text-2xl md:text-[26px] font-medium text-white tracking-[-0.01em] leading-snug">
                    {pillar.title}
                  </h2>
                  <p className="text-xs sm:text-sm md:text-[15px] leading-relaxed text-[#E7E3D7]/80">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Prime Markets */}
        <section
          id="prime-markets"
          className="bg-[#F5F4EF] text-[#072719] py-10 px-4 sm:py-16 lg:py-24 sm:px-8"
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 pb-6 sm:pb-12 border-b border-[#072719]/12">
              <div className="max-w-xl">
                <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#8B6D2E] mb-2 sm:mb-3">
                  CURATED JURISDICTIONS
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#072719] tracking-[-0.015em] leading-[1.1]">
                  Prime Markets
                </h2>
              </div>
              <p className="text-sm sm:text-[15px] md:text-base leading-relaxed text-[#32463C] max-w-xl">
                Focused advisory featuring Harmony Heights in Bahadurgarh alongside high-growth NCR
                commercial and luxury corridors—selected for visibility, livability, and capital
                liquidity.
              </p>
            </div>

            <div className="mt-6 md:mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
              {PRIME_MARKETS.map((market) => (
                <article
                  key={market.id}
                  className="group bg-white border border-[#072719]/10 luxury-card-shadow flex flex-col h-full overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="overflow-hidden bg-[#072719]">
                    <ResilientImage
                      src={market.image}
                      alt={market.imageAlt}
                      label={market.title}
                      className="w-full h-44 md:h-auto md:aspect-[4/3] object-cover block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="p-4 sm:p-6 md:p-8 flex flex-col flex-1">
                    <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] uppercase text-[#8B6D2E]">
                      {market.tag}
                    </p>

                    <h3 className="mt-2 font-serif text-2xl md:text-[32px] font-medium text-[#072719] tracking-[-0.01em] leading-tight">
                      {market.title}
                    </h3>

                    <p className="mt-1.5 text-xs sm:text-sm md:text-[15px] font-medium text-[#3D5247]">
                      {market.subtitle}
                    </p>

                    {/* 2-Column Metrics Box */}
                    <div className="mt-4 md:mt-6 grid grid-cols-2 border border-[#072719]/10 bg-[#F5F4EF]/85">
                      {market.metrics.map((metric, idx) => (
                        <div
                          key={metric.label}
                          className={`p-3 md:p-4 ${
                            idx === 0 ? 'border-r border-[#072719]/10' : ''
                          }`}
                        >
                          <p className="text-[9px] sm:text-[10px] font-semibold tracking-[0.14em] sm:tracking-[0.18em] uppercase text-[#8B6D2E]">
                            {metric.label}
                          </p>
                          <p className="mt-1 font-serif text-sm sm:text-lg md:text-[19px] font-medium text-[#072719] tabular-nums leading-snug">
                            {metric.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* 2 Bullet Points */}
                    <ul className="mt-4 md:mt-6 space-y-2 md:space-y-2.5 text-xs sm:text-sm leading-relaxed text-[#32463C]">
                      {market.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5 md:gap-3">
                          <span
                            className="mt-1.5 md:mt-2 w-1.5 h-1.5 rotate-45 bg-[#C5A059] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-5 md:pt-8">
                      <button
                        type="button"
                        onClick={() => setActiveMarket(market)}
                        className="w-full inline-flex items-center justify-center gap-2 bg-[#072719] hover:bg-[#0D3C27] text-white font-semibold text-[11px] sm:text-xs tracking-[0.16em] sm:tracking-[0.18em] uppercase py-3 md:py-4 px-5 md:px-6 transition-colors duration-200 cursor-pointer"
                      >
                        <span>Explore Properties</span>
                        <ArrowUpRight className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Advisory Services */}
        <section
          id="advisory"
          className="bg-[#F5F4EF] text-[#072719] py-10 px-4 sm:py-16 lg:py-24 sm:px-8 border-t border-[#072719]/10"
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 pb-6 sm:pb-12 border-b border-[#072719]/12">
              <div className="max-w-xl">
                <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#8B6D2E] mb-2 sm:mb-3">
                  PRIVATE CLIENT PRACTICE
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#072719] tracking-[-0.015em] leading-[1.1]">
                  Advisory Services
                </h2>
              </div>
              <p className="text-sm sm:text-[15px] md:text-base leading-relaxed text-[#32463C] max-w-xl">
                Structured acquisition, pre-launch allocation, and cross-border portfolio stewardship
                tailored for discerning homeowners and global investors.
              </p>
            </div>

            <div className="mt-6 md:mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
              {ADVISORY_SERVICES.map((service) => (
                <article
                  key={service.number}
                  className="bg-white border border-[#072719]/10 luxury-card-shadow p-5 sm:p-7 md:p-10 flex flex-col h-full min-w-0"
                >
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <span className="font-serif text-xl md:text-2xl font-medium text-[#C5A059] tabular-nums">
                      {service.number}
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] sm:tracking-[0.2em] uppercase text-[#8B6D2E] leading-snug">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="mt-2.5 md:mt-4 font-serif text-2xl md:text-[30px] font-medium text-[#072719] tracking-[-0.01em] leading-snug">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 md:mt-4 text-sm md:text-[15px] leading-relaxed text-[#32463C]">
                    {service.description}
                  </p>

                  <ul className="mt-4 md:mt-6 space-y-2 md:space-y-2.5 text-sm leading-relaxed text-[#32463C]">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 md:gap-3">
                        <span
                          className="mt-2 w-1.5 h-1.5 rotate-45 bg-[#C5A059] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-5 md:pt-8 border-t border-[#072719]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 md:gap-4">
                    <p className="text-xs leading-relaxed text-[#46594F]">
                      <span className="font-semibold text-[#072719]">Ideal for:</span>{' '}
                      {service.idealFor}
                    </p>

                    <button
                      type="button"
                      onClick={() => prefillConsultation({ focus: service.title })}
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#072719] hover:text-[#8B6D2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
                    >
                      <span>Discuss Mandate</span>
                      <ArrowRight className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Why Invest With Avenue Star Realty */}
        <section
          id="why-us"
          className="bg-[#041A10] text-white py-10 px-4 sm:py-16 lg:py-24 sm:px-8"
        >
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl pb-6 sm:pb-12">
              <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#C5A059] mb-2 sm:mb-3">
                ADVISORY DISTINCTION
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-white tracking-[-0.015em] leading-[1.1]">
                Why Invest With Avenue Star Realty
              </h2>
            </div>

            {/* Gold-Bordered Horizontal Feature Box */}
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch border border-[#C5A059]/50 bg-[#072417] overflow-hidden">
              <div className="lg:col-span-5 bg-[#02110A]">
                <ResilientImage
                  src={WHY_INVEST_IMAGE}
                  alt="Iconic champagne-limestone and bronze glass luxury high-rise framed against dark evergreens at twilight"
                  label="Avenue Star Realty"
                  className="w-full h-48 sm:h-64 lg:h-full lg:min-h-[380px] object-cover block"
                />
              </div>
              <div className="lg:col-span-7 p-5 sm:p-10 lg:p-14 flex flex-col justify-center">
                <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C5A059]">
                  COMMERCIAL &amp; LUXURY REAL ESTATE ADVISORY
                </p>
                <h3 className="mt-2.5 sm:mt-4 font-serif text-2xl sm:text-3xl lg:text-[38px] font-medium text-white leading-[1.15] tracking-[-0.01em]">
                  Avenue Star Realty — Building Tomorrow, Today
                </h3>
                <p className="mt-3.5 sm:mt-6 text-sm sm:text-base lg:text-[17px] leading-[1.65] text-[#EDE9DF]/88 font-serif italic">
                  “Real estate acquisitions at the commercial and luxury tier demand more than
                  property tours. Every mandate at our advisory desk begins with micro-market price
                  benchmarking, legal title scrutiny, and clear exit liquidity planning.”
                </p>
                <div className="mt-5 sm:mt-8 pt-4 sm:pt-6 border-t border-[#C5A059]/25 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10px] sm:text-[11px] font-medium tracking-[0.16em] uppercase text-[#C5A059]/90">
                  <span>RERA Verified</span>
                  <span aria-hidden="true">•</span>
                  <span>Title Diligence</span>
                  <span aria-hidden="true">•</span>
                  <span>Exit Liquidity Planning</span>
                </div>
              </div>
            </div>

            {/* 2x2 Gold-Bordered Distinction Boxes (2x2 on Mobile & Desktop) */}
            <div className="mt-6 sm:mt-10 grid grid-cols-2 gap-3 sm:gap-6 lg:gap-8">
              {DISTINCTION_POINTS.map((point) => (
                <div
                  key={point.number}
                  className="border border-[#C5A059]/40 bg-[#072417]/75 p-4 sm:p-7 lg:p-9"
                >
                  <p className="font-serif text-base sm:text-xl text-[#C5A059] tabular-nums">
                    {point.number}
                  </p>
                  <h3 className="mt-1 sm:mt-2 font-serif text-base sm:text-2xl lg:text-[26px] font-medium text-white tracking-[-0.01em] leading-snug">
                    {point.title}
                  </h3>
                  <p className="mt-2 sm:mt-3 text-[11px] sm:text-sm lg:text-[15px] leading-relaxed text-[#E7E3D7]/80">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Client Mandates & Outcomes */}
            <div className="mt-10 pt-8 sm:mt-16 sm:pt-12 border-t border-[#C5A059]/25">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 mb-5 sm:mb-9">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#C5A059]">
                    CLIENT MANDATES &amp; OUTCOMES
                  </p>
                </div>
                <p className="text-[10px] sm:text-xs tracking-[0.12em] uppercase text-[#E7E3D7]/65">
                  Selected Private Client Acquisitions
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:gap-8">
                {TESTIMONIALS.map((item) => (
                  <blockquote
                    key={item.name}
                    className="border border-[#C5A059]/45 bg-[#072417]/75 p-3.5 sm:p-8 lg:p-10 flex flex-col h-full min-w-0"
                  >
                    <p className="text-[9px] sm:text-[11px] font-semibold tracking-[0.08em] sm:tracking-[0.14em] uppercase text-[#D9B978] border-b border-[#C5A059]/30 pb-2.5 sm:pb-4 tabular-nums leading-snug">
                      {item.outcome}
                    </p>
                    <p className="mt-3 sm:mt-6 font-serif text-xs sm:text-lg lg:text-[19px] leading-[1.5] sm:leading-[1.6] text-white/95 flex-1">
                      {item.quote}
                    </p>
                    <footer className="mt-3.5 sm:mt-8 pt-2.5 sm:pt-5 border-t border-white/10">
                      <p className="font-serif text-sm sm:text-xl font-medium text-white leading-snug">
                        {item.name}
                      </p>
                      <p className="mt-0.5 sm:mt-1 text-[10px] sm:text-xs tracking-[0.04em] sm:tracking-[0.06em] text-[#C5A059] leading-snug">
                        {item.role}
                      </p>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section: Book Private Consultation */}
        <section
          id="contact"
          className="bg-[#F5F4EF] text-[#072719] py-10 px-4 sm:py-16 lg:py-24 sm:px-8"
        >
          <div className="max-w-4xl mx-auto">
            <div className="text-left sm:text-center max-w-2xl sm:mx-auto">
              <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#8B6D2E] mb-2 sm:mb-3">
                DIRECT ADVISORY DESK
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#072719] tracking-[-0.015em] leading-[1.1]">
                Book Private Consultation
              </h2>
              <p className="mt-3 sm:mt-4 text-sm sm:text-[15px] md:text-base leading-relaxed text-[#32463C]">
                Share your mandate below to initiate a confidential one-on-one session directly with
                our advisory desk on WhatsApp ({PHONE_DISPLAY}).
              </p>
            </div>

            <div className="mt-6 sm:mt-10 bg-white border border-[#072719]/10 luxury-shadow p-5 sm:p-10 lg:p-12">
              {submittedMessage ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-4 border-b border-[#072719]/10 pb-6">
                    <span className="inline-flex items-center justify-center w-10 h-10 bg-[#16A34A]/10 text-[#16A34A] shrink-0">
                      <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#072719]">
                        Confidential Brief Ready for WhatsApp
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#32463C]">
                        Your formatted mandate has been prepared below. Launch WhatsApp directly to
                        connect with our desk at <span className="font-semibold tabular-nums">{PHONE_DISPLAY}</span>.
                      </p>
                    </div>
                  </div>

                  <pre className="bg-[#F5F4EF] border border-[#072719]/10 p-5 text-xs sm:text-sm font-sans leading-relaxed text-[#072719] whitespace-pre-wrap break-words">
                    {submittedMessage}
                  </pre>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2.5 bg-[#16A34A] hover:bg-[#12843C] text-white font-semibold text-xs tracking-[0.16em] uppercase py-4 px-6 transition-colors duration-200"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Open WhatsApp Advisory Desk</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center justify-center gap-2 border border-[#072719]/25 hover:border-[#072719] text-[#072719] font-semibold text-xs tracking-[0.16em] uppercase py-4 px-6 transition-colors duration-200 cursor-pointer"
                    >
                      {copiedBrief ? (
                        <>
                          <Check className="w-4 h-4 text-[#16A34A]" aria-hidden="true" />
                          <span>Brief Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>Copy Brief</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="pt-2 text-center">
                    <button
                      type="button"
                      onClick={() => setSubmittedMessage(null)}
                      className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8B6D2E] hover:text-[#072719] underline underline-offset-4 transition-colors cursor-pointer"
                    >
                      Edit Mandate Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-3 sm:space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] uppercase text-[#072719] mb-1 sm:mb-2"
                      >
                        Full Name <span className="text-[#8B6D2E]">*</span>
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => handleFieldChange('fullName', e.target.value)}
                        placeholder="Aarav Mehta"
                        className={`w-full bg-[#F5F4EF]/65 border px-3.5 sm:px-4 py-2.5 sm:py-3.5 text-sm text-[#072719] placeholder:text-[#5B6D63]/70 focus:bg-white focus:border-[#C5A059] focus:outline-none transition-colors ${
                          formErrors.fullName ? 'border-red-700' : 'border-[#072719]/15'
                        }`}
                      />
                      {formErrors.fullName && (
                        <p className="mt-1 text-xs text-red-700 font-medium">
                          {formErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] uppercase text-[#072719] mb-1 sm:mb-2"
                      >
                        WhatsApp / Phone <span className="text-[#8B6D2E]">*</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className={`w-full bg-[#F5F4EF]/65 border px-3.5 sm:px-4 py-2.5 sm:py-3.5 text-sm text-[#072719] placeholder:text-[#5B6D63]/70 tabular-nums focus:bg-white focus:border-[#C5A059] focus:outline-none transition-colors ${
                          formErrors.phone ? 'border-red-700' : 'border-[#072719]/15'
                        }`}
                      />
                      {formErrors.phone && (
                        <p className="mt-1 text-xs text-red-700 font-medium">
                          {formErrors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] uppercase text-[#072719] mb-1 sm:mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        placeholder="name@company.com"
                        className={`w-full bg-[#F5F4EF]/65 border px-3.5 sm:px-4 py-2.5 sm:py-3.5 text-sm text-[#072719] placeholder:text-[#5B6D63]/70 focus:bg-white focus:border-[#C5A059] focus:outline-none transition-colors ${
                          formErrors.email ? 'border-red-700' : 'border-[#072719]/15'
                        }`}
                      />
                      {formErrors.email && (
                        <p className="mt-1 text-xs text-red-700 font-medium">
                          {formErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="market"
                        className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] uppercase text-[#072719] mb-1 sm:mb-2"
                      >
                        Target Market
                      </label>
                      <select
                        id="market"
                        value={form.market}
                        onChange={(e) => handleFieldChange('market', e.target.value)}
                        className="w-full bg-[#F5F4EF]/65 border border-[#072719]/15 px-3.5 sm:px-4 py-2.5 sm:py-3.5 text-sm text-[#072719] focus:bg-white focus:border-[#C5A059] focus:outline-none transition-colors cursor-pointer"
                      >
                        {MARKET_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="focus"
                        className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] uppercase text-[#072719] mb-1 sm:mb-2"
                      >
                        Advisory Focus
                      </label>
                      <select
                        id="focus"
                        value={form.focus}
                        onChange={(e) => handleFieldChange('focus', e.target.value)}
                        className="w-full bg-[#F5F4EF]/65 border border-[#072719]/15 px-3.5 sm:px-4 py-2.5 sm:py-3.5 text-sm text-[#072719] focus:bg-white focus:border-[#C5A059] focus:outline-none transition-colors cursor-pointer"
                      >
                        {FOCUS_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="budget"
                        className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] uppercase text-[#072719] mb-1 sm:mb-2"
                      >
                        Indicative Budget
                      </label>
                      <select
                        id="budget"
                        value={form.budget}
                        onChange={(e) => handleFieldChange('budget', e.target.value)}
                        className="w-full bg-[#F5F4EF]/65 border border-[#072719]/15 px-3.5 sm:px-4 py-2.5 sm:py-3.5 text-sm text-[#072719] tabular-nums focus:bg-white focus:border-[#C5A059] focus:outline-none transition-colors cursor-pointer"
                      >
                        {BUDGET_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="notes"
                      className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] uppercase text-[#072719] mb-1 sm:mb-2"
                    >
                      Property Preferences or Timeline
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) => handleFieldChange('notes', e.target.value)}
                      placeholder="Specify preferred floor stack, corner retail frontage, studio yield expectations, or desired possession horizon..."
                      className="w-full bg-[#F5F4EF]/65 border border-[#072719]/15 px-3.5 sm:px-4 py-2.5 sm:py-3 text-sm text-[#072719] placeholder:text-[#5B6D63]/70 focus:bg-white focus:border-[#C5A059] focus:outline-none transition-colors resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 bg-[#16A34A] hover:bg-[#12843C] hover:-translate-y-0.5 hover:shadow-lg text-white font-semibold text-xs sm:text-sm tracking-wider uppercase py-3.5 sm:py-4 px-6 sm:px-8 transition-all duration-200 whitespace-nowrap cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Send Mandate on WhatsApp</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>

                  <p className="text-center text-[11px] sm:text-xs text-[#46594F]">
                    All inquiries are handled directly by senior advisors under strict client
                    confidentiality.
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#041A10] text-white border-t border-[#C5A059]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
            {/* Column 1 */}
            <div className="md:col-span-5">
              <BrandMark />
              <p className="mt-3.5 sm:mt-5 text-[11px] font-semibold tracking-[0.26em] uppercase text-[#C5A059]">
                BUILDING TOMORROW, TODAY
              </p>
              <p className="mt-2 sm:mt-3 text-xs sm:text-sm leading-relaxed text-[#E7E3D7]/80 max-w-sm">
                Bahadurgarh • Gurgaon • Dwarka Expressway • Faridabad
              </p>
            </div>

            {/* Column 2 */}
            <div className="md:col-span-4">
              <h3 className="text-[11px] font-sans font-semibold tracking-[0.22em] uppercase text-[#C5A059] mb-3 sm:mb-5">
                Navigation
              </h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 md:block md:space-y-3 text-xs sm:text-sm text-[#E7E3D7]/85">
                <li>
                  <a href="#prime-markets" className="hover:text-[#D9B978] transition-colors">
                    Prime Markets
                  </a>
                </li>
                <li>
                  <a href="#advisory" className="hover:text-[#D9B978] transition-colors">
                    Advisory Services
                  </a>
                </li>
                <li>
                  <a href="#why-us" className="hover:text-[#D9B978] transition-colors">
                    Why Invest With Avenue Star Realty
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#D9B978] transition-colors">
                    Private Consultation
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3 */}
            <div className="md:col-span-3">
              <h3 className="text-[11px] font-sans font-semibold tracking-[0.22em] uppercase text-[#C5A059] mb-2.5 sm:mb-5">
                Private Advisory Desk
              </h3>
              <div className="flex flex-wrap items-center justify-between gap-4 md:block">
                <a
                  href={PHONE_TEL}
                  className="block font-serif text-xl sm:text-2xl font-medium text-white hover:text-[#D9B978] transition-colors tabular-nums"
                >
                  {PHONE_DISPLAY}
                </a>
                <div className="md:mt-5">
                  <a
                    href={PHONE_TEL}
                    className="inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#12843C] text-white font-semibold text-[11px] sm:text-xs tracking-[0.16em] uppercase px-5 sm:px-6 py-3 sm:py-3.5 transition-colors duration-200 whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                    <span>Call Direct Desk</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#C5A059]/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-5 sm:py-6 flex flex-col md:flex-row items-center justify-between gap-2 sm:gap-3 text-[11px] sm:text-xs text-[#E7E3D7]/70 text-center md:text-left">
            <p>© 2026 Avenue Star Realty. All rights reserved.</p>
            <p className="text-[#C5A059]/90 font-medium">Designed by Prince Kumar</p>
            <p>Commercial &amp; Luxury Real Estate Advisory • Strictly Confidential.</p>
          </div>
        </div>
      </footer>

      {/* Market Dossier Modal */}
      {activeMarket && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#041A10]/80 backdrop-blur-sm p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="market-dossier-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveMarket(null);
          }}
        >
          <div className="relative bg-white text-[#072719] w-full max-w-3xl max-h-[90vh] overflow-y-auto border border-[#C5A059]/50 luxury-shadow">
            <button
              ref={modalCloseRef}
              type="button"
              onClick={() => setActiveMarket(null)}
              aria-label="Close corridor dossier"
              className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 bg-[#072719]/90 text-white hover:bg-[#C5A059] hover:text-[#072719] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="bg-[#072719]">
              <ResilientImage
                src={activeMarket.image}
                alt={activeMarket.imageAlt}
                label={activeMarket.title}
                className="w-full h-56 sm:h-72 object-cover block"
              />
            </div>

            <div className="p-7 sm:p-10">
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#8B6D2E]">
                {activeMarket.tag}
              </p>
              <h3
                id="market-dossier-title"
                className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#072719]"
              >
                {activeMarket.title}
              </h3>
              <p className="mt-2 text-sm font-medium text-[#3D5247]">{activeMarket.subtitle}</p>

              <p className="mt-5 text-[15px] leading-relaxed text-[#32463C]">
                {activeMarket.dossierSummary}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 border border-[#072719]/10 bg-[#F5F4EF]">
                {activeMarket.metrics.map((metric, idx) => (
                  <div
                    key={metric.label}
                    className={`p-4 ${
                      idx === 0
                        ? 'border-b sm:border-b-0 sm:border-r border-[#072719]/10'
                        : ''
                    }`}
                  >
                    <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#8B6D2E]">
                      {metric.label}
                    </p>
                    <p className="mt-1 font-serif text-xl font-medium text-[#072719] tabular-nums">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <h4 className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-[#8B6D2E] mb-3">
                  Representative Asset Categories
                </h4>
                <div className="divide-y divide-[#072719]/10 border-y border-[#072719]/10">
                  {activeMarket.inventoryTypes.map((inv) => (
                    <div
                      key={inv.label}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6"
                    >
                      <span className="font-serif text-lg font-medium text-[#072719] shrink-0">
                        {inv.label}
                      </span>
                      <span className="text-sm text-[#3D5247] sm:text-right">{inv.detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7">
                <h4 className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-[#8B6D2E] mb-3">
                  Key Corridor Highlights
                </h4>
                <ul className="space-y-2.5 text-sm leading-relaxed text-[#32463C]">
                  {activeMarket.dossierHighlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-3">
                      <span
                        className="mt-2 w-1.5 h-1.5 rotate-45 bg-[#C5A059] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() =>
                    prefillConsultation({
                      market: activeMarket.selectLabel,
                      focus:
                        activeMarket.id === 'bahadurgarh'
                          ? 'Harmony Heights — Retail Shops & Studios'
                          : 'Luxury Residential Buying',
                    })
                  }
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#072719] hover:bg-[#0D3C27] text-white font-semibold text-xs tracking-[0.18em] uppercase py-4 px-6 transition-colors duration-200 cursor-pointer"
                >
                  <span>Request Corridor Brief</span>
                  <ArrowRight className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                </button>
                <a
                  href={PHONE_TEL}
                  className="inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#12843C] text-white font-semibold text-xs tracking-[0.16em] uppercase py-4 px-6 transition-colors duration-200 whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call Desk</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
