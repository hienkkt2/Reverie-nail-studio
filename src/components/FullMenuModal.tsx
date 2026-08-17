import React, { useState } from 'react';
import { X, Calendar, ExternalLink, Clock, Sparkles, Check, Phone, MapPin } from 'lucide-react';
import { SERVICES, ADD_ONS_LIST, FRESHA_BOOKING_URL, SALON_PHONE_TEL, SALON_INFO } from '../data/spaData';

interface FullMenuModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CATEGORIES = [
  { id: 'all', label: 'All Treatments' },
  { id: 'manicure', label: 'Manicure' },
  { id: 'pedicure', label: 'Pedicure' },
  { id: 'combo', label: 'Combo' },
  { id: 'biab', label: 'BIAB' },
  { id: 'extensions-powder', label: 'Extensions & Powder' },
  { id: 'add-ons', label: 'Add-ons' },
];

const getCategoryLabel = (cat: string) => {
  switch (cat) {
    case 'manicure': return 'MANICURE';
    case 'pedicure': return 'PEDICURE';
    case 'combo': return 'COMBO';
    case 'biab': return 'BIAB';
    case 'extensions-powder': return 'EXTENSIONS & DIPPING POWDER';
    case 'add-ons': return 'ADD-ONS';
    default: return cat.replace('-', ' ').toUpperCase();
  }
};

export const FullMenuModal: React.FC<FullMenuModalProps> = ({ isOpen, onClose }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const filteredServices = SERVICES.filter((service) => {
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    const matchesSearch =
      service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (service.tagline && service.tagline.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const filteredAddons = ADD_ONS_LIST.filter((addon) => {
    if (!searchQuery) return true;
    return addon.name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const showAddonsCard = (selectedCategory === 'all' || selectedCategory === 'add-ons') && filteredAddons.length > 0;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#332C26]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl bg-[#DBD3C9] rounded-3xl shadow-2xl border border-[#A99C90]/40 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Modal Sticky Header */}
        <div className="sticky top-0 z-20 bg-[#DBD3C9]/95 backdrop-blur-md border-b border-[#A99C90]/30 px-5 sm:px-8 py-5 flex items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] sm:text-[11px] uppercase font-bold tracking-[0.2em] text-[#736557]">
                Reverie Nail Studio
              </span>
              <span className="text-[#A99C90]">•</span>
              <span className="text-[10px] sm:text-[11px] text-[#736557] font-medium">
                West Wickham
              </span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#332C26] font-normal mt-0.5">
              Full Treatment Menu & Price List
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {/* Close Modal Button */}
            <button
              onClick={onClose}
              aria-label="Close Price Menu"
              className="w-10 h-10 rounded-full bg-[#F2EEE8] hover:bg-[#332C26] hover:text-[#F2EEE8] text-[#332C26] border border-[#A99C90]/40 flex items-center justify-center transition-colors shadow-2xs cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Category Pills & Search Filter */}
        <div className="bg-[#F2EEE8] border-b border-[#A99C90]/30 px-5 sm:px-8 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Categories Tab Strip */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium uppercase tracking-wider whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#332C26] text-[#F2EEE8] shadow-xs'
                    : 'bg-[#DBD3C9] text-[#332C26] hover:bg-[#332C26]/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Quick Search */}
          <div className="relative shrink-0 md:w-64">
            <input
              type="text"
              placeholder="Search treatments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#DBD3C9] text-[#332C26] placeholder-[#736557] text-xs px-3.5 py-1.5 rounded-full border border-[#A99C90]/30 focus:outline-none focus:border-[#332C26]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#736557] hover:text-[#332C26]"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Scrollable Services List Body */}
        <div className="p-5 sm:p-8 overflow-y-auto space-y-6 flex-1">
          {filteredServices.length === 0 && !showAddonsCard ? (
            <div className="text-center py-12 bg-[#F2EEE8] rounded-2xl border border-[#A99C90]/30">
              <p className="text-sm text-[#5C5046]">No services found matching your selection.</p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="mt-3 text-xs uppercase tracking-wider font-semibold text-[#332C26] underline"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Main Treatments */}
              {selectedCategory !== 'add-ons' && filteredServices.map((service) => (
                <div
                  key={service.id}
                  className="bg-[#F2EEE8] p-6 rounded-2xl border border-[#A99C90]/30 shadow-xs flex flex-col justify-between space-y-4 hover:border-[#332C26]/40 transition-colors"
                >
                  <div className="space-y-3">
                    {/* Header: Title + Price */}
                    <div className="flex items-start justify-between gap-3 border-b border-[#A99C90]/20 pb-3">
                      <div>
                        <h3 className="font-serif text-lg sm:text-xl font-normal text-[#332C26] leading-snug">
                          {service.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-1 text-xs text-[#736557]">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-[#E3A868]" />
                            {service.durationDisplay}
                          </span>
                          {service.discountBadge && (
                            <span className="bg-[#E3A868]/20 text-[#332C26] px-2 py-0.5 rounded-full text-[10px] font-bold">
                              {service.discountBadge}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Price Badge */}
                      <div className="text-right shrink-0">
                        <div className="bg-[#DBD3C9] text-[#332C26] px-3 py-1 rounded-full text-sm font-semibold tracking-wide">
                          {service.priceDisplay}
                        </div>
                        {service.originalPriceDisplay && (
                          <div className="text-[11px] text-[#736557] line-through mt-0.5">
                            {service.originalPriceDisplay}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Detailed Description */}
                    <p className="text-xs text-[#5C5046] leading-relaxed">
                      {service.description}
                    </p>

                    {/* Highlights Checkpoints */}
                    {service.highlights && service.highlights.length > 0 && (
                      <div className="pt-2 space-y-1.5">
                        {service.highlights.map((h, i) => (
                          <div key={i} className="flex items-center gap-2 text-[11px] text-[#332C26]">
                            <Check className="w-3.5 h-3.5 text-[#E3A868] shrink-0" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="pt-3 border-t border-[#A99C90]/20 flex items-center justify-between text-[11px] text-[#736557]">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-[#736557]">
                      {getCategoryLabel(service.category)}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-[#736557]">
                      <Clock className="w-3 h-3 text-[#E3A868]" />
                      <span>{service.durationDisplay}</span>
                    </span>
                  </div>
                </div>
              ))}

              {/* Single Consolidated Add-ons Card */}
              {showAddonsCard && (
                <div className="bg-[#F2EEE8] p-6 rounded-2xl border border-[#A99C90]/30 shadow-xs flex flex-col justify-between space-y-4 hover:border-[#332C26]/40 transition-colors col-span-1 md:col-span-2">
                  <div className="space-y-4">
                    {/* Header matching upper cards */}
                    <div className="flex items-start justify-between gap-3 border-b border-[#A99C90]/20 pb-3">
                      <div>
                        <h3 className="font-serif text-xl font-normal text-[#332C26]">
                          Add-ons
                        </h3>
                        <div className="flex items-center gap-2 mt-1 text-[11px] text-[#736557]">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-[#E3A868]" />
                            10 – 20 mins per add-on
                          </span>
                        </div>
                      </div>

                      <div className="inline-block bg-[#DBD3C9] px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#332C26] tracking-wide">
                        From £3
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-[#5C5046] leading-relaxed">
                      Enhance and customise any full manicure, pedicure, or extension set with our tailored add-on treatments.
                    </p>

                    {/* List of Addon Lines formatted horizontally across 2 columns without internal borders */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 pt-1">
                      {filteredAddons.map((addon) => (
                        <div
                          key={addon.id}
                          className="flex items-center justify-between gap-3 text-xs"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#E3A868] shrink-0" />
                            <span className="font-medium text-[#332C26] truncate">{addon.name}</span>
                          </div>
                          <span className="font-serif font-bold text-[#332C26] tracking-wide whitespace-nowrap bg-[#DBD3C9]/50 px-2.5 py-0.5 rounded-md text-[11px] shrink-0">
                            {addon.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="pt-3 border-t border-[#A99C90]/20 flex items-center justify-between text-[11px] text-[#736557]">
                    <span className="flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#E3A868]" />
                      <span>Can be added to any full manicure, pedicure, or extension set</span>
                    </span>
                    <span className="text-[11px] text-[#736557]">
                      7 Options
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Sticky Bottom Action Bar */}
        <div className="sticky bottom-0 bg-[#F2EEE8] border-t border-[#A99C90]/30 px-5 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 z-20">
          <div className="text-center sm:text-left text-xs text-[#5C5046]">
            <span className="font-semibold text-[#332C26]">133 High Street, West Wickham, BR4 0LU</span>
            <span className="hidden sm:inline"> · </span>
            <span className="block sm:inline text-[#736557]">Walk-ins welcome or book online</span>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <a
              href={SALON_PHONE_TEL}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-[#DBD3C9] hover:bg-[#332C26] hover:text-[#F2EEE8] text-[#332C26] text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#E3A868]" />
              <span>020 3143 6868</span>
            </a>

            {/* Single Prominent Book Now button */}
            <a
              href={FRESHA_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-[#332C26] hover:bg-[#E3A868] hover:text-[#332C26] text-[#F2EEE8] px-8 py-3 rounded-full text-xs font-semibold tracking-widest uppercase transition-all shadow-sm active:scale-98"
            >
              <Calendar className="w-4 h-4" />
              <span>Book An Appointment</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
