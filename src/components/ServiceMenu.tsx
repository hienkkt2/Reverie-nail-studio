import React from 'react';
import { Sparkles, ArrowUpRight } from 'lucide-react';

interface ServiceMenuProps {
  onOpenBooking?: (serviceId?: string) => void;
  onOpenFullMenu?: () => void;
}

interface MenuFeatureItem {
  id: string;
  name: string;
  price: string;
  description: string;
}

const FEATURED_SERVICES: MenuFeatureItem[] = [
  {
    id: 'gel-manicure',
    name: 'Gel Manicure',
    price: 'from £33',
    description: 'Full cuticle care, shaping, gel polish, hand massage and hot towel.',
  },
  {
    id: 'gel-pedicure',
    name: 'Gel Pedicure',
    price: 'from £38',
    description: 'Callus removal, exfoliation, hot towel wrap and hot stone massage.',
  },
  {
    id: 'biab-overlay',
    name: 'BIAB Overlay',
    price: 'from £35',
    description: 'Builder gel over your natural nails for added strength and structure.',
  },
  {
    id: 'acrylic-extensions-gel',
    name: 'Acrylic Extensions with Gel Colour',
    price: 'from £38',
    description: 'Sculpted to your desired length and shape, finished with gel colour.',
  },
];

export const ServiceMenu: React.FC<ServiceMenuProps> = ({ onOpenFullMenu }) => {
  return (
    <section id="menu" className="py-16 sm:py-24 bg-[#DBD3C9] relative border-b border-[#A99C90]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
          <span className="text-[11px] uppercase font-bold tracking-[0.2em] text-[#736557] block">
            Service Menu & Pricing
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#332C26] font-normal leading-tight">
            The Menu
          </h2>
          <p className="font-serif text-lg sm:text-xl italic text-[#5C5046]">
            Treatments & Bespoke Care, done properly
          </p>
        </div>

        {/* 4 Featured Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_SERVICES.map((service) => (
            <div
              key={service.id}
              className="bg-[#F2EEE8] p-6 sm:p-7 rounded-2xl border border-[#A99C90]/30 shadow-xs hover:shadow-md hover:border-[#332C26]/40 transition-all duration-200 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Title & Price */}
                <div className="space-y-2 border-b border-[#A99C90]/20 pb-4">
                  <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#332C26] leading-snug">
                    {service.name}
                  </h3>
                  <div className="inline-block bg-[#DBD3C9] px-3 py-1 rounded-full text-xs font-semibold text-[#332C26] tracking-wide">
                    {service.price}
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#5C5046] leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Single Action Button: View Full Menu */}
        <div className="mt-12 sm:mt-14 text-center">
          <button
            onClick={onOpenFullMenu}
            className="inline-flex items-center gap-2.5 bg-[#332C26] hover:bg-[#E3A868] hover:text-[#332C26] text-[#F2EEE8] px-9 py-4 rounded-full text-xs font-semibold tracking-widest uppercase transition-all shadow-sm active:scale-98 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#E3A868]" />
            <span>View Full Menu</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};



