import React, { useState } from 'react';
import {
  Sparkles,
  Check,
  Heart,
  ArrowRight,
  Scissors,
  Globe2,
  Building,
  Award,
  Bookmark,
  ShieldCheck,
  Quote,
  Trophy,
  Users,
  MapPin
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: string) => void;
  onOpenBooking: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenBooking }) => {
  const [activeChapter, setActiveChapter] = useState<
    'all' | 'about' | 'backstory' | 'founder' | 'recognition' | 'team' | 'bridal' | 'fashionweek'
  >('all');

  return (
    <div className="pt-20 sm:pt-24 min-h-screen bg-white text-[#111827] overflow-x-hidden selection:bg-[#4A0404] selection:text-white">

      {/* ========================================================= */}
      {/* 1. EDITORIAL HERO BANNER: BRAND PHILOSOPHY                */}
      {/* ========================================================= */}
      <section className="relative py-20 sm:py-32 bg-[#0D0D0D] text-white overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal leading-tight text-white mb-6 sm:mb-8">
            A Legacy of Beauty, A Passion for You.
          </h1>


          {/* Quick action buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white text-xs uppercase tracking-[0.2em] font-semibold border border-[#4A0404] shadow-lg active:scale-95 transition-all"
            >
              <span>Book an Appointment</span>
              <ArrowRight className="w-3.5 h-3.5 text-white" />
            </button>

            <button
              onClick={() => onNavigate('locations')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs uppercase tracking-[0.2em] font-medium border border-white/30 active:scale-95 transition-all"
            >
              <span>Explore 10 Branches</span>
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. STICKY CHAPTER NAVIGATION BAR                         */}
      {/* ========================================================= */}
      <nav className="bg-white border-b border-black/10 sticky top-14 sm:top-20 z-30 shadow-sm overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-start sm:justify-center gap-1.5 sm:gap-3 py-3 min-w-max">
            {[
              { id: 'all', label: 'All Chapters' },
              { id: 'about', label: '01. About Salons' },
              { id: 'backstory', label: '02. Backstory' },
              { id: 'founder', label: '03. Who is Ramani' },
              { id: 'recognition', label: '04. Recognition' },
              { id: 'team', label: '05. Team & Location' },
              { id: 'bridal', label: '06. Bridal' },
              { id: 'fashionweek', label: '07. Fashion Week' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveChapter(tab.id as any)}
                className={`px-3.5 sm:px-5 py-2 rounded-full text-[11px] sm:text-xs uppercase tracking-wider font-semibold transition-all ${activeChapter === tab.id
                  ? 'bg-[#0D0D0D] text-white border border-black shadow-sm'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 border border-neutral-200'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* ========================================================= */}
      {/* CHAPTER 1: ABOUT RAMANI FERNANDO SALONS (Guideline Heritage) */}
      {/* ========================================================= */}
      {(activeChapter === 'all' || activeChapter === 'about') && (
        <section id="chapter-about" className="py-16 sm:py-24 bg-neutral-50 border-b border-black/10 relative">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="bg-white p-6 sm:p-12 md:p-16 rounded-3xl border border-black/10 shadow-sm relative">

              {/* Vertical running margin watermark */}
              <div className="hidden lg:flex flex-col items-center justify-between absolute right-4 top-8 bottom-8 text-[9px] uppercase tracking-[0.3em] text-neutral-400 font-mono pointer-events-none select-none write-vertical rotate-180">
                <span>2026</span>
                <span className="my-auto">RAMANI FERNANDO SALONS</span>
              </div>

              <div className="max-w-3xl">
                <div className="flex items-center gap-2 mb-6 sm:mb-8">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0D0D0D]" />
                  <span className="font-mono text-xs uppercase tracking-[0.25em] text-charcoal font-bold">
                    Chapter 01 • Heritage
                  </span>
                </div>

                {/* Exact Heading from Slide 1 */}
                <h2 className="font-mono text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-[0.08em] text-[#0D0D0D] mb-8 sm:mb-12">
                  ABOUT RAMANI FERNANDO SALONS
                </h2>

                {/* Exact Text from Slide 1 */}
                <div className="font-mono text-sm sm:text-base md:text-lg text-neutral-700 space-y-6 sm:space-y-8 leading-relaxed">
                  <p>
                    Ramani Fernando Salons is a name deeply rooted in Sri Lanka’s hair and beauty industry, built on decades of expertise, trust, and personal connection.
                  </p>

                  <p>
                    What began as a small salon in Ramani Fernando’s home has grown into a recognised destination for professional hair and beauty, while staying true to the personal relationships at the heart of the experience.
                  </p>

                  <p>
                    With a commitment to artistry and individual care, Ramani Fernando continues to bring generations of clients together through an experience that feels both personal and familiar.
                  </p>
                </div>

                <div className="mt-10 sm:mt-12 pt-6 border-t border-black/10 flex items-center gap-3 text-xs text-neutral-500">
                  <Bookmark className="w-4 h-4 text-charcoal" />
                  <span>Established in Colombo • Over 5 Decades of Continuous Artistry</span>
                </div>
              </div>

            </div>

          </div>
        </section>
      )}

      {/* ========================================================= */}
      {/* CHAPTER 2: BACKSTORY (Guideline Origins)                  */}
      {/* ========================================================= */}
      {(activeChapter === 'all' || activeChapter === 'backstory') && (
        <section id="chapter-backstory" className="py-16 sm:py-24 bg-[#0D0D0D] text-white border-b border-white/10 relative overflow-hidden">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Header */}
            <div className="mb-8 sm:mb-12 flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.25em] text-white/60 font-semibold block mb-1">
                  Chapter 02 • Origins
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white">
                  Backstory
                </h2>
              </div>
              <div className="text-right font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-white/50 hidden sm:block">
                <span>1970s — Present</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

              {/* Single Archival Photograph */}
              <div className="lg:col-span-6 space-y-4">
                <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/20 bg-white/5 group">
                  <div className="relative h-80 sm:h-[440px] md:h-[500px] overflow-hidden">
                    <img
                      src="/images/backstory_archival.jpg"
                      alt="Ramani Fernando Archival Bridal Dressing"
                      className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-charcoal bg-white px-2 py-0.5 rounded font-bold block mb-1 w-max">
                        Origins • Archival Heritage
                      </span>
                      <p className="font-serif italic text-sm sm:text-base text-white/95">
                        Ramani Fernando styling an intricate bridal look in the early years of the salon
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 text-xs text-white/80 font-medium flex items-center justify-between">
                  <span>Archival record from the Ramani Fernando retrospective</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-white/60">Est. 1976</span>
                </div>
              </div>

              {/* Exact Backstory Copy from Slide 2 */}
              <div className="lg:col-span-6 space-y-6 text-white">

                <div className="p-6 sm:p-8 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 shadow-md space-y-6">
                  <p className="font-sans text-base sm:text-lg md:text-xl font-normal leading-relaxed text-white/90">
                    Born from a passion for hair, artistry and the people behind every style, Ramani Fernando began her journey with a simple belief: <strong className="font-semibold text-white">beauty is deeply personal</strong>.
                  </p>

                  <p className="font-sans text-sm sm:text-base md:text-lg leading-relaxed text-white/75">
                    From her early training in Sri Lanka and London to decades spent shaping the industry, her journey weaves together craft, creativity and connection, creating an experience that has become part of generations of Sri Lankan women’s lives.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <span className="font-serif text-2xl font-medium text-white block mb-0.5">London & Sri Lanka</span>
                    <span className="text-xs text-white/70">Trained under global masters</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <span className="font-serif text-2xl font-medium text-white block mb-0.5">3 Generations</span>
                    <span className="text-xs text-white/70">Grandmothers, mothers & daughters</span>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </section>
      )}

      {/* ========================================================= */}
      {/* CHAPTER 3: WHO IS RAMANI FERNANDO? (Founder Biography)    */}
      {/* ========================================================= */}
      {(activeChapter === 'all' || activeChapter === 'founder') && (
        <section id="chapter-founder" className="py-16 sm:py-24 bg-white border-b border-black/10 relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">

              {/* Left Column: Exact Text from Slide 3 */}
              <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">

                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.25em] text-charcoal font-bold block mb-2">
                    Chapter 03 • The Visionary
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#0D0D0D] leading-tight">
                    Who is Ramani Fernando?
                  </h2>
                </div>

                <div className="space-y-5 text-sm sm:text-base md:text-[17px] text-neutral-700 leading-relaxed">
                  <p>
                    Ramani Fernando is a Sri Lankan hairstylist, entrepreneur, educator, and industry leader whose career spans more than five decades. Trained in Sri Lanka and later in London, she began her professional journey as a junior stylist before establishing her own salon from a small room in her home. Her passion for the craft and commitment to continuous education shaped the growth of the Ramani Fernando brand, now recognised across Sri Lanka and South Asia.
                  </p>

                  {/* Personal Saying / Philosophy by Ramani Fernando */}
                  <blockquote className="my-6 p-5 sm:p-7 rounded-2xl bg-neutral-50 border-l-4 border-black shadow-sm relative overflow-hidden">
                    <Quote className="w-8 h-8 text-black/10 absolute top-4 right-4" />
                    <p className="font-serif italic text-base sm:text-lg md:text-xl text-[#0D0D0D] leading-relaxed pr-6">
                      “It is because I enjoy every moment of it, and it still continues to be a hobby. In my mind, nothing can be a success unless you are happy and enjoy what you’re doing to the fullest.”
                    </p>
                    <div className="mt-4 pt-3 border-t border-black/10 flex items-center justify-between flex-wrap gap-2">
                      <span className="font-script text-2xl text-charcoal">Ramani Fernando</span>
                      <span className="font-work text-[10px] uppercase tracking-widest text-charcoal/80 font-semibold bg-black/5 px-2.5 py-1 rounded-full border border-black/10">
                        Founder’s Reflection
                      </span>
                    </div>
                  </blockquote>

                  <p>
                    Beyond her work as a stylist, Ramani has played an active role in developing the industry through education, judging, professional training, and setting standards for hair and beauty in Sri Lanka. She has received numerous accolades, including <strong>Woman Entrepreneur of the Year in 2006</strong>, and continues to be recognised for her contribution to the profession.
                  </p>
                </div>

                {/* Key Milestones Badges */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-3.5 rounded-xl bg-white border border-black/10">
                    <Award className="w-5 h-5 text-charcoal mb-1.5" />
                    <span className="block font-semibold text-xs text-[#0D0D0D]">Woman Entrepreneur</span>
                    <span className="text-[11px] text-neutral-500">Year 2006 Accolade</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white border border-black/10">
                    <ShieldCheck className="w-5 h-5 text-charcoal mb-1.5" />
                    <span className="block font-semibold text-xs text-[#0D0D0D]">National Standards</span>
                    <span className="text-[11px] text-neutral-500">Skills Development Auth.</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white border border-black/10">
                    <Globe2 className="w-5 h-5 text-charcoal mb-1.5" />
                    <span className="block font-semibold text-xs text-[#0D0D0D]">AHA Vice President</span>
                    <span className="text-[11px] text-neutral-500">Asian Hairdressers Assoc.</span>
                  </div>
                </div>

              </div>

              {/* Right Column: High Fashion Architectural Portrait */}
              <div className="lg:col-span-5 order-1 lg:order-2">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-black/10 bg-white">
                  <div className="relative h-[440px] sm:h-[520px] md:h-[580px] overflow-hidden">
                    <img
                      src="/images/ramani_fernando_portrait.jpg"
                      alt="Ramani Fernando Portrait in Archway"
                      className="w-full h-full object-cover object-top hover:scale-[1.02] transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                  </div>

                  {/* Caption */}
                  <div className="p-4 sm:p-5 bg-white text-center border-t border-black/10">
                    <span className="font-serif text-lg font-medium text-[#0D0D0D] block">
                      Ramani Fernando
                    </span>
                    <span className="text-[11px] text-neutral-500 uppercase tracking-widest font-mono">
                      Founder, Educator & Industry Leader
                    </span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </section>
      )}

      {/* ========================================================= */}
      {/* CHAPTER 4: RECOGNITION (Guideline Honours)                 */}
      {/* ========================================================= */}
      {(activeChapter === 'all' || activeChapter === 'recognition') && (
        <section id="chapter-recognition" className="py-16 sm:py-24 bg-neutral-50 border-b border-black/10 relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Header */}
            <div className="mb-10 sm:mb-14">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0D0D0D]" />
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-charcoal font-bold">
                  Chapter 04 • Accolades & Leadership
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#0D0D0D] leading-tight">
                Recognition
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

              {/* Text & Key Recognition List */}
              <div className="lg:col-span-6 space-y-6">
                <div className="p-6 sm:p-8 rounded-3xl bg-white border border-black/10 shadow-sm space-y-5">
                  <p className="font-sans text-sm sm:text-base md:text-[17px] text-neutral-700 leading-relaxed">
                    Ramani Fernando’s career has been recognised through numerous awards at the Asian Hairstyling and Make-up Competition, where she has also served as a senior judge for over five decades. She is currently Vice President of the Asian Hairdressers Association and was named Woman Entrepreneur of the Year in Sri Lanka in 2006. She has also contributed to developing professional standards for the country’s hair and beauty industry through the Skills Development Authority.
                  </p>
                </div>

                {/* Key Recognition Card */}
                <div className="p-6 sm:p-8 rounded-3xl bg-white border border-black/10 shadow-sm">
                  <div className="flex items-center gap-2 mb-5">
                    <Trophy className="w-5 h-5 text-charcoal" />
                    <h3 className="font-serif text-xl sm:text-2xl text-[#0D0D0D] font-medium">
                      Key Recognition
                    </h3>
                  </div>

                  <ul className="space-y-3.5">
                    {[
                      'Asian Hairstyling & Make-up Competition — Multiple Awards',
                      'Senior Judge — Asian Hairstyling & Make-up Competition',
                      'Vice President — Asian Hairdressers Association',
                      'Woman Entrepreneur of the Year — Sri Lanka, 2006',
                      'Contributor to national Hair & Beauty industry standards'
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-3 text-xs sm:text-sm text-neutral-700">
                        <span className="w-2 h-2 rounded-full bg-charcoal mt-1.5 flex-shrink-0" />
                        <span className="font-medium leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-5 border-t border-black/10 flex items-center justify-between gap-2 flex-wrap text-xs text-neutral-600">
                    <span className="font-serif italic text-sm text-charcoal font-semibold">
                      First Woman Entrepreneur Of The Year Award
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-charcoal font-semibold bg-black/5 px-2.5 py-1 rounded-full border border-black/10">
                      WCIC 2006
                    </span>
                  </div>
                </div>
              </div>

              {/* Chapter 4 Visual Showcase Card */}
              <div className="lg:col-span-6 space-y-4">
                <div className="rounded-3xl overflow-hidden shadow-2xl border border-black/10 bg-white group">
                  <div className="relative bg-[#FAFAFA] p-3 sm:p-6 flex items-center justify-center min-h-[480px] sm:min-h-[540px]">
                    <img
                      src="/images/woman_entrepreneur_award.jpg"
                      alt="First Woman Entrepreneur Of The Year Award"
                      className="w-auto h-auto max-h-[580px] sm:max-h-[640px] max-w-full object-contain rounded-2xl shadow-sm"
                    />
                  </div>
                  <div className="p-4 sm:p-5 text-center bg-white border-t border-black/10">
                    <h4 className="font-serif text-lg sm:text-xl text-[#0D0D0D] font-semibold">
                      First Woman Entrepreneur Of The Year Award
                    </h4>
                    <p className="text-xs text-neutral-600 mt-1 font-sans">
                      Recognising Ramani Fernando’s pioneering entrepreneurship and transformative leadership in Sri Lanka’s hair & beauty industry
                    </p>
                    <span className="text-[10px] uppercase tracking-widest text-neutral-500 font-mono block mt-2">
                      Women’s Chamber of Industry and Commerce (WCIC) • 2006
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
      )}

      {/* ========================================================= */}
      {/* CHAPTER 5: TEAM & LOCATION (Guideline Presence)           */}
      {/* ========================================================= */}
      {(activeChapter === 'all' || activeChapter === 'team') && (
        <section id="chapter-team" className="py-16 sm:py-24 bg-white border-b border-black/10 relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Header */}
            <div className="mb-10 sm:mb-14">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0D0D0D]" />
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-charcoal font-bold">
                  Chapter 05 • Network & People
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#0D0D0D] leading-tight">
                Team & Location
              </h2>
            </div>

            {/* Narrative & Metrics */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10 sm:mb-12">
              <div className="lg:col-span-7 space-y-4">
                <p className="font-sans text-base sm:text-lg md:text-xl text-[#0D0D0D] leading-relaxed">
                  With a team of 100+ professionals, almost all trained through the Ramani Fernando Academy, the brand is built on continuous learning, skilled artistry, and staying current with evolving trends.
                </p>
                <p className="font-sans text-sm sm:text-base text-neutral-700 leading-relaxed">
                  Today, Ramani Fernando has 10 locations across Sri Lanka, spanning Colombo, Kandy, Mount Lavinia, Kohuwala, Battaramulla,alongside dedicated academies in Colombo, Negombo, Kandy whilst its head office is in Colombo.
                </p>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-4">
                <div className="p-4 sm:p-5 rounded-2xl bg-neutral-50 border border-black/10 shadow-sm">
                  <Users className="w-5 h-5 text-charcoal mb-1.5" />
                  <span className="font-serif text-2xl sm:text-3xl font-medium text-[#0D0D0D] block">100+</span>
                  <span className="text-xs text-neutral-600">Professionals Trained</span>
                </div>
                <div className="p-4 sm:p-5 rounded-2xl bg-neutral-50 border border-black/10 shadow-sm">
                  <Building className="w-5 h-5 text-charcoal mb-1.5" />
                  <span className="font-serif text-2xl sm:text-3xl font-medium text-[#0D0D0D] block">10</span>
                  <span className="text-xs text-neutral-600">Locations in Sri Lanka</span>
                </div>
                <div className="p-4 sm:p-5 rounded-2xl bg-neutral-50 border border-black/10 shadow-sm">
                  <MapPin className="w-5 h-5 text-charcoal mb-1.5" />
                  <span className="font-serif text-2xl sm:text-3xl font-medium text-[#0D0D0D] block">3</span>
                  <span className="text-xs text-neutral-600">Dedicated Academies</span>
                </div>
                <div className="p-4 sm:p-5 rounded-2xl bg-neutral-50 border border-black/10 shadow-sm">
                  <Sparkles className="w-5 h-5 text-charcoal mb-1.5" />
                  <span className="font-serif text-2xl sm:text-3xl font-medium text-[#0D0D0D] block">Colombo</span>
                  <span className="text-xs text-neutral-600">Head Office Hub</span>
                </div>
              </div>
            </div>

            {/* Team Visual Showcase Card */}
            <div className="rounded-3xl overflow-hidden border border-black/10 bg-white shadow-xl group">
              <div className="relative overflow-hidden bg-neutral-100">
                <img
                  src="/images/team_photo.jpg"
                  alt="Ramani Fernando 150+ Team and Locations Collective"
                  className="w-full h-auto object-cover group-hover:scale-[1.01] transition-transform duration-500"
                />
              </div>
              <div className="p-5 sm:p-6 bg-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-black/10">
                <div>
                  <h4 className="font-serif text-lg text-[#0D0D0D]">The Ramani Fernando Collective</h4>
                  <p className="text-xs text-neutral-600">Colombo • Kandy • Mount Lavinia • Kohuwala • Battaramulla • Negombo</p>
                </div>
                <button
                  onClick={() => onNavigate('locations')}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white text-xs uppercase tracking-wider font-semibold border border-[#4A0404] transition-all shadow-sm"
                >
                  <span>Explore All Locations</span>
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                </button>
              </div>
            </div>

          </div>
        </section>
      )}

      {/* ========================================================= */}
      {/* CHAPTER 6: BRIDAL (Guideline Artistry)                    */}
      {/* ========================================================= */}
      {(activeChapter === 'all' || activeChapter === 'bridal') && (
        <section id="chapter-bridal" className="py-16 sm:py-24 bg-neutral-50 border-b border-black/10 relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Header */}
            <div className="mb-10 sm:mb-14">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0D0D0D]" />
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-charcoal font-bold">
                  Chapter 06 • Celebrated Occasions
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#0D0D0D] leading-tight">
                Bridal
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

              {/* Left Column: Narrative Copy */}
              <div className="lg:col-span-6 space-y-6">
                <div className="p-6 sm:p-8 rounded-3xl bg-white border border-black/10 shadow-sm space-y-5">
                  <p className="font-serif italic text-lg sm:text-xl text-charcoal leading-relaxed">
                    “For the moments that become memories, Ramani Fernando Bridal brings together years of hair and beauty expertise with the artistry of bridal dressing.”
                  </p>

                  <p className="font-sans text-sm sm:text-base text-neutral-800 leading-relaxed">
                    From hair and makeup to the finishing detail of a saree drape, every element comes together to create a complete bridal look; considered, elegant, and made to last beyond the day itself.
                  </p>

                  <p className="font-sans text-sm sm:text-base text-neutral-700 leading-relaxed">
                    Backed by a team shaped through continuous professional training, Ramani Fernando brings experience and precision to one of life’s most celebrated occasions.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-4 rounded-2xl bg-white border border-black/10">
                    <Sparkles className="w-4 h-4 text-charcoal mb-1" />
                    <span className="block font-semibold text-xs text-[#0D0D0D]">Artistry of Dressing</span>
                    <span className="text-[11px] text-neutral-500">Saree drape & veil precision</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-white border border-black/10">
                    <Heart className="w-4 h-4 text-charcoal mb-1" />
                    <span className="block font-semibold text-xs text-[#0D0D0D]">Considered & Elegant</span>
                    <span className="text-[11px] text-neutral-500">Tailored to each bride</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-white border border-black/10">
                    <ShieldCheck className="w-4 h-4 text-charcoal mb-1" />
                    <span className="block font-semibold text-xs text-[#0D0D0D]">Continuous Training</span>
                    <span className="text-[11px] text-neutral-500">Uncompromising standards</span>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    onClick={onOpenBooking}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white font-semibold text-xs uppercase tracking-wider border border-[#4A0404] transition-all shadow-md active:scale-95"
                  >
                    <span>Book Bridal Consultation</span>
                    <ArrowRight className="w-3.5 h-3.5 text-white" />
                  </button>
                  <button
                    onClick={() => onNavigate('services')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-neutral-800 font-medium text-xs uppercase tracking-wider border border-neutral-300 hover:bg-neutral-100 transition-all"
                  >
                    <span>View Bridal Services</span>
                  </button>
                </div>
              </div>

              {/* Right Column: Bridal Showcase Card */}
              <div className="lg:col-span-6 space-y-4">
                <div className="rounded-3xl overflow-hidden shadow-2xl border border-black/10 bg-white group">
                  <div className="relative h-80 sm:h-[460px] md:h-[520px] overflow-hidden">
                    <img
                      src="/images/bridal_ramani.jpg"
                      alt="Ramani Fernando Bridal Dressing and Artistry"
                      className="w-full h-full object-cover object-top group-hover:scale-[1.01] transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-charcoal bg-white px-2 py-0.5 rounded font-bold block mb-1 w-max">
                        Bridal Artistry
                      </span>
                      <p className="font-serif italic text-sm sm:text-base text-white/95">
                        Bringing together hair, makeup and saree draping for life’s most cherished celebrations
                      </p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </section>
      )}

      {/* ========================================================= */}
      {/* CHAPTER 7: COLOMBO FASHION WEEK (Guideline Runway)        */}
      {/* ========================================================= */}
      {(activeChapter === 'all' || activeChapter === 'fashionweek') && (
        <section id="chapter-fashionweek" className="py-16 sm:py-24 bg-white border-b border-black/10 relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Header */}
            <div className="mb-10 sm:mb-14">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0D0D0D]" />
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-charcoal font-bold">
                  Chapter 07 • Runway & Couture
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#0D0D0D] leading-tight">
                Colombo Fashion Week
              </h2>
            </div>

            {/* Editorial Narrative */}
            <div className="p-6 sm:p-10 rounded-3xl bg-neutral-50 border border-black/10 shadow-sm mb-10 sm:mb-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-4">
                  <p className="font-sans text-base sm:text-lg text-[#0D0D0D] leading-relaxed">
                    For over 23 years, Ramani Fernando Salons has been an integral part of Colombo Fashion Week, serving as its Official Hair & Make-Up Partner since its inception.
                  </p>
                  <p className="font-sans text-sm sm:text-base text-neutral-700 leading-relaxed">
                    Through the Ramani Fernando Catwalk Team, the brand brings designers’ creative visions to life through distinctive runway hair and beauty looks, while creating a platform for stylists and make-up artists across the salon network to learn, collaborate, and grow.
                  </p>
                  <p className="font-sans text-sm sm:text-base text-neutral-700 leading-relaxed">
                    This long-standing partnership reflects Ramani Fernando’s continued contribution to Sri Lanka’s fashion and beauty industry, connecting artistry, education, and creative expression.
                  </p>
                </div>

                <div className="lg:col-span-4 space-y-3 border-t lg:border-t-0 lg:border-l border-black/10 pt-6 lg:pt-0 lg:pl-8">
                  <div className="p-3.5 rounded-xl bg-white border border-black/10">
                    <span className="font-serif text-2xl font-medium text-charcoal block">23+ Years</span>
                    <span className="text-xs text-neutral-600">Official Partner Since Inception</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white border border-black/10">
                    <span className="font-serif text-2xl font-medium text-charcoal block">Catwalk Team</span>
                    <span className="text-xs text-neutral-600">Runway Artistry Platform</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white border border-black/10">
                    <span className="font-serif text-2xl font-medium text-charcoal block">Artistry & Expression</span>
                    <span className="text-xs text-neutral-600">Connecting Salon & Fashion</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Slide 9 Visual Showcase */}
            <div className="rounded-3xl overflow-hidden border border-black/10 bg-white shadow-xl group">
              <div className="relative overflow-hidden bg-neutral-100">
                <img
                  src="/images/guidelines/slide9_colombo_fashion_week.png"
                  alt="Ramani Fernando Colombo Fashion Week Runway Collections"
                  className="w-full h-auto object-cover group-hover:scale-[1.01] transition-transform duration-500"
                />
              </div>
              <div className="p-5 sm:p-6 bg-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-black/10">
                <div>
                  <h4 className="font-serif text-lg text-[#0D0D0D]">Official Hair & Make-Up Partner</h4>
                  <p className="text-xs text-neutral-600">Distinctive runway hair and beauty looks for premier South Asian designers</p>
                </div>
                <button
                  onClick={() => onNavigate('gallery')}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white text-xs uppercase tracking-wider font-semibold border border-[#4A0404] transition-all shadow-sm"
                >
                  <span>Explore Gallery</span>
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                </button>
              </div>
            </div>

          </div>
        </section>
      )}

      {/* ========================================================= */}
      {/* 4 PILLARS & APPOINTMENT CALL TO ACTION                     */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-neutral-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-charcoal font-bold block mb-2">
              The Ramani Difference
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#0D0D0D]">
              Foundations of Excellence
            </h2>
            <div className="w-16 h-0.5 bg-black/20 mx-auto my-3" />
            <p className="text-xs sm:text-sm text-neutral-600">
              Built on decades of expertise, trust, continuous education, and personal connection.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="p-6 rounded-3xl bg-white border border-black/10 text-center shadow-sm">
              <Scissors className="w-7 h-7 text-charcoal mx-auto mb-3" />
              <h3 className="font-serif text-lg font-medium text-[#0D0D0D] mb-1">Continuous Training</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Trained in Vidal Sassoon, Toni & Guy, Keune, L’Oréal, and Wella standards.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-black/10 text-center shadow-sm">
              <Sparkles className="w-7 h-7 text-charcoal mx-auto mb-3" />
              <h3 className="font-serif text-lg font-medium text-[#0D0D0D] mb-1">Prestige Partners</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Sothys Paris, Keune So Pure, L’Oréal Professionnel, and Nora Bode OXY Jet.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-black/10 text-center shadow-sm">
              <Building className="w-7 h-7 text-charcoal mx-auto mb-3" />
              <h3 className="font-serif text-lg font-medium text-[#0D0D0D] mb-1">10 Branches</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                7 Salons (Hilton, Taj, Cinnamon Grand, Elibank, Kandy, Mt Lavinia, Kohuwala) & 3 Total Care Spas.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-black/10 text-center shadow-sm">
              <Heart className="w-7 h-7 text-charcoal mx-auto mb-3" />
              <h3 className="font-serif text-lg font-medium text-[#0D0D0D] mb-1">Personal Connection</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                A warm, considered sanctuary bringing generations of clients together.
              </p>
            </div>
          </div>

          {/* Action Box */}
          <div className="mt-12 sm:mt-16 p-8 sm:p-12 rounded-3xl bg-[#0D0D0D] text-white text-center border border-white/10 shadow-2xl max-w-4xl mx-auto">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-white/60 block mb-2">
              Sanctuary of Self-Care
            </span>
            <h3 className="font-serif text-2xl sm:text-4xl font-normal mb-3 text-white">
              Experience the Artistry Firsthand
            </h3>
            <p className="text-xs sm:text-base text-white/80 max-w-xl mx-auto mb-6">
              Visit any one of our conveniently located branches across Sri Lanka to get a taste of the difference.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={onOpenBooking}
                className="px-8 py-3.5 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white font-semibold text-xs uppercase tracking-[0.2em] shadow-lg active:scale-95 transition-all border border-[#4A0404]"
              >
                Book an Appointment
              </button>
              <button
                onClick={() => onNavigate('locations')}
                className="px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium text-xs uppercase tracking-[0.2em] border border-white/20 transition-all"
              >
                Find Nearest Salon
              </button>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
