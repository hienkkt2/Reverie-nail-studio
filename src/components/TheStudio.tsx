import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import { STUDIO_SLIDES } from '../data/spaData';

export const TheStudio: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % STUDIO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + STUDIO_SLIDES.length) % STUDIO_SLIDES.length);
  }, []);

  // Auto-play timer (slides every 4s)
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, nextSlide]);

  return (
    <section id="studio" className="py-16 sm:py-24 bg-[#DBD3C9] relative border-b border-[#A99C90]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header & Core Statement */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-10 sm:mb-14">
          <span className="text-[11px] uppercase font-bold tracking-[0.2em] text-[#736557] block">
            Our Space
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#332C26] font-normal leading-tight">
            The Studio
          </h2>
          <p className="text-base sm:text-lg text-[#5C5046] font-normal leading-relaxed max-w-2xl mx-auto">
            West Wickham’s dreamiest nail studio. Warm light, soft seating, and a clean, serene environment where you can truly switch off.
          </p>
        </div>

        {/* Studio Full Image Showcase (Expansive high-impact visual frame) */}
        <div
          className="max-w-6xl mx-auto"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          {/* Main Image Frame - Full visual display without cropping */}
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-[#A99C90]/30 bg-[#26211C] h-[400px] sm:h-[500px] md:h-[600px] lg:h-[680px] relative group">
            {STUDIO_SLIDES.map((slide, index) => {
              const isActive = index === currentSlide;
              return (
                <div
                  key={slide.id}
                  className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 ease-in-out ${
                    isActive ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  {/* Ambient Blurred Background to fill the frame harmoniously */}
                  <img
                    src={slide.image}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover blur-2xl scale-115 opacity-40 select-none pointer-events-none"
                    referrerPolicy="no-referrer"
                  />

                  {/* Clear Foreground Image with object-contain: 100% full uncropped image */}
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="relative z-10 max-h-full max-w-full object-contain p-2 sm:p-4 rounded-2xl drop-shadow-2xl transition-transform duration-700 group-hover:scale-[1.01]"
                    referrerPolicy="no-referrer"
                  />
                </div>
              );
            })}

            {/* Prev / Next Floating Arrows */}
            <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 sm:left-6 sm:right-6 z-20 flex items-center justify-between pointer-events-none">
              <button
                onClick={prevSlide}
                aria-label="Previous Slide"
                className="pointer-events-auto w-12 h-12 rounded-full bg-[#F2EEE8]/90 hover:bg-[#332C26] hover:text-[#F2EEE8] text-[#332C26] border border-[#A99C90]/40 shadow-xl flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer backdrop-blur-xs"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextSlide}
                aria-label="Next Slide"
                className="pointer-events-auto w-12 h-12 rounded-full bg-[#F2EEE8]/90 hover:bg-[#332C26] hover:text-[#F2EEE8] text-[#332C26] border border-[#A99C90]/40 shadow-xl flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer backdrop-blur-xs"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Slide Index Counter pill at bottom right */}
            <div className="absolute bottom-5 right-5 z-20">
              <span className="text-xs sm:text-sm font-semibold text-[#332C26] bg-[#F2EEE8]/90 backdrop-blur-md px-4 py-2 rounded-full border border-[#A99C90]/40 shadow-lg">
                {currentSlide + 1} / {STUDIO_SLIDES.length}
              </span>
            </div>
          </div>

          {/* Clean Sub-title & Navigation Strip Below Image */}
          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#736557]">
                {STUDIO_SLIDES[currentSlide].tag}
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-normal text-[#332C26]">
                {STUDIO_SLIDES[currentSlide].title}
              </h3>
            </div>

            {/* Thumbnail selector & Play/Pause */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {STUDIO_SLIDES.map((slide, index) => {
                const isActive = index === currentSlide;
                return (
                  <button
                    key={slide.id}
                    onClick={() => setCurrentSlide(index)}
                    className={`shrink-0 p-1 rounded-xl border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#F2EEE8] border-[#332C26] shadow-sm scale-105 ring-2 ring-[#E3A868]/60'
                        : 'bg-[#DBD3C9] border-[#A99C90]/30 hover:border-[#332C26]/40 opacity-60 hover:opacity-100'
                    }`}
                    aria-label={`View ${slide.title}`}
                  >
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-12 h-9 sm:w-14 sm:h-10 object-cover rounded-lg"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                );
              })}

              {/* Play / Pause toggle button */}
              <button
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                className="shrink-0 p-2.5 rounded-xl bg-[#F2EEE8] border border-[#A99C90]/30 text-[#332C26] hover:bg-[#332C26] hover:text-[#F2EEE8] transition-colors cursor-pointer"
                title={isAutoPlaying ? 'Pause Slideshow' : 'Resume Slideshow'}
                aria-label={isAutoPlaying ? 'Pause Slideshow' : 'Resume Slideshow'}
              >
                {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 text-[#E3A868]" />}
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
