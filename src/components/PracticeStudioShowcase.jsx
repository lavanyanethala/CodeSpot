import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Code2,
  Eye,
  Layers,
  LayoutGrid,
  Minus,
  Monitor,
  Pause,
  Play,
  Plus,
  Smartphone,
  Sparkles,
  Tablet,
  Upload
} from 'lucide-react';
import { FRONTEND_TEMPLATES } from '../data/frontendTemplatesData';
import CodeSpotLogo from './CodeSpotLogo';

import waveCoralImg from '../assets/showcase/wave-coral.jpg';
import bentoTabletEmeraldImg from '../assets/showcase/bento-tablet-emerald.jpg';
import mosaicUiImg from '../assets/showcase/mosaic-ui.jpg';

import pinAgencyCoralImg from '../assets/showcase/pin-agency-coral.jpg';
import pinAiSaasImg from '../assets/showcase/pin-ai-saas.jpg';
import pinDarkFintechImg from '../assets/showcase/pin-dark-fintech.jpg';
import pin3dAudioImg from '../assets/showcase/pin-3d-audio.jpg';
import pinArchSwissImg from '../assets/showcase/pin-arch-swiss.jpg';
import pinPastelAnalyticsImg from '../assets/showcase/pin-pastel-analytics.jpg';
import pinBotanicalHotelImg from '../assets/showcase/pin-botanical-hotel.jpg';
import pinDevPortfolioImg from '../assets/showcase/pin-dev-portfolio.jpg';
import pinEvMobilityImg from '../assets/showcase/pin-ev-mobility.jpg';

import webFurnitureStoreImg from '../assets/showcase/web-furniture-store.svg';
import webMusicPlayerImg from '../assets/showcase/web-music-player.svg';
import webCryptoExchangeImg from '../assets/showcase/web-crypto-exchange.svg';
import webRealestateUiImg from '../assets/showcase/web-realestate-ui.svg';
import webCoffeeEditorialImg from '../assets/showcase/web-coffee-editorial.svg';
import webDesignSystemImg from '../assets/showcase/web-design-system.svg';

import htmlTablesCardImg from '../assets/showcase/html-tables-card.svg';
import htmlFormsCardImg from '../assets/showcase/html-forms-card.svg';
import cssFlexboxCardImg from '../assets/showcase/css-flexbox-card.svg';
import cssGridCardImg from '../assets/showcase/css-grid-card.svg';
import cssModalCardImg from '../assets/showcase/css-modal-card.svg';
import bsHeroCardImg from '../assets/showcase/bs-hero-card.svg';
import bsColumnsCardImg from '../assets/showcase/bs-columns-card.svg';

const HERO_TUNNEL_PANELS = [
  {
    key: 'pin-agency-coral',
    templateId: 'html-table-basic',
    label: 'HTML Table Basic',
    tag: 'HTML',
    img: pinAgencyCoralImg
  },
  {
    key: 'pin-dark-fintech',
    templateId: 'html-table-medium',
    label: 'Table Colspan',
    tag: 'HTML',
    img: pinDarkFintechImg
  },
  {
    key: 'web-furniture-store',
    templateId: 'html-table-hard',
    label: 'Sprint Matrix',
    tag: 'HTML',
    img: webFurnitureStoreImg
  },
  {
    key: 'pin-3d-audio',
    templateId: 'css-transform-hard',
    label: '3D Isometric',
    tag: 'TRANSFORM',
    img: pin3dAudioImg
  },
  {
    key: 'pin-ai-saas',
    templateId: 'css-flex-hard',
    label: 'Split Dashboard',
    tag: 'FLEX',
    img: pinAiSaasImg
  },
  {
    key: 'web-music-player',
    templateId: 'css-flex-basic',
    label: 'Flex Navbar',
    tag: 'CSS FLEX',
    img: webMusicPlayerImg
  },
  {
    key: 'pin-dev-portfolio',
    templateId: 'css-flex-medium',
    label: 'Flex Cards',
    tag: 'FLEX',
    img: pinDevPortfolioImg
  },
  {
    key: 'pin-pastel-analytics',
    templateId: 'bs-grid-medium',
    label: 'Bootstrap KPI',
    tag: 'BS GRID',
    img: pinPastelAnalyticsImg
  },
  {
    key: 'web-realestate-ui',
    templateId: 'bs-grid-basic',
    label: '12-Col Cards',
    tag: 'BS GRID',
    img: webRealestateUiImg
  },
  {
    key: 'pin-ev-mobility',
    templateId: 'css-transform-medium',
    label: 'Skew & Pivot',
    tag: 'TRANSFORM',
    img: pinEvMobilityImg
  },
  {
    key: 'web-crypto-exchange',
    templateId: 'css-transform-basic',
    label: 'Centered Stage',
    tag: 'TRANSFORM',
    img: webCryptoExchangeImg
  },
  {
    key: 'pin-botanical-hotel',
    templateId: 'html-form-basic',
    label: 'HTML Form Basic',
    tag: 'FORM',
    img: pinBotanicalHotelImg
  },
  {
    key: 'pin-arch-swiss',
    templateId: 'bs-grid-hard',
    label: 'Nested BS Grid',
    tag: 'BS GRID',
    img: pinArchSwissImg
  },
  {
    key: 'web-coffee-editorial',
    templateId: 'html-form-medium',
    label: 'Survey Form',
    tag: 'FORM',
    img: webCoffeeEditorialImg
  },
  {
    key: 'mosaic-ui',
    templateId: 'html-form-hard',
    label: 'Fieldset Form',
    tag: 'FORM',
    img: mosaicUiImg
  },
  {
    key: 'web-design-system',
    templateId: 'custom-builder',
    label: 'Custom Upload',
    tag: 'STUDIO',
    img: webDesignSystemImg
  }
];

const FAQ_ITEMS = [
  {
    question: 'How do challenges work in the CodeSpot Workspace?',
    answer:
      'Every challenge shows the errorless Target Design on top-left and your live Practice View below it, paired with starter code on the right. Compare the two views, fix the highlighted mistakes in the editor, and click Run & Verify to pass every rule.'
  },
  {
    question: 'How do editor mistake highlights and AI Assistance help?',
    answer:
      'Inside the right-side Code Editor, CodeSpot highlights faulty line numbers and displays clickable Tag, CSS Property, Attribute, and Class pills while keeping the Practice View clean. Open AI Assistance anytime for line-by-line explanations of what mismatches the Target Design.'
  },
  {
    question: 'What is the difference between Home and Challenges?',
    answer:
      'Home gives a quick walkthrough of CodeSpot tracks and core tools, while Challenges lets you search, filter by HTML, CSS, Bootstrap, or Custom templates, check solved status, and open any exercise.'
  },
  {
    question: 'How does the Custom Template Builder handle uploaded screenshots or code?',
    answer:
      'Open the upload modal from any Upload button, attach a UI screenshot or HTML/CSS file, and CodeSpot generates target reference markup, broken starter practice code, and rule checks inside the Custom track.'
  },
  {
    question: 'Are my drafts and completion progress saved automatically?',
    answer:
      'Yes. Your code edits save automatically as drafts per template, and verified completions, solved counts, accuracy percentage, and custom uploads persist across reloads.'
  }
];

const STACK_SHOWCASE_CARDS = [
  {
    id: 'html',
    title: 'HTML',
    pill: 'Markup',
    tilt: 'lg:-rotate-6 lg:translate-y-3',
    circleBg: 'bg-[#FFF1EE] ring-[#FFF7F5]',
    darkCircleBg: 'bg-[#FF6B4A]/15 ring-[#FF6B4A]/10',
    catalogCat: 'HTML'
  },
  {
    id: 'css',
    title: 'CSS',
    pill: 'Styling',
    tilt: 'lg:rotate-3 lg:translate-y-7',
    circleBg: 'bg-[#EEF2FF] ring-[#F5F7FF]',
    darkCircleBg: 'bg-[#3B66FF]/15 ring-[#3B66FF]/10',
    catalogCat: 'CSS'
  },
  {
    id: 'bootstrap',
    title: 'Bootstrap',
    pill: 'UI Grid',
    tilt: 'lg:-rotate-3 lg:-translate-y-2',
    circleBg: 'bg-[#F3EFFE] ring-[#FAF8FF]',
    darkCircleBg: 'bg-[#7952B3]/20 ring-[#7952B3]/10',
    catalogCat: 'BOOTSTRAP'
  },
  {
    id: 'javascript',
    title: 'JavaScript',
    pill: 'Logic',
    tilt: 'lg:rotate-4 lg:translate-y-4',
    circleBg: 'bg-[#FEF9C3] ring-[#FEFCE8]',
    darkCircleBg: 'bg-amber-400/15 ring-amber-400/10',
    catalogCat: 'ALL'
  },
  {
    id: 'react',
    title: 'React JS',
    pill: 'Components',
    tilt: 'lg:-rotate-5 lg:-translate-y-2',
    circleBg: 'bg-[#ECFEFF] ring-[#F0FDFA]',
    darkCircleBg: 'bg-cyan-400/15 ring-cyan-400/10',
    catalogCat: 'WORKSPACE'
  }
];

function TechStackEmblem({ id, className = 'w-9 h-9' }) {
  if (id === 'html') {
    return (
      <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
        <path d="M9 6h30l-2.7 30.8L24 41l-12.3-4.2L9 6z" fill="#E34F26" />
        <path d="M24 9v29l9.8-3.3L36 9H24z" fill="#EF652A" />
        <path
          d="M15.6 15h16.8l-.4 4.2H19.9l.4 4.1h11.3l-.9 10.1L24 35.6l-6.7-2.2-.4-5h4.1l.2 2.2 2.8.9 2.9-.9.3-3.6H16.5L15.6 15z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }
  if (id === 'css') {
    return (
      <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
        <path d="M9 6h30l-2.7 30.8L24 41l-12.3-4.2L9 6z" fill="#264DE4" />
        <path d="M24 9v29l9.8-3.3L36 9H24z" fill="#2965F1" />
        <path
          d="M15.8 15h16.6l-.4 4.1H24l-.2 0-7.7 0-.3-4.1zm1 8.1h14.8l-.9 10.3L24 35.6l-6.7-2.2-.4-4.7h4.1l.2 2 2.8.9 2.8-.9.4-3.7H17.1l-.3-3.9z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }
  if (id === 'bootstrap') {
    return (
      <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
        <rect x="6" y="8" width="36" height="32" rx="9" fill="#7952B3" />
        <path
          d="M18 15h7.8c3.3 0 5.4 1.6 5.4 4.2 0 1.8-1.1 3.2-2.9 3.8v.1c2.4.5 3.8 2.1 3.8 4.4 0 3.1-2.5 5-6.4 5H18V15zm3.6 7h3.6c1.5 0 2.4-.7 2.4-1.9s-.9-1.9-2.4-1.9h-3.6V22zm0 7.2h4c1.7 0 2.7-.8 2.7-2.2s-1-2.1-2.7-2.1h-4v4.3z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }
  if (id === 'javascript') {
    return (
      <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
        <rect x="7" y="7" width="34" height="34" rx="8" fill="#F7DF1E" />
        <path
          d="M25.6 33.7c0 2.9-1.7 4.4-4.2 4.4-1.9 0-3.2-.9-3.9-2.1l2.4-1.5c.4.7.8 1.2 1.6 1.2.8 0 1.3-.3 1.3-1.6v-8.8h2.8v8.4zm6.4 4.4c-2.5 0-4.2-1.1-5-2.6l2.4-1.4c.6.9 1.3 1.6 2.6 1.6 1.1 0 1.8-.5 1.8-1.3 0-.9-.7-1.2-2-1.8l-.7-.3c-2-.8-3.3-1.9-3.3-4.1 0-2 1.6-3.6 4.1-3.6 1.8 0 3 .6 4 2.2l-2.2 1.4c-.5-.8-1-1.1-1.8-1.1-.8 0-1.3.5-1.3 1.1 0 .8.5 1.1 1.7 1.6l.7.3c2.4 1 3.7 2 3.7 4.3 0 2.4-1.9 3.8-4.7 3.8z"
          fill="#111827"
        />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 48 48"
      className={`${className} text-[#06B6D4] transition-transform duration-300 group-hover:scale-105`}
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="3.4" fill="currentColor" />
      <ellipse cx="24" cy="24" rx="17" ry="6.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <ellipse
        cx="24"
        cy="24"
        rx="17"
        ry="6.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        transform="rotate(60 24 24)"
      />
      <ellipse
        cx="24"
        cy="24"
        rx="17"
        ry="6.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        transform="rotate(120 24 24)"
      />
    </svg>
  );
}

const CURRICULUM_DECK_ITEMS = [
  {
    id: 'html-table-basic',
    titleTop: 'HTML TABLE',
    titleBottom: 'BASIC → HARD',
    badge: 'Pure HTML',
    track: 'HTML · Basic',
    icon: 'html',
    arrowBg: '#D4E7BD',
    img: pinAgencyCoralImg,
    description: 'Practice semantic table borders, <thead>/<tbody>, scope="col", colspan, rowspan, and <tfoot> without CSS.'
  },
  {
    id: 'html-form-basic',
    titleTop: 'HTML FORM',
    titleBottom: 'BASIC → HARD',
    badge: 'Pure HTML',
    track: 'HTML · Basic',
    icon: 'html',
    arrowBg: '#A8DAF4',
    img: pinPastelAnalyticsImg,
    description: 'Master accessible labels, password/email types, selects, radios, textareas, fieldsets, and datalist constraints.'
  },
  {
    id: 'css-flex-basic',
    titleTop: 'CSS FLEXBOX',
    titleBottom: 'BASIC → HARD',
    badge: 'Flex Axis',
    track: 'CSS · Flex',
    icon: 'css',
    arrowBg: '#C7D2FE',
    img: pinAiSaasImg,
    description: 'Build horizontal navbars, equal wrapping cards, and fixed-sidebar split layouts using display: flex and order.'
  },
  {
    id: 'css-transform-basic',
    titleTop: 'CSS TRANSFORM',
    titleBottom: 'BASIC → HARD',
    badge: '2D & 3D Depth',
    track: 'CSS · Transform',
    icon: 'css',
    arrowBg: '#FFC6B8',
    img: pin3dAudioImg,
    description: 'Center modals with translate(-50%, -50%), skew & pivot badges, and construct 3D perspective cards.'
  },
  {
    id: 'bs-grid-basic',
    titleTop: 'BOOTSTRAP 5',
    titleBottom: 'GRID SYSTEM',
    badge: '12-Col Grid',
    track: 'Bootstrap · Grid',
    icon: 'bs',
    arrowBg: '#D4E7BD',
    img: pinArchSwissImg,
    description: 'Structure 3-column rows, 8/4 dashboard splits, nested row-cols-2 matrices, column order, and offsets.'
  },
  {
    id: 'html-table-hard',
    titleTop: 'TABLE HARD',
    titleBottom: 'ROWSPAN MATRIX',
    badge: 'Hard Level',
    track: 'HTML · Hard',
    icon: 'html',
    arrowBg: '#A8DAF4',
    img: pinDarkFintechImg,
    description: 'Solve complex multi-row tables combining rowspan="2", scope="row", <tfoot>, and full-width colspan summaries.'
  },
  {
    id: 'css-transform-hard',
    titleTop: 'TRANSFORM HARD',
    titleBottom: 'ISOMETRIC 3D',
    badge: 'Hard Level',
    track: 'CSS · Hard',
    icon: 'css',
    arrowBg: '#C7D2FE',
    img: pinEvMobilityImg,
    description: 'Fix unitless angles, perspective depth, preserve-3d coordinate spaces, and floating translateZ badges.'
  },
  {
    id: 'bs-grid-hard',
    titleTop: 'BOOTSTRAP HARD',
    titleBottom: 'ORDER & OFFSET',
    badge: 'Hard Level',
    track: 'Bootstrap · Hard',
    icon: 'bs',
    arrowBg: '#FFC6B8',
    img: bentoTabletEmeraldImg,
    description: 'Reorder responsive columns with order-md-* utilities, nested row-cols-2 grids, and centered offset-md-2 rows.'
  },
  {
    id: 'custom-builder',
    titleTop: 'CUSTOM AI',
    titleBottom: 'TEMPLATE UPLOAD',
    badge: 'Gemini Builder',
    track: 'CUSTOM',
    icon: 'custom',
    arrowBg: '#C7D2FE',
    img: waveCoralImg,
    description: 'Upload any UI screenshot or HTML prompt to generate a broken starter vs exact goal workspace challenge.'
  }
];

function DeckCategoryIcon({ icon }) {
  if (icon === 'html') return <Code2 className="w-4 h-4 text-white/80" />;
  if (icon === 'css') return <Layers className="w-4 h-4 text-white/80" />;
  if (icon === 'bs') return <LayoutGrid className="w-4 h-4 text-white/80" />;
  return <Sparkles className="w-4 h-4 text-white/80" />;
}

function CurriculumCardStack({ items, onSelect }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  const pointerStartRef = useRef(null);
  const lastWheelRef = useRef(0);
  const total = items.length;

  const stepToIndex = (targetIdx) => {
    const normalized = ((targetIdx % total) + total) % total;
    if (normalized !== activeIndex) {
      setActiveIndex(normalized);
    }
  };

  useEffect(() => {
    if (isHovering || total <= 1) return undefined;
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [activeIndex, isHovering, total]);

  const handlePointerDown = (e) => {
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e) => {
    if (!pointerStartRef.current) return;
    const dx = e.clientX - pointerStartRef.current.x;
    const dy = e.clientY - pointerStartRef.current.y;
    pointerStartRef.current = null;
    if (Math.abs(dx) > 38 && Math.abs(dx) >= Math.abs(dy)) {
      stepToIndex(dx < 0 ? activeIndex + 1 : activeIndex - 1);
    }
  };

  const handleWheel = (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 16) return;
    const now = Date.now();
    if (now - lastWheelRef.current < 280) return;
    lastWheelRef.current = now;
    stepToIndex(e.deltaX > 0 ? activeIndex + 1 : activeIndex - 1);
  };

  return (
    <div
      className="flex flex-col items-center select-none w-full"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Side-Scrolling Fanned Card Stage (Full-width masked so shadows & wings blur naturally) */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onWheel={handleWheel}
        className="relative w-full h-[510px] sm:h-[560px] flex items-center justify-center touch-pan-y [--deck-step:155px] sm:[--deck-step:235px] md:[--deck-step:278px]"
      >
        {/* Left Side Navigation Arrow */}
        <button
          type="button"
          onClick={() => stepToIndex(activeIndex - 1)}
          aria-label="Scroll cards from left"
          className="hidden sm:flex absolute left-4 md:left-10 z-50 w-11 h-11 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 text-[#0F172A] shadow-[0_12px_28px_rgba(15,23,42,0.12)] hover:border-[#3B66FF]/50 hover:text-[#3B66FF] hover:scale-105 items-center justify-center transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        {/* Right Side Navigation Arrow */}
        <button
          type="button"
          onClick={() => stepToIndex(activeIndex + 1)}
          aria-label="Scroll cards from right"
          className="hidden sm:flex absolute right-4 md:right-10 z-50 w-11 h-11 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 text-[#0F172A] shadow-[0_12px_28px_rgba(15,23,42,0.12)] hover:border-[#3B66FF]/50 hover:text-[#3B66FF] hover:scale-105 items-center justify-center transition-all cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
        </button>

        {/* Soft Horizontal Edge-Feathered Card Field With Full Vertical Shadow Clearance */}
        <div
          className="relative w-full h-[calc(100%+8rem)] py-16 -my-16 flex items-center justify-center"
          style={{
            maskImage: 'linear-gradient(to right, transparent 0%, black 13%, black 87%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 13%, black 87%, transparent 100%)'
          }}
        >

        {items.map((card, idx) => {
          let signedOffset = idx - activeIndex;
          if (signedOffset > total / 2) signedOffset -= total;
          if (signedOffset < -total / 2) signedOffset += total;

          const absOffset = Math.abs(signedOffset);
          const isFront = signedOffset === 0;
          const isSideVisible = absOffset === 1 || absOffset === 2;

          const scale = absOffset === 0 ? 1 : absOffset === 1 ? 0.88 : absOffset === 2 ? 0.77 : 0.66;
          const opacity = absOffset === 0 ? 1 : absOffset === 1 ? 0.88 : absOffset === 2 ? 0.44 : 0;
          const zIndex = isFront ? 40 : Math.max(0, 30 - absOffset * 8);

          return (
            <article
              key={card.id}
              onClick={() => {
                if (isFront) {
                  onSelect(card.id);
                } else if (isSideVisible) {
                  stepToIndex(idx);
                }
              }}
              aria-hidden={!isFront && !isSideVisible}
              style={{
                transform: `translate3d(calc(${signedOffset} * var(--deck-step)), ${absOffset * 12}px, 0) scale(${scale}) rotate(${signedOffset * 4.5}deg)`,
                opacity,
                zIndex,
                pointerEvents: isFront || isSideVisible ? 'auto' : 'none'
              }}
              className={`group absolute w-[290px] sm:w-[340px] h-[425px] sm:h-[460px] rounded-[28px] p-5 sm:p-6 bg-gradient-to-b from-[#232730] via-[#171A21] to-[#111318] border border-white/15 flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isFront
                  ? 'shadow-[0_32px_72px_-16px_rgba(15,23,42,0.42),inset_0_1px_0_rgba(255,255,255,0.22)] cursor-pointer'
                  : isSideVisible
                    ? 'shadow-[0_22px_48px_-14px_rgba(15,23,42,0.28)] cursor-pointer hover:brightness-110'
                    : ''
              }`}
            >
              {/* Top Row: Category Icon & Pastel Circular Action Arrow */}
              <div className="flex items-center justify-between gap-2">
                <div className="w-8 h-8 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0">
                  <DeckCategoryIcon icon={card.icon} />
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (isFront) {
                      onSelect(card.id);
                    } else {
                      stepToIndex(idx);
                    }
                  }}
                  aria-label={`Open ${card.titleTop} ${card.titleBottom}`}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[#0F172A] shadow-sm transition-transform duration-200 group-hover:scale-110 cursor-pointer shrink-0"
                  style={{ backgroundColor: card.arrowBg }}
                >
                  <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                </button>
              </div>

              {/* Bold Centered 2-Line Display Title */}
              <div className="my-2 text-center">
                <h3 className="font-brand font-semibold uppercase tracking-[0.04em] text-white text-[19px] sm:text-[22px] leading-[1.12]">
                  {card.titleTop}
                  <br />
                  {card.titleBottom}
                </h3>
              </div>

              {/* Rounded Preview Image With Centered Overlapping Glass Pill */}
              <div className="relative w-full h-[170px] sm:h-[190px] rounded-2xl overflow-hidden border border-white/10 bg-[#0F172A] shrink-0">
                <img
                  src={card.img}
                  alt={`${card.titleTop} ${card.titleBottom}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent"
                />
                <span className="absolute bottom-2.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-[11px] font-medium text-white whitespace-nowrap shadow-md">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: card.arrowBg }} />
                  <span>{card.badge}</span>
                </span>
              </div>

              {/* Bottom Centered Summary Copy */}
              <p className="mt-3 px-1 text-center text-[11.5px] sm:text-[12px] leading-relaxed text-slate-300/85 line-clamp-2">
                {card.description}
              </p>
            </article>
          );
        })}

      </div>
      </div>
    </div>
  );
}

const GENRE_BG_IMAGES = {
  'html-table-basic': htmlTablesCardImg,
  'html-table-medium': htmlTablesCardImg,
  'html-table-hard': htmlTablesCardImg,
  'html-form-basic': htmlFormsCardImg,
  'html-form-medium': htmlFormsCardImg,
  'html-form-hard': htmlFormsCardImg,
  'css-flex-basic': cssFlexboxCardImg,
  'css-flex-medium': cssFlexboxCardImg,
  'css-flex-hard': cssGridCardImg,
  'css-transform-basic': cssModalCardImg,
  'css-transform-medium': cssModalCardImg,
  'css-transform-hard': cssModalCardImg,
  'bs-grid-basic': bsColumnsCardImg,
  'bs-grid-medium': bsColumnsCardImg,
  'bs-grid-hard': bsHeroCardImg
};

const SECTION_DIVIDER_PATHS = {
  'arch-up': 'M0 62 Q 720 10 1440 62 L 1440 74 L 0 74 Z',
  'slant-cut': 'M0 62 C 460 62 980 14 1440 14 L 1440 74 L 0 74 Z',
  's-wave': 'M0 44 C 360 64 1080 12 1440 36 L 1440 74 L 0 74 Z',
  'valley-dip': 'M0 14 Q 720 64 1440 14 L 1440 74 L 0 74 Z',
  'soft-crest': 'M0 48 Q 360 16 720 38 T 1440 28 L 1440 74 L 0 74 Z',
  'arch-reverse': 'M0 58 Q 720 14 1440 58 L 1440 74 L 0 74 Z',
  'footer-wave': 'M0 46 C 460 12 980 64 1440 20 L 1440 74 L 0 74 Z'
};

function SectionTransition({ variant = 's-wave', bgClass = 'bg-white', fill = '#09090B' }) {
  const pathD = SECTION_DIVIDER_PATHS[variant] || SECTION_DIVIDER_PATHS['s-wave'];
  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden leading-none pointer-events-none select-none -my-[2px] ${bgClass}`}
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        shapeRendering="geometricPrecision"
        className="block w-full h-12 sm:h-16"
      >
        <path d={pathD} fill={fill} />
      </svg>
    </div>
  );
}

function HeroPerspectiveCarousel({ items, onSelectItem }) {
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const badgeRefs = useRef([]);
  const animRef = useRef({ offset: 0, paused: false, lastTs: 0 });

  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl || !items?.length) return;

    const count = items.length;
    const reducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const applyLayout = (offset) => {
      const stageWidth = stageEl.clientWidth || window.innerWidth || 1440;
      const scale = Math.max(0.52, Math.min(1.04, stageWidth / 1380));

      for (let i = 0; i < count; i += 1) {
        const el = cardRefs.current[i];
        if (!el) continue;

        let u = ((i - offset) % count + count) % count;
        if (u >= count / 2) u -= count;

        const d = Math.abs(u);
        const sgn = u >= 0 ? 1 : -1;

        let opacity = 1;
        if (d > 6.2) {
          opacity = Math.max(0, 1 - (d - 6.2) / 1.2);
        }

        const w = (64 + Math.pow(d, 1.32) * 9.5) * scale;
        const h = (76 + Math.pow(d, 1.56) * 19.5) * scale;
        const x = sgn * scale * (d * 76 + Math.pow(d, 2.28) * 3.1);
        const deg = -sgn * Math.min(34, d * 5.2);

        el.style.width = `${w.toFixed(1)}px`;
        el.style.height = `${h.toFixed(1)}px`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round(30 - d * 2));
        el.style.pointerEvents = opacity > 0.12 ? 'auto' : 'none';
        el.style.transform = `translate3d(${(x - w / 2).toFixed(1)}px, -50%, 0) perspective(1050px) rotateY(${deg.toFixed(2)}deg)`;

        const badgeEl = badgeRefs.current[i];
        if (badgeEl) {
          const badgeOpacity = d >= 1.5 && scale >= 0.65 ? Math.min(1, (d - 1.5) / 0.8) : 0;
          badgeEl.style.opacity = badgeOpacity.toFixed(2);
        }
      }
    };

    applyLayout(animRef.current.offset);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => applyLayout(animRef.current.offset))
        : null;
    if (resizeObserver) {
      resizeObserver.observe(stageEl);
    }

    if (reducedMotion) {
      return () => {
        if (resizeObserver) resizeObserver.disconnect();
      };
    }

    let rafId = 0;
    const speedSlotsPerSec = 0.24;

    const tick = (ts) => {
      const state = animRef.current;
      if (state.lastTs) {
        const dt = Math.min(0.06, (ts - state.lastTs) / 1000);
        if (!state.paused) {
          state.offset = (state.offset + dt * speedSlotsPerSec) % count;
          applyLayout(state.offset);
        }
      }
      state.lastTs = ts;
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, [items]);

  return (
    <div
      ref={stageRef}
      onMouseEnter={() => {
        animRef.current.paused = true;
      }}
      onMouseLeave={() => {
        animRef.current.paused = false;
      }}
      onFocus={() => {
        animRef.current.paused = true;
      }}
      onBlur={() => {
        animRef.current.paused = false;
      }}
      className="relative z-10 w-full h-[210px] sm:h-[310px] lg:h-[370px] xl:h-[435px] overflow-x-clip my-3 sm:my-4"
    >
      {items.map((panel, index) => (
        <button
          key={panel.key}
          ref={(node) => {
            cardRefs.current[index] = node;
          }}
          type="button"
          onClick={() => onSelectItem(panel.templateId)}
          style={{ opacity: 0 }}
          className="group absolute left-1/2 top-1/2 rounded-xl sm:rounded-2xl overflow-hidden shadow-[0_18px_36px_rgba(15,23,42,0.16)] border border-white/70 cursor-pointer bg-[#121622] hover:ring-2 hover:ring-[#FF6B4A]/70 hover:!z-50 transition-[box-shadow,border-color] duration-200 will-change-transform"
          title={`${panel.label} (${panel.tag}) — Open in CodeSpot`}
        >
          <img
            src={panel.img}
            alt={panel.label}
            onError={(e) => {
              e.currentTarget.style.opacity = '0';
            }}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-black/5 opacity-70 group-hover:opacity-90 transition-opacity" />
          <div
            ref={(node) => {
              badgeRefs.current[index] = node;
            }}
            style={{ opacity: 0 }}
            className="hidden sm:flex absolute inset-x-2 bottom-2 items-center justify-between gap-1 text-left pointer-events-none transition-opacity duration-200"
          >
            <span className="text-[9px] xl:text-[10px] font-medium text-white/95 truncate drop-shadow-xs">
              {panel.label}
            </span>
            <span className="text-[7px] xl:text-[8px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-white/95 text-slate-900 shrink-0 shadow-2xs">
              {panel.tag}
            </span>
          </div>
        </button>
      ))}
    </div>
  );
}

function buildMiniSrcDoc(html, includeBootstrap = false) {
  const raw = String(html || '');
  const isPureHtml = !/<style[\s>]/i.test(raw) && !includeBootstrap && !/style\s*=/i.test(raw);
  const pureHtmlDefaults = isPureHtml
    ? `
      :where(h1) { font-size: 20px; margin: 0 0 8px 0; color: #0f172a; }
      :where(h2, h3) { font-size: 15px; margin: 8px 0 6px 0; color: #0f172a; }
      :where(p) { font-size: 12.5px; line-height: 1.5; margin: 0 0 8px 0; color: #334155; }
      :where(a) { color: #2563eb; }
      :where(hr) { border: 0; border-top: 1px solid #e2e8f0; margin: 10px 0; }
      :where(table) { width: 100%; border-collapse: collapse; margin-top: 6px; font-size: 12px; }
      :where(th, td) { padding: 6px 8px; text-align: left; }
      :where(th) { background: #f1f5f9; font-weight: 700; }
      :where(input:not([type="radio"]):not([type="checkbox"]), select, textarea) { width: 100%; padding: 6px 8px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 12px; margin-top: 3px; }
      :where(button) { padding: 6px 12px; border: none; border-radius: 6px; background: #0f172a; color: #fff; font-size: 11px; font-weight: 600; }
    `
    : '';
  const bootstrapLink = includeBootstrap
    ? '<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">'
    : '';
  return `<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8">
    ${bootstrapLink}
    <link href="https://fonts.googleapis.com/css2?family=Ubuntu:wght@300;400;500;700&display=swap" rel="stylesheet">
    <style>
      :where(*) { box-sizing: border-box; }
      :where(body) {
        margin: 0;
        padding: 16px;
        font-family: 'Ubuntu', -apple-system, BlinkMacSystemFont, sans-serif;
        background: #ffffff;
        color: #111827;
        overflow: hidden;
      }${pureHtmlDefaults}
    </style>
  </head>
  <body>${raw}</body>
</html>`;
}

export default function PracticeStudioShowcase({
  metrics = {},
  onOpenItem,
  onOpenUploadModal,
  onOpenCatalog,
  onResumePractice
}) {
  const solvedCount = metrics.solvedCount || 0;
  const totalChallenges = metrics.totalChallenges || FRONTEND_TEMPLATES.length;

  const [selectedTrackFilter, setSelectedTrackFilter] = useState('ALL');
  const [selectedTemplateId, setSelectedTemplateId] = useState(FRONTEND_TEMPLATES[0]?.id || 'html-table-basic');
  const [showLivePreviewCard, setShowLivePreviewCard] = useState(false);
  const [openFaqIndices, setOpenFaqIndices] = useState(() => [0]);
  const [isDeckHovered, setIsDeckHovered] = useState(false);

  const toggleFaqItem = (idx) => {
    setOpenFaqIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const handleScrollToFaq = (e) => {
    if (e) e.preventDefault();
    const faqSection = document.getElementById('faq-section');
    if (faqSection) {
      faqSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  const [showStageFixPreview, setShowStageFixPreview] = useState(true);
  const [heroCommandQuery, setHeroCommandQuery] = useState('');

  const deckStageRef = useRef(null);
  const pointerRafRef = useRef(0);

  useEffect(() => () => {
    if (pointerRafRef.current) window.cancelAnimationFrame(pointerRafRef.current);
  }, []);

  const handleDeckMouseMove = (e) => {
    const el = deckStageRef.current;
    if (!el) return;
    if (!isDeckHovered) setIsDeckHovered(true);
    const rect = el.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
    const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));

    if (pointerRafRef.current) window.cancelAnimationFrame(pointerRafRef.current);
    pointerRafRef.current = window.requestAnimationFrame(() => {
      el.style.setProperty('--mx', nx.toFixed(3));
      el.style.setProperty('--my', ny.toFixed(3));
    });
  };

  const handleDeckMouseLeave = () => {
    setIsDeckHovered(false);
    const el = deckStageRef.current;
    if (el) {
      el.style.setProperty('--mx', '0');
      el.style.setProperty('--my', '0');
    }
  };

  const visibleTrackTemplates = FRONTEND_TEMPLATES.filter((t) =>
    selectedTrackFilter === 'ALL' ? true : t.category === selectedTrackFilter
  ).slice(0, 4);

  const activeShowcaseTemplate =
    FRONTEND_TEMPLATES.find((t) => t.id === selectedTemplateId) ||
    visibleTrackTemplates[0] ||
    FRONTEND_TEMPLATES[0];

  const activePreviewImage = GENRE_BG_IMAGES[activeShowcaseTemplate?.id] || cssFlexboxCardImg;

  const handleHeroTileClick = (tileId) => {
    if (tileId === 'custom-builder') {
      if (onOpenUploadModal) onOpenUploadModal();
    } else if (onOpenItem) {
      onOpenItem(tileId);
    } else {
      onResumePractice();
    }
  };

  const handleHeroCommandSubmit = (e) => {
    e.preventDefault();
    const raw = heroCommandQuery.trim().toLowerCase();
    if (!raw) {
      onResumePractice();
      return;
    }
    if (raw.includes('upload') || raw.includes('custom')) {
      if (onOpenUploadModal) onOpenUploadModal();
      return;
    }
    if (raw.includes('html') || raw.includes('css') || raw.includes('bootstrap')) {
      const cat = raw.includes('html') ? 'HTML' : raw.includes('css') ? 'CSS' : 'BOOTSTRAP';
      if (onOpenCatalog) onOpenCatalog(cat);
      return;
    }
    const matchedTemplate = FRONTEND_TEMPLATES.find(
      (t) =>
        t.title.toLowerCase().includes(raw) ||
        t.subtopic.toLowerCase().includes(raw) ||
        t.id.toLowerCase().includes(raw)
    );
    const matchedPanel = HERO_TUNNEL_PANELS.find(
      (p) => p.label.toLowerCase().includes(raw) || p.tag.toLowerCase().includes(raw)
    );
    if (matchedTemplate && onOpenItem) {
      onOpenItem(matchedTemplate.id);
    } else if (matchedPanel) {
      handleHeroTileClick(matchedPanel.templateId);
    } else if (onOpenCatalog) {
      onOpenCatalog('ALL');
    } else {
      onResumePractice();
    }
  };

  return (
    <main className="flex-1 w-full relative overflow-x-clip">
      {/* ================================================================= */}
      {/* 1. CONCAVE 3D PERSPECTIVE HORIZON GALLERY HERO                    */}
      {/* ================================================================= */}
      <section className="relative flex flex-col items-center justify-center overflow-hidden pt-12 pb-14 sm:pt-14 sm:pb-16 bg-[#F4F4F6] text-[#111827]">
        {/* Subtle Architectural Micro-Dot Gallery Canvas (Fades Before Arch Seam) */}
        <div
          aria-hidden="true"
          style={{
            backgroundImage: 'radial-gradient(rgba(15,23,42,0.11) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
            maskImage: 'linear-gradient(to bottom, #000 0%, #000 78%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, #000 78%, transparent 100%)'
          }}
          className="pointer-events-none absolute inset-0"
        />

        {/* Top Editorial Two-Line Display Headline */}
        <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 text-center animate-soft-fade-up">
          <div className="mb-3 text-xl sm:text-2xl font-cursive text-[#3B66FF]">
            Interactive Frontend Craft Studio
          </div>
          <h1 className="text-[34px] sm:text-[54px] lg:text-[66px] xl:text-[72px] font-medium tracking-[-0.03em] leading-[1.06] text-[#111827]">
            <span className="block">
              Every UI You{' '}
              <span className="font-cursive font-bold text-[1.15em] text-[#3B66FF]">Imagine,</span>
            </span>
            <span className="block mt-0.5">
              Ready to{' '}
              <span className="font-cursive font-bold text-[1.12em] text-[#FF6B4A]">Build</span>{' '}
              Today.
            </span>
          </h1>
        </div>

        {/* Full-Bleed Continuous Slow-Scrolling 3D Perspective Gallery Tunnel */}
        <HeroPerspectiveCarousel items={HERO_TUNNEL_PANELS} onSelectItem={handleHeroTileClick} />

        {/* Bottom Description + Centered Dark Command Pill Dock */}
        <div className="relative z-20 max-w-xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600">
            Inspect starter HTML, CSS, Bootstrap, React, MUI, and Express layouts live — edit code
            side by side and refine every breakpoint until it matches cleanly.
          </p>

          <form
            onSubmit={handleHeroCommandSubmit}
            className="mt-6 max-w-[440px] mx-auto w-full rounded-2xl p-1.5 pl-4 flex items-center gap-2.5 border transition-shadow bg-[#1E1F23] border-black/15 shadow-[0_20px_44px_rgba(15,23,42,0.18)] focus-within:shadow-[0_24px_50px_rgba(15,23,42,0.24)]"
          >
            <span className="w-7 h-7 rounded-xl bg-white/10 text-[#FF6B4A] flex items-center justify-center shrink-0">
              <Code2 className="w-3.5 h-3.5" />
            </span>
            <input
              type="text"
              value={heroCommandQuery}
              onChange={(e) => setHeroCommandQuery(e.target.value)}
              placeholder="Try flexbox, bootstrap, modal, or launch studio..."
              aria-label="Search topic or launch studio"
              className="flex-1 min-w-0 bg-transparent text-xs sm:text-sm text-white placeholder:text-slate-400 outline-none"
            />
            <button
              type="submit"
              aria-label="Open Workspace"
              className="w-8 h-8 rounded-full bg-white/15 hover:bg-[#FF6B4A] text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              title="Open Workspace"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-[11px] font-medium text-slate-500">
            <button
              type="button"
              onClick={() => onOpenCatalog && onOpenCatalog('ALL')}
              className="hover:text-[#FF6B4A] transition-colors cursor-pointer"
            >
              Browse Templates
            </button>
            <span aria-hidden="true" className="opacity-40">
              ·
            </span>
            <button
              type="button"
              onClick={onOpenUploadModal}
              className="inline-flex items-center gap-1.5 hover:text-[#FF6B4A] transition-colors cursor-pointer"
            >
              <Upload className="w-3 h-3 text-[#FF6B4A]" />
              <span>Upload Custom UI</span>
            </button>
            <span aria-hidden="true" className="opacity-40">
              ·
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider">
              {solvedCount}/{totalChallenges} Solved
            </span>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. INTERACTIVE CURSOR-REVEAL MULTI-DEVICE RESPONSIVE SHOWCASE     */}
      {/*    Hover / Move cursor over front Desktop View to reveal tucked  */}
      {/*    Mobile (left) & Tablet (right) responsive screens & stickers  */}
      {/* ================================================================= */}
      <section
        id="responsive-bento"
        className="relative bg-gradient-to-b from-[#F4F4F6] via-[#FAFAFC] to-white text-[#111827] pt-12 pb-16 sm:pt-16 sm:pb-24 overflow-x-clip scroll-mt-16"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-3 mb-8 sm:mb-10">
          <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-slate-500">
            Interactive Breakpoints Preview
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#111827]">
            One design across{' '}
            <span className="font-cursive font-bold text-[1.16em] text-[#FF6B4A]">Mobile, Tablet &amp; Desktop</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-lg mx-auto">
            Move your cursor over the front Desktop View to reveal the hidden Mobile and Tablet responsive views side by side.
          </p>
        </div>

        {/* Center Interactive Hover-Spread Stage */}
        <div
          ref={deckStageRef}
          data-expanded={isDeckHovered ? 'true' : 'false'}
          onMouseEnter={() => setIsDeckHovered(true)}
          onMouseMove={handleDeckMouseMove}
          onMouseLeave={handleDeckMouseLeave}
          className="cursor-deck-stage relative max-w-5xl mx-auto h-[370px] sm:h-[430px] flex items-center justify-center select-none"
        >
          {/* Floating Hidden Micro Stickers (Pop outward cleanly on hover/cursor move) */}
          {/* 1. Top-Left Dark Hexagon */}
          <div
            aria-hidden="true"
            style={{ '--px': '-290px', '--py': '-138px', '--pr': '-18deg' }}
            className="cursor-pop-badge pointer-events-none absolute left-1/2 top-1/2 -ml-5 -mt-5 w-10 h-10 flex items-center justify-center z-10"
          >
            <svg viewBox="0 0 40 40" className="w-9 h-9 drop-shadow-md">
              <polygon
                points="20,2 36,11 36,29 20,38 4,29 4,11"
                fill="#0F172A"
              />
            </svg>
          </div>

          {/* 2. Top-Right Blue Smiley/UI Badge */}
          <div
            aria-hidden="true"
            style={{ '--px': '295px', '--py': '-128px', '--pr': '14deg' }}
            className="cursor-pop-badge pointer-events-none absolute left-1/2 top-1/2 -ml-5 -mt-5 w-10 h-10 rounded-full bg-[#38BDF8] shadow-[0_10px_22px_rgba(56,189,248,0.35)] flex items-center justify-center z-10"
          >
            <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round">
              <circle cx="9" cy="10" r="1" fill="#0F172A" />
              <circle cx="15" cy="10" r="1" fill="#0F172A" />
              <path d="M8.5 14.5c1 1.5 2.2 2 3.5 2s2.5-.5 3.5-2" />
            </svg>
          </div>

          {/* 3. Bottom-Left Violet Blossom */}
          <div
            aria-hidden="true"
            style={{ '--px': '-265px', '--py': '148px', '--pr': '-15deg' }}
            className="cursor-pop-badge pointer-events-none absolute left-1/2 top-1/2 -ml-5 -mt-5 w-10 h-10 flex items-center justify-center z-10"
          >
            <svg viewBox="0 0 36 36" className="w-9 h-9 drop-shadow-md">
              <circle cx="18" cy="10" r="6.5" fill="#EC4899" />
              <circle cx="11" cy="22" r="6.5" fill="#A855F7" />
              <circle cx="25" cy="22" r="6.5" fill="#C084FC" />
              <circle cx="18" cy="18" r="3" fill="#FFF" />
            </svg>
          </div>

          {/* 4. Bottom-Right Coral Code Badge */}
          <div
            aria-hidden="true"
            style={{ '--px': '285px', '--py': '142px', '--pr': '20deg' }}
            className="cursor-pop-badge pointer-events-none absolute left-1/2 top-1/2 -ml-4 -mt-4 w-9 h-9 rounded-xl bg-[#FF6B4A] shadow-[0_10px_22px_rgba(255,107,74,0.35)] flex items-center justify-center text-white z-10"
          >
            <Code2 className="w-4 h-4" />
          </div>

          {/* 1) LEFT HIDDEN VIEW: SMARTPHONE HARDWARE MOCKUP (375px Mobile Screen) */}
          <button
            type="button"
            onClick={() => (onOpenItem ? onOpenItem('css-flex-medium') : onResumePractice())}
            className="cursor-card-mobile group absolute left-1/2 top-1/2 -ml-[72px] sm:-ml-[86px] -mt-[138px] sm:-mt-[160px] w-[144px] sm:w-[172px] h-[276px] sm:h-[320px] rounded-[28px] p-1.5 bg-[#0F172A] border border-slate-700 shadow-[0_24px_50px_rgba(15,23,42,0.34)] flex flex-col cursor-pointer z-10 hover:!z-40 text-left"
          >
            <div className="w-full h-full rounded-[22px] p-3 bg-gradient-to-br from-[#0EA5E9] via-[#0284C7] to-[#2563EB] text-white flex flex-col justify-between overflow-hidden relative">
              {/* Dynamic Island Phone Notch */}
              <div className="flex flex-col items-center gap-1.5">
                <span className="w-11 h-2 rounded-full bg-slate-950/85" />
                <div className="w-full flex items-center justify-between text-[8px] font-mono text-sky-100/90">
                  <span>9:41</span>
                  <span className="px-1.5 py-0.2 rounded-full bg-white/20 font-bold">375px</span>
                </div>
              </div>

              <div className="space-y-1.5 my-auto">
                <div className="inline-flex items-center gap-1 text-[9px] font-mono uppercase tracking-wider text-sky-100">
                  <Smartphone className="w-2.5 h-2.5" />
                  <span>Mobile View</span>
                </div>
                <div className="text-base sm:text-lg font-extrabold leading-tight tracking-tight">
                  Mobile UI
                </div>
                <div className="space-y-1.5 pt-1">
                  <div className="rounded-lg bg-white/20 p-1.5 flex items-center justify-between">
                    <span className="h-1.5 w-12 rounded bg-white/90" />
                    <span className="text-[7px] font-mono">1-col</span>
                  </div>
                  <div className="rounded-lg bg-white/15 p-1.5 flex items-center justify-between">
                    <span className="h-1.5 w-9 rounded bg-white/75" />
                    <span className="text-[7px] font-mono">stack</span>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="h-6 rounded-full bg-white text-[#0369A1] text-[9px] font-bold flex items-center justify-center shadow-sm">
                  Mobile Lab
                </div>
                <span className="block w-12 h-1 rounded-full bg-white/55 mx-auto" />
              </div>
            </div>
          </button>

          {/* 2) RIGHT HIDDEN VIEW: TABLET / IPAD HARDWARE MOCKUP (768px Tablet Screen) */}
          <button
            type="button"
            onClick={() => (onOpenItem ? onOpenItem('bs-grid-medium') : onResumePractice())}
            className="cursor-card-tablet group absolute left-1/2 top-1/2 -ml-[92px] sm:-ml-[118px] -mt-[120px] sm:-mt-[148px] w-[184px] sm:w-[236px] h-[240px] sm:h-[296px] rounded-[22px] p-2 sm:p-2.5 bg-[#18181B] border-2 border-slate-600/80 shadow-[0_28px_60px_rgba(15,23,42,0.38)] flex flex-col cursor-pointer z-20 hover:!z-40 text-left"
          >
            {/* Tablet Front Camera Bezel Dot */}
            <div className="flex justify-center pb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
            </div>

            {/* Inner Tablet Screen Display */}
            <div className="relative flex-1 rounded-[13px] overflow-hidden bg-[#0F171A] text-white p-3 flex flex-col justify-between border border-white/10">
              <img
                src={bentoTabletEmeraldImg}
                alt="Tablet 768px responsive layout preview"
                onError={(e) => { e.currentTarget.style.opacity = '0'; }}
                className="absolute inset-0 w-full h-full object-cover object-right opacity-70 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#081214]/80 via-[#081214]/45 to-[#081214]/90 pointer-events-none" />

              <div className="relative z-10 flex items-center justify-between text-[8px] font-mono text-emerald-200">
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-400/20 border border-emerald-300/35 font-bold">
                  <Tablet className="w-2.5 h-2.5" />
                  <span>TABLET · 768PX</span>
                </span>
                <span>2-Col Grid</span>
              </div>

              {/* Authentic Split-View Tablet Interface Inside Screen */}
              <div className="relative z-10 grid grid-cols-12 gap-1.5 my-auto py-1">
                <div className="col-span-4 rounded-lg bg-white/15 backdrop-blur-xs border border-white/15 p-1.5 space-y-1">
                  <span className="block h-1.5 w-full rounded bg-emerald-300" />
                  <span className="block h-1 w-4/5 rounded bg-white/45" />
                  <span className="block h-1 w-3/4 rounded bg-white/30" />
                </div>
                <div className="col-span-8 rounded-lg bg-white/12 backdrop-blur-xs border border-white/15 p-2 space-y-1.5">
                  <div className="text-xs sm:text-sm font-bold leading-tight text-white">
                    Tablet Split UI
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    <div className="h-6 rounded bg-emerald-400/30 border border-emerald-300/30" />
                    <div className="h-6 rounded bg-white/20" />
                  </div>
                </div>
              </div>

              <div className="relative z-10 space-y-1.5">
                <div className="h-6 rounded-full bg-emerald-400 text-[#052E2B] text-[9px] font-bold flex items-center justify-center shadow-sm">
                  Inspect Tablet Layout
                </div>
                <span className="block w-16 h-1 rounded-full bg-white/45 mx-auto" />
              </div>
            </div>
          </button>

          {/* 3) FRONT CENTER VIEW: LANDSCAPE LAPTOP / DESKTOP HARDWARE MOCKUP (1440px Widescreen!) */}
          <button
            type="button"
            onClick={() => (onOpenItem ? onOpenItem('bs-grid-hard') : onResumePractice())}
            className="cursor-card-desktop group absolute left-1/2 top-1/2 -ml-[133px] sm:-ml-[188px] md:-ml-[216px] -mt-[106px] sm:-mt-[138px] md:-mt-[152px] w-[266px] sm:w-[376px] md:w-[432px] flex flex-col items-center text-left cursor-pointer z-30"
          >
            {/* Wide Laptop / Desktop Lid Screen */}
            <div className="w-full rounded-t-[16px] sm:rounded-t-[20px] p-1.5 sm:p-2.5 bg-[#0F172A] border border-slate-700/90 shadow-[0_32px_70px_rgba(15,23,42,0.26)]">
              {/* Top Camera Dot */}
              <div className="flex justify-center pb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
              </div>

              {/* Bright Widescreen Desktop UI Display */}
              <div className="w-full h-[170px] sm:h-[224px] md:h-[250px] rounded-[10px] sm:rounded-[12px] bg-white overflow-hidden flex flex-col justify-between p-2.5 sm:p-3.5 border border-slate-200/80">
                {/* Browser Top Bar */}
                <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-slate-100">
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#FF6B4A]" />
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  </div>
                  <div className="px-2.5 py-0.5 rounded-full bg-slate-100 text-[8px] sm:text-[9px] font-mono text-slate-600 flex items-center gap-1">
                    <Monitor className="w-2.5 h-2.5 text-[#3B66FF]" />
                    <span>Desktop / Laptop · 1440px</span>
                  </div>
                  <span className="hidden sm:inline text-[8px] font-mono text-emerald-600 font-semibold">
                    12-Col Ready
                  </span>
                </div>

                {/* Desktop Widescreen Horizontal Navbar */}
                <div className="flex items-center justify-between py-1 px-2 rounded-lg bg-[#F8FAFC] border border-slate-100 text-[8px] sm:text-[9px] text-slate-600">
                  <span className="font-bold text-[#111827] flex items-center gap-1">
                    <span className="w-2 h-2 rounded-sm bg-[#FF6B4A]" />
                    CodeSpot
                  </span>
                  <div className="hidden sm:flex items-center gap-3 font-medium">
                    <span>Overview</span>
                    <span>Grid</span>
                    <span>Metrics</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-[#3B66FF] text-white font-semibold text-[8px]">
                    1440px
                  </span>
                </div>

                {/* Multi-Column Desktop App Grid (Sidebar + Wide Hero + KPI Widgets) */}
                <div className="grid grid-cols-12 gap-2 flex-1 pt-1.5">
                  {/* Left Desktop Sidebar */}
                  <div className="col-span-3 rounded-lg bg-[#F8FAFC] border border-slate-100 p-1.5 sm:p-2 flex flex-col justify-between">
                    <div className="space-y-1">
                      <span className="block h-1.5 w-full rounded bg-[#3B66FF]/85" />
                      <span className="block h-1.5 w-3/4 rounded bg-slate-300" />
                      <span className="block h-1.5 w-5/6 rounded bg-slate-200" />
                      <span className="block h-1.5 w-2/3 rounded bg-slate-200" />
                    </div>
                    <span className="block h-3 rounded bg-emerald-500/15 border border-emerald-500/30" />
                  </div>

                  {/* Center Iridescent Widescreen Showcase Card */}
                  <div className="col-span-6 rounded-lg p-2.5 bg-gradient-to-br from-[#A5B4FC] via-[#FBCFE8] to-[#7DD3FC] flex flex-col justify-between shadow-inner">
                    <span className="self-start px-1.5 py-0.5 rounded bg-white/85 text-[7px] sm:text-[8px] font-mono font-bold text-slate-900">
                      DESKTOP VIEW
                    </span>
                    <div>
                      <div className="text-xs sm:text-sm font-extrabold text-slate-900 leading-tight">
                        Widescreen UI
                      </div>
                      <div className="text-[8px] sm:text-[9px] text-slate-800/80">
                        Multi-column flex &amp; grid
                      </div>
                    </div>
                  </div>

                  {/* Right Desktop Widgets Stack */}
                  <div className="col-span-3 flex flex-col gap-1.5">
                    <div className="flex-1 rounded-lg bg-[#EEF2FF] border border-[#DCE4FF] p-1.5 flex flex-col justify-between">
                      <span className="text-[7px] font-mono text-[#3B66FF]">DESKTOP</span>
                      <span className="text-[9px] sm:text-[10px] font-bold text-[#111827]">1440px</span>
                    </div>
                    <div className="flex-1 rounded-lg bg-[#F8FAFC] border border-slate-100 p-1.5 flex items-center justify-between">
                      <span className="text-[7px] font-mono text-slate-500">Rules</span>
                      <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Metallic Laptop Base / Trackpad Lip */}
            <div className="w-[108%] h-2.5 sm:h-3.5 rounded-b-xl bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400 border-t border-white/80 shadow-[0_14px_28px_rgba(15,23,42,0.22)] flex items-start justify-center">
              <span className="w-12 sm:w-16 h-1 sm:h-1.5 rounded-b-md bg-slate-500/45" />
            </div>
          </button>

          {/* 4) CENTER FROSTED "VIEW WORK" PILL BUTTON (Tracks Cursor Smoothly) */}
          <button
            type="button"
            onClick={() => {
              if (!isDeckHovered) {
                setIsDeckHovered(true);
                return;
              }
              if (onOpenCatalog) onOpenCatalog('ALL');
              else onResumePractice();
            }}
            className="cursor-view-pill absolute left-1/2 top-1/2 z-40 px-6 py-2.5 rounded-full bg-[#1E293B]/75 hover:bg-[#0F172A]/90 text-white text-xs sm:text-sm font-semibold backdrop-blur-md border border-white/25 shadow-[0_14px_34px_rgba(15,23,42,0.3)] cursor-pointer whitespace-nowrap"
          >
            View work
          </button>
        </div>

        {/* Bottom Interactive Screen Labels */}
        <div className="max-w-xl mx-auto px-4 mt-4 flex flex-wrap items-center justify-center gap-2.5 text-[11px] font-mono">
          <button
            type="button"
            onMouseEnter={() => setIsDeckHovered(true)}
            onClick={() => (onOpenItem ? onOpenItem('css-flex-medium') : onResumePractice())}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-[#0EA5E9] shadow-2xs transition-colors cursor-pointer"
          >
            <Smartphone className="w-3 h-3 text-[#0EA5E9]" />
            <span>Mobile · 375px</span>
          </button>
          <button
            type="button"
            onMouseEnter={() => setIsDeckHovered(true)}
            onClick={() => (onOpenItem ? onOpenItem('bs-grid-hard') : onResumePractice())}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#111827] text-white shadow-xs transition-colors cursor-pointer"
          >
            <Monitor className="w-3 h-3 text-[#FF6B4A]" />
            <span>Desktop · 1440px (Front)</span>
          </button>
          <button
            type="button"
            onMouseEnter={() => setIsDeckHovered(true)}
            onClick={() => (onOpenItem ? onOpenItem('bs-grid-medium') : onResumePractice())}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-emerald-500 shadow-2xs transition-colors cursor-pointer"
          >
            <Tablet className="w-3 h-3 text-emerald-600" />
            <span>Tablet · 768px</span>
          </button>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. INTERACTIVE CODE-TO-LAYOUT WORKFLOW STAGE (LIGHT SECTION)       */}
      {/* ================================================================= */}
      <section className="py-14 sm:py-20 bg-white text-[#111827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Coral Transform Stage: Live Code-to-Layout Interactive Demo */}
          <div data-aos="fade-right" className="lg:col-span-6 px-3 sm:px-6 flex justify-center">
            <div className="relative w-full max-w-[475px] lg:pl-16 perspective-showcase py-3">
              {/* Left Floating Vertical Tool Dock */}
              <div className="hidden lg:flex flex-col items-center gap-3 p-2.5 rounded-2xl shadow-lg border bg-white border-slate-100 text-slate-500 absolute top-10 left-0 z-20 animate-float-reverse">
                <span className="w-7 h-7 rounded-xl bg-[#EEF2FF] text-[#3B66FF] flex items-center justify-center">
                  <Code2 className="w-3.5 h-3.5" />
                </span>
                <LayoutGrid className="w-3.5 h-3.5" />
                <Eye className="w-3.5 h-3.5" />
                <Monitor className="w-3.5 h-3.5 text-[#FF6B4A]" />
              </div>

              <div className="tilted-window-3d relative rounded-[28px] overflow-hidden bg-gradient-to-br from-[#FF7552] via-[#FF5E3A] to-[#EA4C2A] p-5 sm:p-6 shadow-[0_28px_64px_rgba(255,94,58,0.28)] border border-white/25">
                {/* Interactive Mode Toggle inside Coral Stage */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-1.5 text-white">
                    <Code2 className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-mono uppercase tracking-wider font-semibold">
                      layout-fix.css
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowStageFixPreview(prev => !prev)}
                    className="h-7 px-3 rounded-full bg-white/95 hover:bg-white text-[#111827] text-[11px] font-semibold shadow-sm cursor-pointer transition-transform hover:scale-105 shrink-0"
                  >
                    {showStageFixPreview ? 'Show Broken Starter' : 'Apply CSS Fix'}
                  </button>
                </div>

                {/* Top Code Snippet Window */}
                <div className="relative rounded-2xl bg-[#0F1624] border border-white/15 p-3.5 font-mono text-[11px] leading-relaxed text-slate-200 overflow-hidden mb-4 shadow-lg">
                  <div
                    aria-hidden="true"
                    className="animate-code-scan pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-transparent via-[#3B66FF]/20 to-transparent"
                  />
                  <div className="text-slate-400">.studio-nav {'{'}</div>
                  <div className={`pl-3 transition-colors duration-300 ${showStageFixPreview ? 'text-emerald-300' : 'text-rose-300'}`}>
                    display: {showStageFixPreview ? 'flex' : 'block'};
                  </div>
                  <div className={`pl-3 transition-colors duration-300 ${showStageFixPreview ? 'text-emerald-300' : 'text-amber-300'}`}>
                    justify-content: {showStageFixPreview ? 'space-between' : 'flex-start'};
                  </div>
                  <div className={`pl-3 transition-colors duration-300 ${showStageFixPreview ? 'text-sky-300' : 'text-slate-500'}`}>
                    gap: {showStageFixPreview ? '12px' : '0px'};
                  </div>
                  <div className="text-slate-400">{'}'}</div>
                </div>

                {/* Bottom Animated Live Preview Transformation Box */}
                <div className="rounded-2xl bg-white p-3.5 shadow-inner border border-white/50">
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-2.5">
                    <span>LIVE RENDER</span>
                    <span className={showStageFixPreview ? 'text-emerald-600 font-semibold' : 'text-rose-500 font-semibold'}>
                      {showStageFixPreview ? 'ALIGNED FLEX ROW' : 'UNALIGNED STACK'}
                    </span>
                  </div>

                  <div
                    className={`rounded-xl bg-[#F7F8FC] border border-slate-200/80 p-2.5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      showStageFixPreview
                        ? 'flex items-center justify-between gap-2'
                        : 'flex flex-col items-start gap-1'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-md bg-[#FF6B4A] shrink-0 transition-transform duration-500" />
                      <span className="h-2.5 w-14 rounded bg-slate-800 transition-all duration-500" />
                    </div>
                    <div
                      className={`flex items-center gap-1.5 transition-all duration-500 ${
                        showStageFixPreview ? 'translate-x-0' : 'translate-x-2 opacity-75'
                      }`}
                    >
                      <span className="h-2 w-8 rounded bg-slate-300" />
                      <span className="h-2 w-8 rounded bg-slate-300" />
                      <span className="h-5 px-2 rounded-full bg-[#3B66FF] text-white text-[9px] font-semibold flex items-center">
                        CTA
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Clean Floating Status & CSS Hint Pills Beneath the Tilted Card */}
              <div className="mt-7 relative z-20 flex flex-wrap items-center justify-between gap-3">
                {/* Equalizer Rule Status */}
                <div className="rounded-2xl px-3.5 py-2 shadow-lg border bg-white border-slate-100 text-slate-900 flex items-center gap-2.5">
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                      showStageFixPreview
                        ? 'bg-emerald-500/15 text-emerald-500'
                        : 'bg-[#FFF1EE] text-[#FF6B4A]'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </span>
                  <div className="flex items-end gap-1 h-4">
                    {[0, 120, 240, 80, 200, 140].map((delay, idx) => (
                      <span
                        key={idx}
                        style={{ animationDelay: `${delay}ms` }}
                        className={`w-1 rounded-full animate-eq-bar ${
                          showStageFixPreview
                            ? idx < 5
                              ? 'h-4 bg-emerald-500'
                              : 'h-2.5 bg-slate-300'
                            : idx < 2
                              ? 'h-3 bg-[#FF6B4A]'
                              : 'h-2 bg-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span
                    className={`text-[11px] font-mono font-semibold ${
                      showStageFixPreview ? 'text-emerald-600' : 'text-[#FF6B4A]'
                    }`}
                  >
                    {showStageFixPreview ? '3 / 3 Passed' : '1 / 3 Pending'}
                  </span>
                </div>

                {/* Live Rule Hint Chip */}
                <div className="rounded-2xl px-3.5 py-2 shadow-lg border bg-white border-slate-100 text-slate-900 flex items-center gap-2.5 animate-float-slow">
                  <span className="w-7 h-7 rounded-xl bg-[#FFF1EE] text-[#FF6B4A] flex items-center justify-center shrink-0">
                    <Code2 className="w-3.5 h-3.5" />
                  </span>
                  <div className="text-left">
                    <div className="text-[11px] font-bold">CSS Hint</div>
                    <div className="text-[10px] font-mono text-slate-400">display: flex;</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Application Copy */}
          <div data-aos="fade-left" className="lg:col-span-6 space-y-6">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#FF6B4A] font-semibold">
              Side-by-Side Practice Workflow
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.12] text-[#111827]">
              Fix broken starter code. <br />
              Verify every{' '}
              <span className="font-cursive font-bold text-[1.16em] text-[#3B66FF]">layout shift</span>{' '}
              live.
            </h2>

            <p className="text-sm sm:text-base leading-relaxed max-w-lg text-slate-500">
              Open any HTML, CSS, or Bootstrap template to repair alignment bugs on the left while
              comparing the Target Reference and responsive Live Preview on the right — or upload your
              own UI screenshot to practice directly.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onResumePractice}
                className="btn-accent px-7 py-3 text-sm font-semibold cursor-pointer"
              >
                Open Workspace
              </button>

              <button
                type="button"
                onClick={onOpenUploadModal}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold border border-slate-200 bg-white text-slate-700 hover:border-[#3B66FF]/50 cursor-pointer transition-colors"
              >
                <Upload className="w-4 h-4 text-[#3B66FF]" />
                <span>Upload Custom Template</span>
              </button>
            </div>

            <div className="pt-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: 'Target vs Live diff', icon: LayoutGrid, tint: 'bg-[#EEF2FF] text-[#3B66FF]' },
                { label: 'Desktop & 375px testing', icon: Eye, tint: 'bg-[#FFF1EE] text-[#FF6B4A]' },
                { label: 'Screenshot & HTML upload', icon: Upload, tint: 'bg-[#E6FBFC] text-[#0891B2]' }
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    data-aos="fade-up"
                    data-aos-delay={idx * 90}
                    className="flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 border bg-[#F7F8FC] border-slate-100 transition-transform hover:-translate-y-0.5"
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${item.tint}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-medium leading-snug text-slate-700">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Flowing S-Wave Into 5-Card Frontend Tech Stack */}
      <SectionTransition
        variant="s-wave"
        bgClass="bg-white"
        fill="#F6F7FB"
      />

      {/* ================================================================= */}
      {/* 4. CURVED WAVE 5-STACK FRONTEND CARDS (SOFT STUDIO LIGHT)          */}
      {/* ================================================================= */}
      <section className="pt-12 pb-18 sm:pt-16 sm:pb-22 relative overflow-x-clip bg-[#F6F7FB] text-[#111827]">
        {/* Soft Blush Center Watermark Shape & Concentric Hairline Rings (Vertically Feathered) */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 pointer-events-none"
          style={{
            maskImage: 'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)'
          }}
        >
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/3 w-72 h-72 rounded-[44px] rotate-6 bg-[#FFF1EE]/90" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full border border-slate-200/70" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[780px] rounded-full border border-slate-200/50" />
        </div>

        {/* Undulating Background Wave Line Linking Cards */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 220"
          fill="none"
          className="hidden lg:block absolute left-1/2 top-[58%] -translate-x-1/2 -translate-y-1/2 w-full max-w-6xl pointer-events-none opacity-80"
        >
          <path
            d="M30 155 C 210 190, 320 110, 480 125 C 660 142, 740 70, 930 120 C 1060 152, 1130 95, 1185 80"
            stroke="rgba(148, 163, 184, 0.42)"
            strokeWidth="2"
          />
        </svg>

        {/* Floating Accent Dots */}
        <span className="hidden sm:block absolute top-16 left-[18%] w-3.5 h-3.5 rounded-full bg-[#3B66FF] animate-float-slow pointer-events-none" />
        <span className="hidden sm:block absolute top-24 right-[18%] w-3.5 h-3.5 rounded-full bg-[#FF6B4A] animate-float-reverse pointer-events-none" />
        <span className="hidden sm:block absolute bottom-12 left-[31%] w-2.5 h-2.5 rounded-full bg-[#1E1B4B] animate-float-reverse pointer-events-none" />
        <span className="hidden sm:block absolute bottom-14 right-[32%] w-2.5 h-2.5 rounded-full bg-[#38BDF8] animate-float-slow pointer-events-none" />

        <div data-aos="fade-up" className="max-w-6xl mx-auto px-4 sm:px-6 text-center space-y-12 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight max-w-xl mx-auto text-[#111827]">
            Practice core frontend{' '}
            <span className="font-cursive font-bold text-[1.16em] text-[#FF6B4A]">craft</span> <br />
            from HTML to React JS
          </h2>

          <div className="flex flex-wrap justify-center gap-4 sm:gap-5 lg:grid lg:grid-cols-5 items-center pt-2 pb-10">
            {STACK_SHOWCASE_CARDS.map((card, idx) => (
              <button
                key={card.id}
                type="button"
                data-aos="zoom-in-up"
                data-aos-delay={idx * 75}
                onClick={() => {
                  if (card.catalogCat === 'WORKSPACE') {
                    if (onResumePractice) onResumePractice();
                  } else if (onOpenCatalog) {
                    onOpenCatalog(card.catalogCat);
                  }
                }}
                className={`group w-[calc(50%-8px)] sm:w-[196px] lg:w-full rounded-[24px] px-4 py-6 border text-center cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${card.tilt} hover:rotate-0 hover:-translate-y-2 hover:scale-[1.04] bg-white border-slate-100/90 shadow-[0_18px_40px_rgba(15,23,42,0.075)] hover:shadow-[0_24px_52px_rgba(59,102,255,0.14)]`}
              >
                <div
                  className={`w-16 h-16 mx-auto rounded-full ring-4 flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-105 ${card.circleBg}`}
                >
                  <TechStackEmblem id={card.id} />
                </div>

                <div className="font-bold text-sm sm:text-base tracking-tight mb-2 text-[#111827]">
                  {card.title}
                </div>

                <span className="inline-block px-3 py-1 rounded-full text-[11px] font-medium bg-[#F1F5F9] text-slate-600">
                  {card.pill}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Inverted Arch Trough Into Clean White Studio Topic Marquee */}
      <SectionTransition
        variant="valley-dip"
        bgClass="bg-[#F6F7FB]"
        fill="#FFFFFF"
      />

      {/* ================================================================= */}
      {/* 5. INTERACTIVE FANNED STACK CURRICULUM DECK (VIDEO-MATCHED)       */}
      {/* ================================================================= */}
      <section className="py-14 sm:py-20 relative overflow-x-clip bg-white text-[#111827]">
        <div
          aria-hidden="true"
          className="studio-grid-bg absolute inset-0 pointer-events-none"
          style={{
            maskImage: 'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)'
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[12%] left-[12%] w-[360px] h-[280px] rounded-full bg-[#3B66FF]/5 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[12%] right-[12%] w-[360px] h-[280px] rounded-full bg-[#FF6B4A]/5 blur-3xl"
        />

        <div data-aos="fade-up" className="relative z-10 max-w-[1400px] mx-auto px-2 sm:px-6 space-y-6">
          <div className="text-center space-y-2.5 max-w-2xl mx-auto px-2 sm:px-0">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#3B66FF] font-semibold">
              Curated Curriculum Library
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-[#111827]">
              HTML, CSS &amp; Bootstrap <br />
              templates{' '}
              <span className="font-cursive font-bold text-[1.18em] text-[#FF6B4A]">ready to practice</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Scroll or swipe sideways across the deck, or click any card to jump directly into code editing and target comparison.
            </p>
          </div>

          <CurriculumCardStack
            items={CURRICULUM_DECK_ITEMS}
            onSelect={(id) => {
              if (id === 'custom-builder') {
                if (onOpenUploadModal) onOpenUploadModal();
              } else if (onOpenItem) {
                onOpenItem(id);
              } else {
                onResumePractice();
              }
            }}
          />
        </div>
      </section>

      {/* Sculpted Multi-Crest Wave Into Cobalt Mist Template Previewer */}
      <SectionTransition
        variant="soft-crest"
        bgClass="bg-white"
        fill="#EFF3FF"
      />

      {/* ================================================================= */}
      {/* 6. INTERACTIVE CHALLENGE TRACK SELECTOR (SOFT LIGHT COBALT)       */}
      {/* ================================================================= */}
      <section className="py-14 sm:py-22 relative overflow-x-clip bg-[#EFF3FF] text-[#111827]">
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 pointer-events-none"
          style={{
            maskImage: 'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)'
          }}
        >
          <div className="absolute -left-48 top-12 w-[560px] h-[560px] rounded-full border border-[#3B66FF]/10" />
          <div className="absolute -left-32 top-28 w-[420px] h-[420px] rounded-full border border-[#3B66FF]/10" />
        </div>

        <div data-aos="fade-up" className="max-w-5xl mx-auto px-4 sm:px-6 space-y-9 relative z-10">
          <div className="text-center space-y-5">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111827]">
              Preview a{' '}
              <span className="font-cursive font-bold text-[1.16em] text-[#3B66FF]">template</span> <br />
              before you{' '}
              <span className="font-cursive font-bold text-[1.16em] text-[#FF6B4A]">open it</span>
            </h2>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {[
                { id: 'ALL', label: '#All' },
                { id: 'HTML', label: '#HTML' },
                { id: 'CSS', label: '#CSS' },
                { id: 'BOOTSTRAP', label: '#Bootstrap' }
              ].map((tag) => {
                const isActive = selectedTrackFilter === tag.id;
                return (
                  <button
                    key={tag.id}
                    type="button"
                    onClick={() => {
                      setSelectedTrackFilter(tag.id);
                      const first = FRONTEND_TEMPLATES.find((t) => tag.id === 'ALL' || t.category === tag.id);
                      if (first) setSelectedTemplateId(first.id);
                    }}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#3B66FF] text-white border-[#3B66FF]'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-[#3B66FF]/50'
                    }`}
                  >
                    {tag.label}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => onOpenCatalog && onOpenCatalog(selectedTrackFilter)}
                className="w-8 h-8 rounded-full border border-slate-200 bg-white text-slate-600 hover:border-[#3B66FF] flex items-center justify-center cursor-pointer transition-colors"
                title="View full catalog"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <div data-aos="fade-right" className="md:col-span-6 space-y-3 flex flex-col justify-between">
              {visibleTrackTemplates.map((tpl) => {
                const isSelected = activeShowcaseTemplate?.id === tpl.id;
                const rowThumb = GENRE_BG_IMAGES[tpl.id] || cssFlexboxCardImg;
                return (
                  <div
                    key={tpl.id}
                    onClick={() => setSelectedTemplateId(tpl.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedTemplateId(tpl.id);
                      }
                    }}
                    className={`rounded-2xl px-4 py-3 border flex items-center justify-between gap-3 cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-white border-[#3B66FF] shadow-[0_12px_28px_rgba(59,102,255,0.12)]'
                        : 'bg-white border-slate-100 shadow-2xs hover:border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={rowThumb}
                        alt={tpl.title}
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                        className="w-9 h-9 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-semibold truncate text-[#111827]">{tpl.title}</div>
                        <div className="text-[11px] font-mono text-slate-400 truncate">
                          {tpl.category} • {tpl.difficulty}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onOpenItem) onOpenItem(tpl.id);
                      }}
                      className="w-8 h-8 rounded-full bg-[#FF6B4A] hover:bg-[#F25532] text-white flex items-center justify-center shrink-0 shadow-sm cursor-pointer transition-transform hover:scale-105"
                      title={`Practice ${tpl.title}`}
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Right Interactive Preview Card */}
            <div data-aos="fade-left" className="md:col-span-6 flex">
              <div
                key={activeShowcaseTemplate?.id}
                className="animate-soft-fade-up w-full h-[304px] sm:h-[316px] rounded-3xl overflow-hidden relative shadow-xl group border border-white/20 bg-gradient-to-br from-[#FF5E3A] via-[#EC4899] to-[#4F46E5]"
              >
                {showLivePreviewCard ? (
                  <div className="w-full h-full bg-white p-2.5 flex flex-col">
                    <div className="flex-1 rounded-2xl overflow-hidden border border-slate-100">
                      <iframe
                        title={activeShowcaseTemplate?.title || 'Template Target Preview'}
                        srcDoc={buildMiniSrcDoc(
                          activeShowcaseTemplate?.errorlessHtml || '',
                          activeShowcaseTemplate?.category === 'BOOTSTRAP'
                        )}
                        className="w-[150%] h-[150%] origin-top-left scale-[0.667] border-0 pointer-events-none"
                        sandbox=""
                        tabIndex={-1}
                      />
                    </div>
                  </div>
                ) : (
                  <img
                    src={activePreviewImage}
                    alt={activeShowcaseTemplate?.title || 'Practice template'}
                    onError={(e) => { e.currentTarget.style.opacity = '0'; }}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />

                <button
                  type="button"
                  onClick={() => setShowLivePreviewCard(prev => !prev)}
                  className="w-12 h-12 rounded-full bg-[#FF6B4A]/90 hover:bg-[#FF6B4A] text-white backdrop-blur-md flex items-center justify-center shadow-xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform hover:scale-110 z-20"
                  title={showLivePreviewCard ? 'Show Card Artwork' : 'Toggle Live HTML Target Preview'}
                >
                  {showLivePreviewCard ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                </button>

                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 z-20">
                  <div className="text-white min-w-0">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-white/80">
                      {activeShowcaseTemplate?.category}
                    </div>
                    <div className="text-sm font-bold truncate">{activeShowcaseTemplate?.title}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => (onOpenItem ? onOpenItem(activeShowcaseTemplate?.id) : onResumePractice())}
                    className="px-4 py-1.5 rounded-full bg-white text-slate-900 text-xs font-semibold hover:bg-slate-100 cursor-pointer shrink-0 shadow-sm"
                  >
                    Open →
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => onOpenCatalog && onOpenCatalog(selectedTrackFilter)}
              className="btn-accent px-8 py-3 text-xs sm:text-sm font-semibold cursor-pointer"
            >
              Browse All Challenges
            </button>
          </div>
        </div>
      </section>

      {/* Upward Curved Horizon Returning to Clean White FAQ Stage */}
      <SectionTransition
        variant="arch-reverse"
        bgClass="bg-[#EFF3FF]"
        fill="#FFFFFF"
      />

      {/* ================================================================= */}
      {/* 7. FREQUENTLY ASKED QUESTIONS (CRISP WHITE SECTION)                */}
      {/* ================================================================= */}
      <section id="faq-section" className="relative z-10 py-14 sm:py-20 scroll-mt-20 bg-white text-[#111827]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="text-center space-y-2.5 max-w-xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111827]">
              Frequently Asked{' '}
              <span className="font-cursive font-bold text-[1.16em] text-[#3B66FF]">Questions</span>
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-500">
              Quick answers on how CodeSpot challenges, custom template uploads, and layout checks work.
            </p>
          </div>

          <div className="space-y-3.5">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIndices.includes(idx);
              const triggerId = `faq-trigger-${idx}`;
              const panelId = `faq-panel-${idx}`;
              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl border transition-colors duration-200 overflow-hidden ${
                    isOpen
                      ? 'bg-white border-[#3B66FF]/25 shadow-[0_12px_30px_rgba(59,102,255,0.08)]'
                      : 'bg-[#F7F8FC] border-slate-100 hover:bg-white hover:border-slate-200/80'
                  }`}
                >
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleFaqItem(idx)}
                    className="w-full px-5 sm:px-6 py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B66FF]/40 rounded-2xl"
                  >
                    <span className="text-sm sm:text-base font-bold tracking-tight text-[#111827]">{faq.question}</span>
                    <span
                      aria-hidden="true"
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                        isOpen
                          ? 'bg-[#FF6B4A] text-white'
                          : 'bg-white text-slate-600 border border-slate-200'
                      }`}
                    >
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
                    }`}
                  >
                    <div className="overflow-hidden min-h-0">
                      <div className="px-5 sm:px-6 pb-5 pt-0.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Deep Studio Wave Transition Into Dark Obsidian-Slate Footer */}
      <SectionTransition
        variant="footer-wave"
        bgClass="bg-white"
        fill="#0F172A"
      />

      {/* ================================================================= */}
      {/* 8. CLEAN DARK STUDIO FOOTER WITH LIGHT BACKGROUND WATERMARK       */}
      {/* ================================================================= */}
      <footer className="relative overflow-hidden bg-[#0F172A] text-slate-400 pt-12 pb-6 sm:pt-16 sm:pb-8 text-sm">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="relative z-10 flex flex-col md:flex-row md:items-start md:justify-between gap-10 lg:gap-12">
            {/* Brand Summary */}
            <div className="space-y-4 max-w-md">
              <CodeSpotLogo variant="dark" />
              <p className="text-sm sm:text-[15px] leading-relaxed text-slate-400">
                Frontend Practice Studio for HTML, CSS, Bootstrap &amp; Custom Template Challenges.
              </p>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B4A]" />
                <span>Interactive Layout Verification</span>
              </div>
            </div>

            {/* Aligned Link Columns */}
            <div className="grid grid-cols-2 gap-12 sm:gap-20 md:gap-24 shrink-0">
              {/* Navigation Column */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Navigation
                </h3>
                <ul className="space-y-3.5 text-sm sm:text-[15px] font-medium text-slate-300">
                  <li>
                    <button
                      type="button"
                      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                      className="hover:text-[#FF6B4A] transition-colors cursor-pointer"
                    >
                      Home
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenCatalog && onOpenCatalog('ALL')}
                      className="hover:text-[#FF6B4A] transition-colors cursor-pointer"
                    >
                      Challenges
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onResumePractice}
                      className="hover:text-[#FF6B4A] transition-colors cursor-pointer"
                    >
                      Workspace
                    </button>
                  </li>
                  <li>
                    <a
                      href="#faq-section"
                      onClick={handleScrollToFaq}
                      className="hover:text-[#FF6B4A] transition-colors cursor-pointer"
                    >
                      FAQ
                    </a>
                  </li>
                </ul>
              </div>

              {/* Tracks & Tools Column */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Tracks &amp; Tools
                </h3>
                <ul className="space-y-3.5 text-sm sm:text-[15px] font-medium text-slate-300">
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenCatalog && onOpenCatalog('HTML')}
                      className="hover:text-[#60A5FA] transition-colors cursor-pointer"
                    >
                      HTML Track
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenCatalog && onOpenCatalog('CSS')}
                      className="hover:text-[#60A5FA] transition-colors cursor-pointer"
                    >
                      CSS Track
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenCatalog && onOpenCatalog('BOOTSTRAP')}
                      className="hover:text-[#60A5FA] transition-colors cursor-pointer"
                    >
                      Bootstrap Track
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenUploadModal}
                      className="hover:text-[#60A5FA] transition-colors cursor-pointer"
                    >
                      Custom Builder
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Large Light Background Brand Watermark */}
        <div
          aria-hidden="true"
          className="relative z-0 pointer-events-none select-none w-full max-w-[1440px] mx-auto px-3 sm:px-6 mt-5 sm:-mt-3"
        >
          <svg viewBox="0 0 1200 245" className="w-full h-auto block overflow-visible">
            <defs>
              <linearGradient id="showcase-footer-watermark" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.14" />
                <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.065" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.015" />
              </linearGradient>
            </defs>
            <text
              x="600"
              y="192"
              textAnchor="middle"
              fill="url(#showcase-footer-watermark)"
              style={{
                fontFamily: 'var(--font-eagle), "Eagle Lake", cursive',
                fontWeight: 400,
                fontSize: '164px',
                letterSpacing: '0.04em'
              }}
            >
              CODESPOT
            </text>
          </svg>
        </div>
      </footer>
    </main>
  );
}
