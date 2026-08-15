import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Instagram, ExternalLink, ChevronLeft, ChevronRight, Sparkles, Pause, Play } from 'lucide-react';
import { INSTAGRAM_URL } from '../data/spaData';

// Imported exact user-uploaded salon photos
import imgA1_1 from '../assets/images/a1 (1).jpg';
import imgA1_2 from '../assets/images/a1 (2).jpg';
import imgA1_3 from '../assets/images/a1 (3).jpg';
import imgA1_4 from '../assets/images/a1 (4).jpg';
import imgA1_5 from '../assets/images/a1 (5).jpg';
import imgA1_6 from '../assets/images/a1 (6).jpg';
import imgA1_7 from '../assets/images/a1 (7).jpg';
import imgA1_8 from '../assets/images/a1 (8).jpg';
import imgA1_9 from '../assets/images/a1 (9).jpg';

const RECENT_WORK_SLIDES = [
  {
    id: 'work-1',
    image: imgA1_2,
    title: 'Clean Russian BIAB & Micro French',
    tag: 'Signature BIAB & Clean Micro French',
    description: 'Ultra-clean natural nude sheer BIAB builder base with razor-sharp micro white French tips, perfect cuticles, and glass-mirror shine.',
    handle: '@reverie.nail.studio',
  },
  {
    id: 'work-2',
    image: imgA1_3,
    title: 'Silver Velvet Magnetic Cat-Eye & 3D Cherry Art',
    tag: 'Magnetic Cat-Eye & 3D Art',
    description: 'Hypnotic silver velvet magnetic cat-eye shimmer on almond nails, with 3D sculpted white floral petals, silver textured swirls with pearls, and hand-painted mini red cherries.',
    handle: '@reverie.nail.studio',
  },
  {
    id: 'work-3',
    image: imgA1_4,
    title: 'Pink French, 3D Sculpted Flower & Seashell Texture',
    tag: '3D Sculpted French & Texture',
    description: 'Blush pink French almond manicure on marble table featuring a 3D sculpted light pink flower with gold bead center and a 3D embossed pink seashell relief nail with a pearl.',
    handle: '@reverie.nail.studio',
  },
  {
    id: 'work-4',
    image: imgA1_6,
    title: 'Pastel French Tips with Micro Hand-Painted Fruit',
    tag: 'Hand-Painted Fruit Art',
    description: 'Pastel multi-color French tips (lemon yellow, baby pink, soft blue, and milk white) decorated with delicate hand-painted micro cherries, lemons, and blueberries.',
    handle: '@reverie.nail.studio',
  },
  {
    id: 'work-5',
    image: imgA1_5,
    title: 'Burgundy Botanical Floral Leaf Vines',
    tag: 'Hand-Painted Botanical Art',
    description: 'Pointed almond natural blush base with hand-painted deep wine burgundy botanical floral branches, 5-petal blossoms, and leaf vines across all nails.',
    handle: '@reverie.nail.studio',
  },
  {
    id: 'work-6',
    image: imgA1_1,
    title: 'Summer Lemon Citrus Slices & 3D Yellow Plumeria',
    tag: 'Citrus & 3D Floral Art',
    description: 'Sunny yellow gradient ombré on almond nails featuring hand-painted translucent lemon citrus fruit slices, 3D sculpted yellow plumeria flowers, and gold star charms.',
    handle: '@reverie.nail.studio',
  },
  {
    id: 'work-7',
    image: imgA1_9,
    title: 'Ocean Blue & Pastel Yellow 3D Seashell & Starfish',
    tag: 'Summer 3D Textured Art',
    description: 'Alternating pastel lemon yellow and sky blue tips featuring 3D embossed seashell ridges with pearls, gold starfish charms, and delicate gold caviar bead chains.',
    handle: '@reverie.nail.studio',
  },
  {
    id: 'work-8',
    image: imgA1_7,
    title: 'Soft Pink French & 3D Cherry Blossoms',
    tag: '3D Floral & Pearl Art',
    description: 'Almond French manicure with delicate soft pink base and crisp white tips, decorated with handcrafted 3D pink cherry blossoms, pearl beads, and gold charms.',
    handle: '@reverie.nail.studio',
  },
  {
    id: 'work-9',
    image: imgA1_8,
    title: 'Vibrant Pink Ombré & Sculpted Flower Petals',
    tag: 'Ombré & 3D Petal Art',
    description: 'Hot pink to baby pink gradient ombré with sculpted 3D flower petals, fine white swirl wave accents, and gold caviar gems.',
    handle: '@reverie.nail.studio',
  },
];

export const RecentWork: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const totalSlides = RECENT_WORK_SLIDES.length;

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Auto-play timer
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 50) {
      nextSlide();
    } else if (diff < -50) {
      prevSlide();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section id="recent-work" className="py-16 sm:py-24 bg-[#DBD3C9] relative border-b border-[#A99C90]/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] uppercase font-bold tracking-[0.2em] text-[#736557] mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#E3A868]" />
              <span>Studio Portfolio</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#332C26] font-normal leading-tight">
              Recent Work
            </h2>
          </div>

          {/* Quick Instagram link at header */}
          <div className="flex items-center gap-3">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#F2EEE8] hover:bg-[#332C26] hover:text-[#F2EEE8] text-[#332C26] px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase border border-[#A99C90]/40 transition-all shadow-2xs group"
            >
              <Instagram className="w-4 h-4 text-[#E3A868] group-hover:text-[#F2EEE8] transition-colors" />
              <span>View more on Instagram</span>
              <ExternalLink className="w-3 h-3 opacity-70" />
            </a>
          </div>
        </div>

        {/* Carousel Container */}
        <div
          className="relative"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Main Slide Card Stage */}
          <div className="bg-[#F2EEE8] rounded-3xl border border-[#A99C90]/30 shadow-md p-4 sm:p-8 relative overflow-hidden">
            
            {/* Grid Layout for Active Slide: Big Image + Rich Detail Card */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              
              {/* Image Frame with 3:4 Aspect Ratio */}
              <div className="lg:col-span-6 xl:col-span-5">
                <div className="relative rounded-2xl overflow-hidden shadow-md bg-[#DBD3C9] aspect-3/4 max-h-[500px] mx-auto border border-[#A99C90]/30">
                  {RECENT_WORK_SLIDES.map((slide, index) => {
                    const isActive = index === currentIndex;
                    return (
                      <div
                        key={slide.id}
                        className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                          isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                        }`}
                      >
                        <img
                          src={slide.image}
                          alt={slide.title}
                          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-3 left-3">
                          <span className="bg-[#332C26]/90 backdrop-blur-xs text-[#F2EEE8] text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-white/10 shadow-xs">
                            {slide.tag}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Text & Slide Details */}
              <div className="lg:col-span-6 xl:col-span-7 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase font-bold tracking-widest text-[#736557] bg-[#DBD3C9] px-3 py-1 rounded-full">
                      Design {currentIndex + 1} of {totalSlides}
                    </span>

                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#5C5046] hover:text-[#332C26] transition-colors"
                    >
                      <Instagram className="w-3.5 h-3.5 text-[#E3A868]" />
                      <span className="font-medium">{RECENT_WORK_SLIDES[currentIndex].handle}</span>
                    </a>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#332C26] font-normal leading-snug">
                    {RECENT_WORK_SLIDES[currentIndex].title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#5C5046] leading-relaxed">
                    {RECENT_WORK_SLIDES[currentIndex].description}
                  </p>

                  {/* Feature Bullets */}
                  <div className="pt-2 flex flex-wrap gap-2 text-xs">
                    <span className="bg-[#DBD3C9] text-[#332C26] px-3 py-1 rounded-lg font-medium">
                      ✓ Handcrafted Artistry
                    </span>
                    <span className="bg-[#DBD3C9] text-[#332C26] px-3 py-1 rounded-lg font-medium">
                      ✓ 7-Day Guarantee
                    </span>
                    <span className="bg-[#DBD3C9] text-[#332C26] px-3 py-1 rounded-lg font-medium">
                      ✓ HEMA & TPO Free
                    </span>
                  </div>
                </div>

                {/* Slider Controls & Thumbnail Navigation Strip */}
                <div className="space-y-4 pt-4 border-t border-[#A99C90]/20">
                  <div className="flex items-center justify-between">
                    {/* Navigation Buttons */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={prevSlide}
                        aria-label="Previous Design"
                        className="w-10 h-10 rounded-full bg-[#DBD3C9] hover:bg-[#332C26] hover:text-[#F2EEE8] text-[#332C26] flex items-center justify-center transition-all shadow-2xs active:scale-95"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={nextSlide}
                        aria-label="Next Design"
                        className="w-10 h-10 rounded-full bg-[#DBD3C9] hover:bg-[#332C26] hover:text-[#F2EEE8] text-[#332C26] flex items-center justify-center transition-all shadow-2xs active:scale-95"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>

                      {/* Pause / Play Toggle */}
                      <button
                        onClick={() => setIsAutoPlaying((prev) => !prev)}
                        className="w-10 h-10 rounded-full bg-[#DBD3C9] hover:bg-[#332C26] hover:text-[#F2EEE8] text-[#332C26] flex items-center justify-center transition-all shadow-2xs active:scale-95 ml-1"
                        title={isAutoPlaying ? 'Pause Slideshow' : 'Resume Slideshow'}
                        aria-label={isAutoPlaying ? 'Pause Slideshow' : 'Resume Slideshow'}
                      >
                        {isAutoPlaying ? <Pause className="w-4 h-4 text-[#736557]" /> : <Play className="w-4 h-4 text-[#E3A868]" />}
                      </button>
                    </div>

                    {/* Dot Indicators */}
                    <div className="flex items-center gap-1.5">
                      {RECENT_WORK_SLIDES.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentIndex(idx)}
                          aria-label={`Go to slide ${idx + 1}`}
                          className={`h-2 rounded-full transition-all duration-300 ${
                            idx === currentIndex ? 'w-6 bg-[#332C26]' : 'w-2 bg-[#A99C90]/50 hover:bg-[#A99C90]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Thumbnail Row */}
                  <div className="grid grid-cols-5 sm:grid-cols-9 gap-1.5 pt-1">
                    {RECENT_WORK_SLIDES.map((slide, idx) => (
                      <button
                        key={slide.id}
                        onClick={() => setCurrentIndex(idx)}
                        aria-label={`View design ${idx + 1}: ${slide.title}`}
                        className={`relative rounded-lg sm:rounded-xl overflow-hidden aspect-square border-2 transition-all ${
                          idx === currentIndex
                            ? 'border-[#332C26] shadow-sm scale-105 ring-2 ring-[#E3A868]/60 z-10'
                            : 'border-transparent opacity-50 hover:opacity-90'
                        }`}
                      >
                        <img
                          src={slide.image}
                          alt={slide.title}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </button>
                    ))}
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>

        {/* Prominent "View more on Instagram" Button directly under Recent Work */}
        <div className="mt-10 sm:mt-12 text-center flex flex-col items-center justify-center space-y-3">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#332C26] hover:bg-[#E3A868] hover:text-[#332C26] text-[#F2EEE8] px-8 py-4 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-200 shadow-sm active:scale-98 group"
          >
            <Instagram className="w-4 h-4 text-[#E3A868] group-hover:text-[#332C26] transition-colors" />
            <span>View more on Instagram</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </a>

          <p className="text-xs text-[#736557]">
            Follow our daily nail artistry & client transformations @reverie.nail.studio
          </p>
        </div>

      </div>
    </section>
  );
};
