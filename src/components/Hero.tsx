import React, { useState, useEffect, useRef } from 'react';
import { QuoteRequest } from '../types';
import { ArrowRight, ChevronLeft, ChevronRight, Compass, ShieldCheck, Star, Users, Play, Pause } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { motion, AnimatePresence } from 'motion/react';

// Smooth counting animation component using IntersectionObserver
function AnimatedCounter({ value, duration = 1500, suffix = '', prefix = '' }: { value: number; duration?: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    const currentEl = elementRef.current;
    
    if (currentEl) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(currentEl);
    }

    return () => {
      if (observer && currentEl) {
        observer.unobserve(currentEl);
      }
    };
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    let start = 0;
    const end = value;
    if (start === end) return;

    const startTime = performance.now();
    let animationFrameId: number;

    const updateCount = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function - easeOutQuad
      const easeProgress = progress * (2 - progress);
      
      const currentCount = Math.floor(easeProgress * (end - start) + start);
      setCount(currentCount);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(updateCount);
      } else {
        setCount(end);
      }
    };

    animationFrameId = requestAnimationFrame(updateCount);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [hasAnimated, value, duration]);

  return (
    <span ref={elementRef} className="tabular-nums inline-block">
      {prefix}{count}{suffix}
    </span>
  );
}

interface HeroProps {
  onQuoteSubmit: (req: QuoteRequest) => void;
  onNavigate: (page: string) => void;
}

export default function Hero({ onQuoteSubmit, onNavigate }: HeroProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState('');
  const videoRef = useRef<HTMLVideoElement>(null);
  const { language, t } = useLanguage();

  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying]);

  // Ticking clock for the "Live Status Tracker" card
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const slides = language === 'en' ? [
    {
      index: '01/03',
      title: 'THE MOST TRUSTED WAY TO SHIP & DEPLOY OPERATORS',
      highlight: 'OCEAN FREIGHT & CLEARING',
      desc: 'Seamless maritime logistics connecting Freetown with major global corridors, with complete port husbanding and fast customs clearance.',
      badge: 'Maritime Logistics',
      thumbnail: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&q=80&w=300',
    },
    {
      index: '02/03',
      title: 'HEAVY TRUCKING FLEET NAVIGATING CHALLENGING TERRAIN',
      highlight: 'LAND HAULAGE & RIGS',
      desc: 'Certified heavy vehicle drivers and active GPS-monitored trucks connecting coastal ports to inland mining sites safely.',
      badge: 'Heavy Haulage',
      thumbnail: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=300',
    },
    {
      index: '03/03',
      title: 'VETTED MANPOWER RECRUITED FOR GLOBAL STANDARDS',
      highlight: 'CERTIFIED SITE CREWS',
      desc: 'Background-checked, certified heavy operators, safety officers, and technicians deployed to high-scale industrial sites.',
      badge: 'Vetted Manpower',
      thumbnail: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=300',
    },
  ] : [
    {
      index: '01/03',
      title: 'LE MOYEN LE PLUS FIABLE POUR EXPÉDIER & DÉPLOYER DES OPÉRATEURS',
      highlight: 'FRET MARITIME & DÉDOUANEMENT',
      desc: 'Logistique maritime fluide reliant Freetown aux principaux corridors mondiaux, avec consignation portuaire complète et dédouanement douanier rapide.',
      badge: 'Logistique Maritime',
      thumbnail: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&q=80&w=300',
    },
    {
      index: '02/03',
      title: 'FLOTTE DE CAMIONS LOURDS NAVIGUANT SUR DES TERRAINS DIFFICILES',
      highlight: 'TRANSPORT ROUTIER & REMORQUES',
      desc: 'Chauffeurs de poids lourds qualifiés et camions surveillés par GPS reliant les ports côtiers aux chantiers miniers de l\'intérieur.',
      badge: 'Transport Lourd',
      thumbnail: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=300',
    },
    {
      index: '03/03',
      title: 'MAIN-D’ŒUVRE SÉLECTIONNÉE POUR LES STANDARDS INTERNATIONAUX',
      highlight: 'ÉQUIPES DE SITE CERTIFIÉES',
      desc: 'Opérateurs d\'engins lourds certifiés, agents de sécurité et techniciens qualifiés et contrôlés, déployés sur des sites industriels.',
      badge: 'Main-d\'œuvre Qualifiée',
      thumbnail: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=300',
    },
  ];

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const renderSliderInteractionBar = () => {
    return (
      <div className="w-full max-w-md flex flex-col sm:flex-row items-start sm:items-center justify-between bg-white/5 border border-white/10 p-4 sm:p-5 rounded-2xl shadow-xl backdrop-blur-md gap-4">
        {/* Left controller: Arrows, index number, slide text */}
        <div className="flex items-center space-x-4">
          {/* Arrows Box */}
          <div className="flex bg-white/5 border border-white/10 rounded-xl overflow-hidden shadow-sm">
            <button
              onClick={handlePrevSlide}
              className="p-3 hover:bg-white/10 transition-colors text-white cursor-pointer border-r border-white/10"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={handleNextSlide}
              className="p-3 hover:bg-white/10 transition-colors text-white cursor-pointer"
              aria-label="Next Slide"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Index indicator */}
          <div className="flex flex-col justify-center">
            <span className="font-display font-black text-lg text-[#0084C2] tracking-tight leading-none">
              {slides[activeSlide].index}
            </span>
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-300 mt-1">
              {t('hero.enjoy')}
            </span>
          </div>
        </div>

        {/* Slider interactive preview item */}
        <div className="flex items-center space-x-3 bg-white/5 border border-white/10 rounded-xl p-2 pr-4 w-full sm:w-auto shadow-inner">
          <img
            src={slides[(activeSlide + 1) % slides.length].thumbnail}
            alt="Next service preview"
            className="h-10 w-16 object-cover rounded-lg border border-white/10"
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col">
            <span className="text-[9px] font-mono uppercase tracking-widest text-[#0084C2] font-black">{t('hero.next')}</span>
            <span className="text-xs font-bold text-white truncate max-w-[120px]">
              {slides[(activeSlide + 1) % slides.length].badge}
            </span>
          </div>
        </div>
      </div>
    );
  };

  const renderLiveStatusTracker = () => {
    return (
      <div className="w-full max-w-md bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 shadow-xl backdrop-blur-md relative overflow-hidden flex flex-col justify-between">
        {/* Header inside Tracker */}
        <div className="flex justify-between items-center pb-3 border-b border-white/10">
          <div className="flex items-center space-x-2">
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-[10px] font-mono tracking-widest text-emerald-400 font-extrabold uppercase">
              {t('hero.live_control')}
            </span>
          </div>
          <div className="text-[10px] font-mono text-slate-300 flex items-center space-x-1.5 font-semibold">
            <span className="w-1.5 h-1.5 bg-[#0084C2] rounded-full inline-block" />
            <span>FNA TIME: <span className="text-white font-bold">{currentTime || '12:30'}</span></span>
          </div>
        </div>

        {/* Status Content */}
        <div className="flex items-center justify-between pt-3 gap-3">
          <div className="flex items-center space-x-3.5">
            {/* Floating Circle Avatar */}
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100"
                alt="Active Operations Dispatcher"
                className="h-11 w-11 rounded-full object-cover border-2 border-[#0084C2] shadow-sm"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-emerald-500 border-2 border-white" />
            </div>
            <div className="space-y-0.5">
              <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">{t('hero.delivery_solutions')}</h4>
              <span className="text-[10px] text-slate-300 block font-semibold">{t('hero.fleet_status')}</span>
            </div>
          </div>

          {/* Micro-stat indicators */}
          <div className="text-right flex flex-col justify-center">
            <span className="font-mono text-xs text-brand-gold font-black">{t('hero.secure_pct')}</span>
            <span className="text-[9px] uppercase tracking-wider text-slate-300 block font-bold">{t('hero.zero_harm')}</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div id="hero-system" className="relative min-h-screen flex flex-col justify-between bg-gradient-to-br from-[#00091d] via-[#001438] to-[#001e4e] pt-[130px] text-white overflow-hidden">
      
      {/* 1. Full-screen Cinematic Video Background Loop */}
      <div className="absolute inset-0 z-0 w-full h-full overflow-hidden">
        <video
          ref={videoRef}
          id="hero-bg-video"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 scale-[1.01]"
          style={{ opacity: 0.12 }}
        >
          <source
            src="https://vjs.zencdn.net/v/oceans.mp4"
            type="video/mp4"
          />
        </video>
        
        {/* Soft elegant deep dark blue overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#00091d]/85 via-[#001438]/60 to-[#00091d]/90 z-0 pointer-events-none" />
        
        {/* Floating gradient abstract blobs */}
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[#0084C2]/15 rounded-full blur-[140px] pointer-events-none mix-blend-screen animate-pulse-slow" />
        <div className="absolute bottom-10 -left-40 w-[500px] h-[500px] bg-brand-gold/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
        
        {/* Micro Dot Grid Overlay for technical design depth */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:24px_24px] opacity-45 pointer-events-none" />

        {/* Abstract Vector Graphic Waves */}
        <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M-200 400 C400 300, 800 600, 1600 300 L1600 1200 L-200 1200 Z" fill="url(#heroWaveGrad)" />
          <defs>
            <linearGradient id="heroWaveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#009BE2" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#ff9224" stopOpacity="0.0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Floating Video Control (Play/Pause) */}
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className="absolute top-[135px] right-6 z-20 flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 transition-all text-white hover:scale-105 cursor-pointer shadow-sm"
        title={isPlaying ? "Pause cinematic background loop" : "Play cinematic background loop"}
      >
        {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-white" />}
      </button>

      {/* 2. Main Hero Content Layer with Slide Transitions & Sidebar Control Widget */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12 w-full flex-grow flex flex-col justify-center py-10">
        
        {/* Hero Mid Grid: Flowing layout containing Headings, Slider Card, Buttons, and Live status tracker */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 gap-x-8 lg:gap-x-12 items-start mt-8 md:mt-16 w-full">
          
          {/* Left Column: Text Content & Action Callouts stacked naturally */}
          <div className="lg:col-span-7 flex flex-col justify-between text-left space-y-8">
            <div className="space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="space-y-6"
                >
                  {/* Eyebrow Pill */}
                  <div className="inline-flex items-center space-x-2.5 bg-[#0084C2]/20 border border-[#0084C2]/35 px-4 py-2 rounded-full text-[#0084C2] text-[10px] font-black tracking-widest uppercase shadow-md">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0084C2] animate-ping" />
                    <span>{slides[activeSlide].badge} • {t('hero.eyebrow')}</span>
                  </div>

                  {/* Massive Display Heading */}
                  <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[0.95] text-white uppercase max-w-5xl">
                    {slides[activeSlide].title}
                  </h1>

                  {/* Highlight Sub-headline */}
                  <p className="font-display text-base sm:text-lg font-black tracking-widest text-[#0084C2] uppercase">
                    {slides[activeSlide].highlight}
                  </p>

                  {/* Subheading (Description) */}
                  <p className="font-sans text-xs sm:text-sm md:text-base leading-relaxed text-slate-300 max-w-2xl font-medium">
                    {slides[activeSlide].desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Mobile Slider Interaction Bar (placed before buttons on mobile) */}
            <div className="block lg:hidden w-full max-w-md pt-2">
              {renderSliderInteractionBar()}
            </div>

            {/* Mobile Live Status Tracker Card (placed before buttons on mobile for easy navigation) */}
            <div className="block lg:hidden w-full max-w-md pt-2">
              {renderLiveStatusTracker()}
            </div>

            {/* Left Column Bottom: Action Callouts (scaled down elegantly on mobile) */}
            <div className="pt-2 lg:pt-4">
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button
                  onClick={() => onNavigate('contact')}
                  className="bg-brand-gold hover:bg-brand-gold-hover text-brand-navy font-display font-extrabold px-5 py-3 sm:px-6 sm:py-3.5 md:px-8 md:py-4.5 rounded-xl text-[10px] sm:text-[11px] md:text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center space-x-2.5 cursor-pointer shadow-lg shadow-brand-gold/25 hover:scale-[1.02]"
                >
                  <span>{t('hero.cta_consult')}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => onNavigate('services')}
                  className="border border-white/25 hover:border-[#0084C2] text-white hover:text-[#0084C2] bg-white/5 hover:bg-white/10 font-display font-bold px-5 py-3 sm:px-6 sm:py-3.5 md:px-8 md:py-4.5 rounded-xl text-[10px] sm:text-[11px] md:text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer hover:scale-[1.02] shadow-md"
                >
                  <span>{t('hero.cta_explore')}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Slider & Live Status Tracker stacked closely and beautifully */}
          <div className="lg:col-span-5 w-full flex flex-col items-center lg:items-end space-y-4">
            
            {/* Desktop Slider Interaction Bar */}
            <div className="hidden lg:block w-full">
              {renderSliderInteractionBar()}
            </div>

            {/* Floating Live Status Tracker directly under Slider (Desktop Only) */}
            <div className="hidden lg:block w-full">
              {renderLiveStatusTracker()}
            </div>

          </div>

        </div>

      </div>

      {/* 4. Grounded Stat Strip with dark-blue primary matching layout */}
      <div id="hero-stat-strip" className="relative z-10 w-full bg-black/35 border-t border-white/10 backdrop-blur-md shadow-inner py-6">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-y md:divide-y-0 md:divide-x divide-white/10">
            
            <div className="flex items-center space-x-4 pt-0">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-brand-gold shadow-md">
                <Compass className="h-5 w-5" />
              </div>
              <div className="space-y-0.5">
                <span className="font-display text-xl font-black text-white tracking-tight block">
                  <AnimatedCounter value={15} suffix={language === 'en' ? ' + Years' : ' + Ans'} />
                </span>
                <span className="text-[9px] uppercase font-bold tracking-widest text-slate-300 block">{t('stats.years')}</span>
              </div>
            </div>

            <div className="flex items-center space-x-4 pt-4 md:pt-0 md:pl-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-brand-cyan shadow-md">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div className="space-y-0.5">
                <span className="font-display text-xl font-black text-white tracking-tight block">
                  <AnimatedCounter value={100} suffix="% Safe" />
                </span>
                <span className="text-[9px] uppercase font-bold tracking-widest text-slate-300 block">{t('stats.safe')}</span>
              </div>
            </div>

            <div className="flex items-center space-x-4 pt-4 md:pt-0 md:pl-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-brand-gold shadow-md">
                <Users className="h-5 w-5" />
              </div>
              <div className="space-y-0.5">
                <span className="font-display text-xl font-black text-white tracking-tight block">
                  <AnimatedCounter value={450} suffix={language === 'en' ? ' + Crew' : ' + Équipe'} />
                </span>
                <span className="text-[9px] uppercase font-bold tracking-widest text-slate-300 block">{t('stats.crew')}</span>
              </div>
            </div>

            <div className="flex items-center space-x-4 pt-4 md:pt-0 md:pl-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-brand-cyan shadow-md">
                <Star className="h-5 w-5" />
              </div>
              <div className="space-y-0.5">
                <span className="font-display text-xl font-black text-white tracking-tight block">
                  <AnimatedCounter value={120} suffix=" + Rigs" />
                </span>
                <span className="text-[9px] uppercase font-bold tracking-widest text-slate-300 block">{t('stats.rigs')}</span>
              </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}
