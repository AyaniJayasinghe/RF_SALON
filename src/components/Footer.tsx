import React from 'react';
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, Youtube, ArrowUpRight } from 'lucide-react';
import { pathForPage } from '../seo/routes';

interface FooterProps {
  onNavigate: (page: string) => void;
  onOpenBooking: () => void;
}

const TikTokIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M16.51 3h-2.6v11.16a2.61 2.61 0 1 1-2.24-2.58V9.02a5.27 5.27 0 1 0 4.84 5.24V8.4a6.4 6.4 0 0 0 3.49 1.03V6.83a3.86 3.86 0 0 1-3.49-3.83Z" />
  </svg>
);

const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/ramanifernando.salons/', Icon: Instagram },
  { label: 'Facebook', href: 'https://www.facebook.com/loveramanifernando/', Icon: Facebook },
  { label: 'TikTok', href: 'https://www.tiktok.com/@ramanifernandosalons', Icon: TikTokIcon },
  { label: 'YouTube', href: 'https://www.youtube.com/@ramanifernandosalons', Icon: Youtube },
];

const exploreLinks = [
  { label: 'Home', page: 'home' },
  { label: 'Our Story', page: 'about' },
  { label: 'Our Services', page: 'services' },
  { label: 'Bridal', page: 'dressing' },
  { label: 'Academy', href: 'https://ramanifernando.com/academy/' },
  { label: 'Gallery', page: 'gallery' },
  { label: 'Find a Salon', page: 'locations' },
  { label: 'Contact Us', page: 'contact' },
];

const serviceLinks = [
  { label: 'Hair & Styling', page: 'hair' },
  { label: 'Skin & Facials', page: 'beauty' },
  { label: 'Nail Care', page: 'nails' },
  { label: 'Body Treatments', page: 'beauty' },
  { label: 'Makeup & Dressing', page: 'dressing' },
  { label: 'Bridal Experiences', page: 'dressing' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#0D0D0D] text-white border-t border-white/10 overflow-x-hidden font-sans">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Four Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 py-14 sm:py-20">

          {/* 1. Brand */}
          <div className="space-y-5">
            <button
              onClick={() => onNavigate('home')}
              className="text-left inline-block transition-opacity hover:opacity-80"
              aria-label="Ramani Fernando Salons Home"
            >
              <img
                src="/images/logo-white.png"
                alt="Ramani Fernando Salons"
                className="h-11 sm:h-12 w-auto object-contain"
              />
            </button>

            <p className="text-white/60 text-xs sm:text-sm leading-relaxed font-light max-w-xs">
              Sri Lanka's largest chain of hair and beauty salons — artistry, care and personal
              connection, since 1976.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="w-10 h-10 rounded-full border border-white/20 text-white/80 flex items-center justify-center transition-colors duration-300 hover:text-[#0D0D0D] hover:bg-[#E7E2D5] hover:border-[#E7E2D5] active:scale-95"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* 2. Explore */}
          <div>
            <h4 className="font-heading text-base sm:text-lg text-[#E7E2D5] tracking-wide mb-5">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/60">
              {exploreLinks.map(({ label, page, href }) => (
                <li key={label}>
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-white transition-colors"
                    >
                      {label}
                      <ArrowUpRight className="w-3 h-3 opacity-60" />
                    </a>
                  ) : (
                    <a
                      href={pathForPage(page!)}
                      onClick={(event) => {
                        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                        event.preventDefault();
                        onNavigate(page!);
                      }}
                      className="hover:text-white transition-colors"
                    >
                      {label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Our Services */}
          <div>
            <h4 className="font-heading text-base sm:text-lg text-[#E7E2D5] tracking-wide mb-5">
              Our Services
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/60">
              {serviceLinks.map(({ label, page }) => (
                <li key={label}>
                  <a
                    href={pathForPage(page)}
                    onClick={(event) => {
                      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                      event.preventDefault();
                      onNavigate(page);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Get in Touch */}
          <div>
            <h4 className="font-heading text-base sm:text-lg text-[#E7E2D5] tracking-wide mb-5">
              Get in Touch
            </h4>
            <ul className="space-y-3.5 text-xs sm:text-sm text-white/60">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E7E2D5]/70 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  70-1/14H, 1st Floor, Lucky Plaza, St. Anthony’s Mawatha, Colombo 03
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#E7E2D5]/70 flex-shrink-0 mt-0.5" />
                <a href="tel:+94112576065" className="hover:text-white transition-colors leading-relaxed">
                  011 257 6065 / 011 257 7362
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#E7E2D5]/70 flex-shrink-0 mt-0.5" />
                <a
                  href="mailto:info@ramanifernandosalons.com"
                  className="hover:text-white transition-colors break-all"
                >
                  info@ramanifernandosalons.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#E7E2D5]/70 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Mon – Fri: 8:30 AM – 5:00 PM
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider + Bottom Bar */}
        <div className="border-t border-white/10 py-7 sm:py-8">
          <p className="font-heading text-center text-base sm:text-lg text-[#E7E2D5] tracking-wide mb-5">
            Part of Your Story, Since 1976
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] sm:text-xs text-white/45 text-center sm:text-left">
            <p>&copy; 2026 Ramani Fernando Salons. All Rights Reserved.</p>

            <div className="flex items-center gap-3 sm:gap-5 flex-wrap justify-center">
              <a
                href="https://ramanifernando.com/privacy-policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </a>
              <span className="text-white/20">|</span>
              <a
                href="https://ramanifernando.com/terms-and-conditions/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Terms &amp; Conditions
              </a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};
