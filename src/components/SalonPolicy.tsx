import React from 'react';
import { ShieldCheck, Clock, HeartHandshake, AlertCircle, RefreshCw, Phone, ExternalLink, FileText } from 'lucide-react';
import { DETAILED_SALON_POLICY, SALON_INFO, FRESHA_BOOKING_URL } from '../data/spaData';

const SECTION_ICONS: Record<string, React.ElementType> = {
  customers: HeartHandshake,
  appointments: Clock,
  guarantee: ShieldCheck,
  concerns: AlertCircle,
  refunds: RefreshCw,
};

export const SalonPolicy: React.FC = () => {
  return (
    <section id="policy" className="py-16 sm:py-24 bg-[#DBD3C9] relative border-b border-[#A99C90]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 text-[11px] uppercase font-bold tracking-[0.2em] text-[#736557]">
            <FileText className="w-3.5 h-3.5 text-[#E3A868]" />
            <span>Official Policy & Standards</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#332C26] font-normal leading-tight">
            {DETAILED_SALON_POLICY.title}
          </h2>

          <p className="text-sm sm:text-base text-[#5C5046] font-normal leading-relaxed max-w-2xl mx-auto">
            {DETAILED_SALON_POLICY.preamble}
          </p>
        </div>

        {/* Policy Document Content */}
        <div className="space-y-6 lg:space-y-8 max-w-5xl mx-auto">
          
          {/* 5 Core Policy Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {DETAILED_SALON_POLICY.sections.map((section, idx) => {
              const IconComp = SECTION_ICONS[section.id] || ShieldCheck;
              const isFullWidth = idx === 0; // "Our Customers" spans full width for prominence or 2 cols

              return (
                <div
                  key={section.id}
                  className={`bg-[#F2EEE8] rounded-3xl p-6 sm:p-8 border border-[#A99C90]/30 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between ${
                    isFullWidth ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="space-y-5">
                    {/* Header */}
                    <div className="flex items-center justify-between pb-3 border-b border-[#A99C90]/20">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-[#DBD3C9] flex items-center justify-center text-[#332C26]">
                          <IconComp className="w-5 h-5 text-[#E3A868]" />
                        </div>
                        <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#332C26]">
                          {section.title}
                        </h3>
                      </div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-[#736557] bg-[#DBD3C9] px-3 py-1 rounded-full">
                        Section {idx + 1}
                      </span>
                    </div>

                    {/* Numbered Points */}
                    <ol className="space-y-3 text-xs sm:text-sm text-[#5C5046] leading-relaxed">
                      {section.points.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-3">
                          <span className="shrink-0 w-6 h-6 rounded-full bg-[#DBD3C9] text-[#332C26] font-semibold text-xs flex items-center justify-center mt-0.5">
                            {pIdx + 1}
                          </span>
                          <span className="pt-0.5">{point}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Card Footer Tag */}
                  <div className="mt-6 pt-4 border-t border-[#A99C90]/20 flex items-center justify-between text-[11px] text-[#736557]">
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E3A868]" />
                      Reverie Nail Studio Policy
                    </span>
                    <span className="font-medium text-[#332C26]">West Wickham</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Thank You & Appreciation Banner from PDF */}
          <div className="bg-[#332C26] text-[#F2EEE8] rounded-3xl p-6 sm:p-8 border border-[#A99C90]/30 shadow-md flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest text-[#E3A868] font-bold">
                Guest Appreciation
              </span>
              <p className="font-serif text-lg sm:text-xl text-[#F2EEE8] font-medium">
                {DETAILED_SALON_POLICY.footerNote}
              </p>
              <p className="text-xs text-[#A99C90]">
                If you have questions before booking, we are always happy to help.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <a
                href={SALON_INFO.phoneTel}
                className="bg-[#26211C] hover:bg-[#DBD3C9] hover:text-[#332C26] text-[#F2EEE8] px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-2 border border-[#A99C90]/40 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#E3A868]" />
                <span>020 3143 6868</span>
              </a>

              <a
                href={FRESHA_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#DBD3C9] hover:bg-[#E3A868] text-[#332C26] px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest flex items-center gap-2 shadow-2xs transition-colors"
              >
                <span>Book on Fresha</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
