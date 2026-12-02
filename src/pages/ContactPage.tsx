import React from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Navigation,
  ArrowUpRight,
  Instagram,
  Facebook,
  Youtube,
} from 'lucide-react';
import { MIO_SALON_BOOKING_URL } from '../config/booking';
import { locationsData } from '../data/locationsData';

const TikTokIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M16.51 3h-2.6v11.16a2.61 2.61 0 1 1-2.24-2.58V9.02a5.27 5.27 0 1 0 4.84 5.24V8.4a6.4 6.4 0 0 0 3.49 1.03V6.83a3.86 3.86 0 0 1-3.49-3.83Z" />
  </svg>
);

const socialLinks = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/ramanifernando.salons/',
    Icon: Instagram,
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/loveramanifernando/',
    Icon: Facebook,
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@ramanifernandosalons',
    Icon: TikTokIcon,
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@ramanifernandosalons',
    Icon: Youtube,
  },
];

export const ContactPage: React.FC = () => {
  return (
    <div className="pt-20 sm:pt-24 min-h-screen bg-white text-black overflow-x-hidden">

      {/* Header */}
      <section className="py-14 sm:py-20 bg-black text-white text-center border-b border-neutral-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-white/70 font-semibold block mb-2">
            We Are Here to Assist You
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl text-white mb-3 sm:mb-4 break-words">
            Get in Touch
          </h1>
          <p className="text-white/70 text-xs sm:text-base max-w-2xl mx-auto font-light leading-relaxed px-2">
            Reach our corporate office, contact your nearest branch directly, or book your appointment online.
          </p>
        </div>
      </section>

      {/* Main Grid: Office + Directory */}
      <section className="py-10 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">

            {/* Left: Central Corporate Office */}
            <div className="lg:col-span-5 space-y-6">

              <div className="bg-white p-5 sm:p-8 rounded-2xl border border-neutral-200 shadow-sm space-y-5 sm:space-y-6">
                <div>
                  <span className="text-[9px] uppercase tracking-[0.25em] text-black font-semibold block mb-1">
                    Central Corporate Office
                  </span>
                  <h2 className="font-heading text-xl sm:text-2xl text-black">
                    Ramani Fernando Salons Head Office
                  </h2>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-black">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-black flex-shrink-0 mt-0.5" />
                    <span>
                      70-1/14H, 1st Floor, Lucky Plaza, St. Anthony’s Mawatha, Colombo 03, Sri Lanka
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-black flex-shrink-0 mt-0.5" />
                    <div>
                      <a href="tel:+94112576065" className="hover:underline font-medium block">
                        011 257 6065 / 011 257 7362 / 011 257 4141
                      </a>
                      <span className="text-black text-xs block mt-1 leading-relaxed">
                        Elibank: 2582176 • Taj: 2446622 • Cinnamon Grand: 2437437 • Hilton: 2544644 · Kandy: 0814933944 • Mt Lavinia: 2718830 • Kohuwala: 2815373
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-black flex-shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <a href="mailto:info@ramanifernandosalons.com" className="hover:underline block font-medium">
                        info@ramanifernandosalons.com
                      </a>
                      <a href="mailto:ramanif@gmail.com" className="hover:underline text-black text-xs block">
                        ramanif@gmail.com
                      </a>
                      <a href="mailto:ramanif.academy@gmail.com" className="hover:underline text-black text-xs block">
                        Academy: ramanif.academy@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-black flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-medium text-black block">Monday – Saturday</span>
                      <span className="text-xs text-black">
                        Office: 8:30 AM – 5:00 PM • Salons: 9:00 AM – 7:00 PM
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* MioSalon Booking */}
              <div className="bg-neutral-50 p-5 sm:p-7 rounded-2xl border border-neutral-200">
                <h3 className="font-heading text-lg sm:text-xl text-black mb-2">
                  Book Online with MioSalon
                </h3>
                <p className="text-xs text-black leading-relaxed mb-4">
                  Instant branch, stylist and service selection with live availability.
                </p>
                <a
                  href={MIO_SALON_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 rounded-full bg-black hover:bg-neutral-800 text-white text-[11px] uppercase tracking-[0.2em] font-semibold border border-black transition-colors active:scale-95"
                >
                  <span>Book on MioSalon</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>

            {/* Right: Salon Directory */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">

                <div className="px-5 sm:px-8 pt-6 sm:pt-8 pb-4 border-b border-neutral-200 flex items-end justify-between gap-3">
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.25em] text-black font-semibold block mb-1">
                      Salon Directory
                    </span>
                    <h2 className="font-heading text-xl sm:text-2xl text-black">
                      Our Branches
                    </h2>
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-black font-sans flex-shrink-0">
                    {locationsData.length} Locations
                  </span>
                </div>

                <div className="divide-y divide-neutral-200">
                  {locationsData.map((loc) => (
                    <div key={loc.id} className="px-5 sm:px-8 py-5">
                      <h3 className="font-heading text-base sm:text-lg text-black leading-snug">
                        {loc.name}
                      </h3>

                      <p className="text-xs text-black mt-1.5 leading-relaxed">
                        {loc.address}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                        <a
                          href={`tel:${loc.phone[0].replace(/\s+/g, '')}`}
                          className="inline-flex items-center gap-2 text-xs text-black font-medium hover:underline"
                        >
                          <Phone className="w-3.5 h-3.5 text-black flex-shrink-0" />
                          <span>{loc.phone[0]}</span>
                        </a>

                        <a
                          href={loc.googleMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-black hover:bg-neutral-800 text-white text-[10px] uppercase tracking-[0.15em] font-semibold border border-black transition-colors active:scale-95"
                        >
                          <Navigation className="w-3 h-3 flex-shrink-0" />
                          <span>Directions</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </div>

          </div>

          {/* Social Media */}
          <div className="mt-10 sm:mt-14 border border-neutral-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <span className="text-[9px] uppercase tracking-[0.25em] text-black font-semibold block mb-1">
                Follow the Salon
              </span>
              <h2 className="font-heading text-xl sm:text-2xl text-black">
                Ramani Fernando on Social
              </h2>
            </div>

            <div className="flex items-center gap-3">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="w-11 h-11 rounded-full bg-black text-white flex items-center justify-center border border-black hover:bg-white hover:text-black transition-colors active:scale-95"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default ContactPage;
