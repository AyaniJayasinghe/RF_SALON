import React, { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { Phone, Mail, MapPin, MessageCircle, Clock, Send, CheckCircle2, ChevronDown, Sparkles } from 'lucide-react';
import { MIO_SALON_BOOKING_URL } from '../config/booking';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const faqs = [
    {
      q: 'How far in advance should I book my bridal dressing consultation?',
      a: 'We strongly advise reserving your wedding date 4 to 9 months in advance, especially during the peak wedding auspicious months. This allows ample time for hair conditioning treatments, trials, and bridal suite allocations.'
    },
    {
      q: 'Do I need a prior appointment for haircuts or blowouts?',
      a: 'While we accommodate walk-ins subject to stylist availability, prior appointments are strongly recommended to guarantee your preferred senior stylist or master colorist without waiting.'
    },
    {
      q: 'What brand of hair and skin products do you use?',
      a: 'We strictly utilize certified authentic international brands, including L’Oréal Professionnel, Kérastase Paris, MAC Cosmetics, and clinical dermatological formulations.'
    },
    {
      q: 'Is parking available at your Colombo salons?',
      a: 'Yes. Our Colombo 07 Flagship features dedicated on-site parking with valet attendants. Our hotel branches (Hilton Colombo, Cinnamon Grand, Taj Samudra) provide complimentary 5-star hotel parking.'
    },
    {
      q: 'Can I purchase luxury Salon Gift Vouchers?',
      a: 'Yes, bespoke embossed gift vouchers are available in denominations starting from LKR 5,000, redeemable across all our 10 salon branches for services and aftercare products.'
    }
  ];

  return (
    <div className="pt-20 sm:pt-24 min-h-screen bg-white overflow-x-hidden">
      
      {/* Header */}
      <section className="py-14 sm:py-20 bg-[#0D0D0D] text-white text-center relative overflow-hidden border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-white/80 font-semibold block mb-2">
            We Are Here to Assist You
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal text-white mb-3 sm:mb-4 break-words">
            Contact & Guest Concierge
          </h1>
          <p className="text-white/80 text-xs sm:text-base max-w-2xl mx-auto font-light leading-relaxed px-2">
            Reach out for bridal inquiries, salon consultations, press collaborations, or academy admissions across Sri Lanka.
          </p>
        </div>
      </section>

      {/* Main Grid: Info + Contact Form */}
      <section className="py-10 sm:py-16 bg-neutral-50/50">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            
            {/* Left: Contact Info Cards */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="bg-white p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-black/10 shadow-sm space-y-5 sm:space-y-6">
                <div>
                  <span className="text-[9px] uppercase tracking-[0.25em] text-neutral-500 font-semibold block mb-1">
                    Central Corporate Office
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl text-charcoal">
                    Ramani Fernando Salons Head Office
                  </h3>
                </div>

                <div className="space-y-3.5 sm:space-y-4 text-xs sm:text-sm text-charcoal/80">
                  <div className="flex items-start gap-2.5 sm:gap-3">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-700 flex-shrink-0 mt-0.5" />
                    <span>70-1/14H, 1st Floor, Lucky Plaza, St. Anthony’s Mawatha, Colombo 03, Sri Lanka</span>
                  </div>

                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-700 flex-shrink-0" />
                    <div>
                      <a href="tel:+94112576065" className="hover:text-black font-medium block">
                        011 257 6065 / 011 257 7362 / 011 257 4141
                      </a>
                      <span className="text-charcoal/60 text-xs block mt-0.5">
                        Elibank: 2582176 • Taj: 2446622 • Cinnamon Grand: 2437437 • Hilton: 2544644 • Kandy: 0814933944 • Mt Lavinia: 2718830 • Kohuwala: 2815373
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-500 flex-shrink-0" />
                    <div>
                      <a href="mailto:info@ramanifernandosalons.com" className="hover:text-black block font-medium">
                        info@ramanifernandosalons.com
                      </a>
                      <a href="mailto:ramanif@gmail.com" className="text-charcoal/60 hover:text-black text-xs block">
                        ramanif@gmail.com
                      </a>
                      <a href="mailto:ramanif.academy@gmail.com" className="text-charcoal/60 hover:text-black text-xs block">
                        Academy: ramanif.academy@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 sm:gap-3">
                    <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-medium text-charcoal block">Monday – Saturday</span>
                      <span className="text-xs text-charcoal/60">Office: 8:30 AM – 5:00 PM • Salons: 9:00 AM – 7:00 PM</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Direct Booking Reminder */}
              <div className="bg-neutral-100 p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-black/10 text-center">
                <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-neutral-700 mx-auto mb-2" />
                <h4 className="font-serif text-base sm:text-lg text-[#0D0D0D] font-medium mb-1">
                  Need to Book an Appointment?
                </h4>
                <p className="text-xs text-charcoal/70 mb-3 sm:mb-4">
                  Use our live MioSalon online booking platform with instant branch, stylist, and service selection.
                </p>
                <a
                  href={MIO_SALON_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-6 py-2.5 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white text-xs uppercase tracking-wider font-semibold border border-[#4A0404] transition-colors active:scale-95 shadow-sm"
                >
                  Book Online on MioSalon
                </a>
              </div>

            </div>

            {/* Right: Message Form */}
            <div className="lg:col-span-7 bg-white p-4 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl border border-black/10 shadow-sm">
              {isSubmitted ? (
                <div className="text-center py-8 sm:py-12 space-y-4">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8 sm:w-9 sm:h-9" />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-charcoal">
                    Thank You for Contacting Us
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal/70 max-w-md mx-auto leading-relaxed px-2">
                    Your message has been received by our salon guest concierge. We will respond via email or phone shortly.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2.5 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white text-xs uppercase tracking-wider font-medium active:scale-95 transition-transform"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.25em] text-neutral-500 font-semibold block mb-1">
                      Online Inquiry
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal font-normal">
                      Send Us a Message
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Amanda De Silva"
                        className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50 text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                        Contact Mobile *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. +94 77 123 4567"
                        className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50 text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. amanda@gmail.com"
                        className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50 text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                        Subject / Topic *
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50 text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black"
                      >
                        <option value="General Inquiry">General Salon Inquiry</option>
                        <option value="Bridal Dressing">Bridal Dressing & Trials</option>
                        <option value="Academy Courses">Sunsilk Academy Courses</option>
                        <option value="Corporate / Events">Fashion Week & Corporate Styling</option>
                        <option value="Feedback">Guest Experience Feedback</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                      Your Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please share any questions or specific details regarding your inquiry..."
                      className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50 text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 sm:py-4 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white font-semibold text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] border border-[#4A0404] shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
                  >
                    <Send className="w-4 h-4 text-white flex-shrink-0" />
                    <span>Submit Inquiry</span>
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-12 sm:py-20 bg-white border-t border-black/10">
        <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8">
          
          <SectionHeading
            badge="Common Inquiries"
            title="Frequently Asked Questions"
            subtitle="Everything you need to know about preparing for your luxury appointment."
          />

          <div className="space-y-3 sm:space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="rounded-xl sm:rounded-2xl border border-black/10 overflow-hidden bg-neutral-50 transition-all"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-3 font-serif text-base sm:text-lg text-charcoal hover:text-black transition-colors"
                >
                  <span className="font-medium leading-snug">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-neutral-400 flex-shrink-0 transition-transform duration-300 ${
                      expandedFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expandedFaq === index && (
                  <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-0 text-xs sm:text-sm text-charcoal/70 leading-relaxed border-t border-black/5">
                    <p className="pt-2.5 sm:pt-3">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
};

export default ContactPage;
