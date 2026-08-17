import React from 'react';
import { ShieldCheck, Clock, Sparkles, HeartHandshake, ArrowUpRight, Calendar, ExternalLink, FileText, Phone } from 'lucide-react';
import { SALON_INFO, FRESHA_BOOKING_URL, DETAILED_SALON_POLICY } from '../data/spaData';

interface SalonPolicyProps {
  onOpenPolicyModal?: () => void;
}

const POLICY_HIGHLIGHTS = [
  {
    id: 'guarantee',
    icon: ShieldCheck,
    title: '7-Day Quality Guarantee',
    description: 'Gel polish, BIAB, acrylics and extensions are guaranteed for 7 days. If chipping or lifting occurs, we repair them free of charge.',
  },
  {
    id: 'hygiene',
    icon: Sparkles,
    title: 'Medical-Grade Sanitisation',
    description: 'All metal instruments are sealed and autoclaved between clients. Disposable files, buffers, and pedicure tub liners.',
  },
  {
    id: 'appointments',
    icon: Clock,
    title: 'Appointments & Punctuality',
    description: 'We kindly ask you to arrive on time. For cancellations or rescheduling, please notify us in advance when possible.',
  },
  {
    id: 'care',
    icon: HeartHandshake,
    title: 'Client Comfort & Care',
    description: 'Safe, welcoming environment for everyone with complimentary refreshments and attentive consultations.',
  },
];

export const SalonPolicy: React.FC<SalonPolicyProps> = ({ onOpenPolicyModal }) => {
  return (
    <section id="policy" className="py-16 sm:py-24 bg-[#DBD3C9] relative border-b border-[#A99C90]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-[11px] uppercase font-bold tracking-[0.2em] text-[#736557]">
            <FileText className="w-3.5 h-3.5 text-[#E3A868]" />
            <span>Standards & Guarantee</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#332C26] font-normal leading-tight">
            Salon Policy
          </h2>

          <p className="text-sm sm:text-base text-[#5C5046] font-normal leading-relaxed max-w-2xl mx-auto">
            {DETAILED_SALON_POLICY.preamble}
          </p>
        </div>

        {/* 4 Summary Highlight Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {POLICY_HIGHLIGHTS.map((item) => {
            const IconComp = item.icon;
            return (
              <div
                key={item.id}
                onClick={onOpenPolicyModal}
                className="bg-[#F2EEE8] rounded-2xl p-6 border border-[#A99C90]/30 shadow-xs hover:shadow-md hover:border-[#332C26]/40 transition-all duration-200 flex flex-col justify-between space-y-4 cursor-pointer group"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#DBD3C9] flex items-center justify-center text-[#332C26] group-hover:bg-[#332C26] group-hover:text-[#F2EEE8] transition-colors">
                    <IconComp className="w-5 h-5 text-[#E3A868]" />
                  </div>
                  <h3 className="font-serif text-lg font-normal text-[#332C26] group-hover:text-[#9F8355] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#5C5046] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#A99C90]/20 flex items-center justify-between text-[11px] text-[#736557]">
                  <span>Reverie Policy</span>
                  <span className="text-[#332C26] font-semibold flex items-center gap-0.5 group-hover:underline">
                    Read terms <ArrowUpRight className="w-3 h-3 text-[#E3A868]" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Button & Modal Trigger */}
        <div className="mt-12 text-center flex items-center justify-center">
          <button
            onClick={onOpenPolicyModal}
            className="inline-flex items-center gap-2.5 bg-[#332C26] hover:bg-[#E3A868] hover:text-[#332C26] text-[#F2EEE8] px-9 py-4 rounded-full text-xs font-semibold tracking-widest uppercase transition-all shadow-sm active:scale-98 cursor-pointer"
          >
            <FileText className="w-4 h-4 text-[#E3A868]" />
            <span>View Full Salon Policy</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};

