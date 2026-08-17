import React from 'react';
import { X, ShieldCheck, Clock, HeartHandshake, AlertCircle, RefreshCw, Calendar, ExternalLink, Phone, FileText, Check } from 'lucide-react';
import { DETAILED_SALON_POLICY, SALON_PHONE_TEL, FRESHA_BOOKING_URL } from '../data/spaData';

interface SalonPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SECTION_ICONS: Record<string, React.ElementType> = {
  customers: HeartHandshake,
  appointments: Clock,
  guarantee: ShieldCheck,
  concerns: AlertCircle,
  refunds: RefreshCw,
};

export const SalonPolicyModal: React.FC<SalonPolicyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#332C26]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#DBD3C9] rounded-3xl shadow-2xl border border-[#A99C90]/40 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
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
            <h2 className="font-serif text-2xl sm:text-3xl text-[#332C26] font-normal mt-0.5 flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#E3A868] shrink-0" />
              <span>Salon Policy & Standards</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              aria-label="Close Salon Policy"
              className="w-10 h-10 rounded-full bg-[#F2EEE8] hover:bg-[#332C26] hover:text-[#F2EEE8] text-[#332C26] border border-[#A99C90]/40 flex items-center justify-center transition-colors shadow-2xs cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-8 overflow-y-auto space-y-6 flex-1">
          
          {/* Policy Intro Note */}
          <div className="bg-[#F2EEE8] p-5 sm:p-6 rounded-2xl border border-[#A99C90]/30 shadow-2xs">
            <p className="text-xs sm:text-sm text-[#5C5046] leading-relaxed italic">
              "{DETAILED_SALON_POLICY.preamble}"
            </p>
          </div>

          {/* Policy Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {DETAILED_SALON_POLICY.sections.map((section, idx) => {
              const IconComp = SECTION_ICONS[section.id] || ShieldCheck;
              const isFullWidth = idx === 0;

              return (
                <div
                  key={section.id}
                  className={`bg-[#F2EEE8] rounded-2xl p-5 sm:p-6 border border-[#A99C90]/30 shadow-2xs space-y-4 ${
                    isFullWidth ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-center justify-between pb-3 border-b border-[#A99C90]/20">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-[#DBD3C9] flex items-center justify-center text-[#332C26]">
                        <IconComp className="w-4 h-4 text-[#E3A868]" />
                      </div>
                      <h3 className="font-serif text-lg font-normal text-[#332C26]">
                        {section.title}
                      </h3>
                    </div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#736557] bg-[#DBD3C9] px-2.5 py-0.5 rounded-full">
                      Part {idx + 1}
                    </span>
                  </div>

                  <ol className="space-y-2.5 text-xs text-[#5C5046] leading-relaxed">
                    {section.points.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2.5">
                        <span className="shrink-0 w-5 h-5 rounded-full bg-[#DBD3C9] text-[#332C26] font-bold text-[10px] flex items-center justify-center mt-0.5">
                          {pIdx + 1}
                        </span>
                        <span className="pt-0.5">{point}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              );
            })}
          </div>

          {/* Appreciation Banner */}
          <div className="bg-[#332C26] text-[#F2EEE8] rounded-2xl p-5 sm:p-6 border border-[#A99C90]/30 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest text-[#E3A868] font-bold">
                Guest Assurance
              </span>
              <p className="font-serif text-base text-[#F2EEE8] font-medium">
                {DETAILED_SALON_POLICY.footerNote}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={SALON_PHONE_TEL}
                className="bg-[#26211C] hover:bg-[#DBD3C9] hover:text-[#332C26] text-[#F2EEE8] px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 border border-[#A99C90]/40 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#E3A868]" />
                <span>020 3143 6868</span>
              </a>
            </div>
          </div>

        </div>

        {/* Modal Sticky Footer */}
        <div className="sticky bottom-0 bg-[#F2EEE8] border-t border-[#A99C90]/30 px-5 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 z-20">
          <div className="text-center sm:text-left text-xs text-[#5C5046]">
            <span className="font-semibold text-[#332C26]">Reverie Nail Studio</span> · 133 High Street, West Wickham
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-initial px-5 py-2.5 rounded-full bg-[#DBD3C9] hover:bg-[#332C26] hover:text-[#F2EEE8] text-[#332C26] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Close
            </button>

            <a
              href={FRESHA_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-[#332C26] hover:bg-[#E3A868] hover:text-[#332C26] text-[#F2EEE8] px-6 py-2.5 rounded-full text-xs font-semibold tracking-widest uppercase transition-all shadow-sm active:scale-98"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Now</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
