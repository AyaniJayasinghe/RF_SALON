import React, { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { Phone, Mail, MapPin, MessageCircle, Clock, Send, CheckCircle2, ChevronDown, Sparkles } from 'lucide-react';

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
      a: 'Yes, bespoke embossed gift vouchers are available in denominations starting from LKR 5,000, redeemable across all our 15+ salon locations for services and aftercare products.'
    }
  ];

  return (
    <div className="pt-20 sm:pt-24 min-h-screen bg-[#FAF7F2] overflow-x-hidden">
      
      {/* Header */}
      <section className="py-14 sm:py-20 bg-burgundy text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-gold-light font-semibold block mb-2">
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
      <section className="py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            
            {/* Left: Contact Info Cards */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="bg-white p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-gold/30 shadow-luxury space-y-5 sm:space-y-6">
                <div>
                  <span className="text-[9px] uppercase tracking-[0.25em] text-burgundy font-semibold block mb-1">
                    Central Headquarters
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl text-charcoal">
                    Colombo 07 Flagship
                  </h3>
                </div>

                <div className="space-y-3.5 sm:space-y-4 text-xs sm:text-sm text-charcoal/80">
                  <div className="flex items-start gap-2.5 sm:gap-3">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-burgundy flex-shrink-0 mt-0.5" />
                    <span>65/2 Horton Place, Cinnamon Gardens, Colombo 07, Sri Lanka</span>
                  </div>

                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-burgundy flex-shrink-0" />
                    <div>
                      <a href="tel:+94112682981" className="hover:text-burgundy font-medium block">
                        +94 11 268 2981 / +94 11 268 2982
                      </a>
                      <a href="tel:+94112582176" className="text-charcoal/60 hover:text-burgundy text-xs">
                        Elibank Branch: +94 11 258 2176
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 flex-shrink-0" />
                    <a
                      href="https://wa.me/94777123456"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 font-semibold hover:underline"
                    >
                      WhatsApp: +94 77 712 3456
                    </a>
                  </div>

                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-gold flex-shrink-0" />
                    <a href="mailto:info@ramanifernando.com" className="hover:text-burgundy">
                      info@ramanifernando.com
                    </a>
                  </div>

                  <div className="flex items-start gap-2.5 sm:gap-3">
                    <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-medium text-charcoal block">Tuesday – Sunday</span>
                      <span className="text-xs text-charcoal/60">9:00 AM – 7:00 PM (Hotel branches open Mon)</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Direct Booking Reminder */}
              <div className="bg-rose-light p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-burgundy/20 text-center">
                <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-burgundy mx-auto mb-2" />
                <h4 className="font-serif text-base sm:text-lg text-burgundy font-medium mb-1">
                  Need to Book an Appointment?
                </h4>
                <p className="text-xs text-charcoal/70 mb-3 sm:mb-4">
                  Use our fast online reservation system with branch and stylist selection.
                </p>
                <a
                  href="#booking"
                  onClick={(e) => {
                    e.preventDefault();
                    window.location.hash = '#booking';
                  }}
                  className="inline-block px-6 py-2.5 rounded-full bg-burgundy text-white text-xs uppercase tracking-wider font-semibold hover:bg-burgundy-800 transition-colors active:scale-95"
                >
                  Go to Booking Form
                </a>
              </div>

            </div>

            {/* Right: Message Form */}
            <div className="lg:col-span-7 bg-white p-4 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl border border-gold/30 shadow-luxury">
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
                    className="px-6 py-2.5 rounded-full bg-burgundy text-white text-xs uppercase tracking-wider font-medium active:scale-95 transition-transform"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.25em] text-burgundy font-semibold block mb-1">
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
                        className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border border-gold/30 bg-[#FAF7F2] text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-burgundy/30"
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
                        className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border border-gold/30 bg-[#FAF7F2] text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-burgundy/30"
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
                        className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border border-gold/30 bg-[#FAF7F2] text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-burgundy/30"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                        Subject / Topic *
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border border-gold/30 bg-[#FAF7F2] text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-burgundy/30"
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
                      className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border border-gold/30 bg-[#FAF7F2] text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-burgundy/30"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 sm:py-4 rounded-full bg-burgundy hover:bg-burgundy-800 text-white font-semibold text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] border border-gold shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
                  >
                    <Send className="w-4 h-4 text-gold flex-shrink-0" />
                    <span>Submit Inquiry</span>
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-12 sm:py-20 bg-white border-t border-gold/20">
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
                className="rounded-xl sm:rounded-2xl border border-gold/20 overflow-hidden bg-[#FAF7F2] transition-all"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-3 font-serif text-base sm:text-lg text-charcoal hover:text-burgundy transition-colors"
                >
                  <span className="font-medium leading-snug">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gold flex-shrink-0 transition-transform duration-300 ${
                      expandedFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expandedFaq === index && (
                  <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-0 text-xs sm:text-sm text-charcoal/70 leading-relaxed border-t border-gold/10">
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
