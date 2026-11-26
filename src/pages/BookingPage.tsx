import React, { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { locationsData } from '../data/locationsData';
import { servicesData } from '../data/servicesData';
import { AppointmentFormData, BookingConfirmation } from '../types';
import { Calendar, Clock, MapPin, Phone, User, Mail, Sparkles, CheckCircle2, MessageCircle, AlertCircle, Shield } from 'lucide-react';
import { MIO_SALON_BOOKING_URL } from '../config/booking';

interface BookingPageProps {
  initialService?: string;
  initialSalon?: string;
}

export const BookingPage: React.FC<BookingPageProps> = ({ initialService, initialSalon }) => {
  const [formData, setFormData] = useState<AppointmentFormData>({
    fullName: '',
    mobileNumber: '',
    email: '',
    preferredSalon: initialSalon || locationsData[0].id,
    serviceCategory: 'hair',
    service: initialService || servicesData[0].items[0].name,
    preferredDate: '',
    preferredTime: '10:00 AM',
    numberOfPeople: 1,
    stylistPreference: 'Any Senior Stylist',
    additionalNotes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const refNumber = `RF-${Math.floor(100000 + Math.random() * 900000)}`;
      setConfirmation({
        referenceNumber: refNumber,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'PENDING_CONFIRMATION',
        details: formData,
      });
      setIsSubmitting(false);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }, 800);
  };

  const selectedSalonObj = locationsData.find((l) => l.id === formData.preferredSalon) || locationsData[0];

  return (
    <div className="pt-20 sm:pt-24 min-h-screen bg-white overflow-x-hidden">
      
      {/* Header */}
      <section className="py-14 sm:py-20 bg-[#0D0D0D] text-white text-center relative overflow-hidden border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-white/80 font-semibold block mb-2">
            Priority Reservations
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal text-white mb-3 sm:mb-4 break-words">
            Book an Appointment
          </h1>
          <p className="text-white/80 text-xs sm:text-base max-w-2xl mx-auto font-light leading-relaxed px-2">
            Reserve your bespoke hair, skin, nail, or bridal appointment at any of our salon locations across Sri Lanka.
          </p>
        </div>
      </section>

      {/* Main Container */}
      <section className="py-10 sm:py-16 bg-neutral-50/50">
        <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8">
          
          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 md:p-12 border border-black/10 shadow-sm">
            
            {confirmation ? (
              /* Confirmation State */
              <div className="text-center py-4 sm:py-6 space-y-5 sm:space-y-6 animate-fade-in">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-emerald-100 border-2 border-emerald-500/40 text-emerald-700 flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10" />
                </div>

                <div>
                  <span className="text-[10px] sm:text-xs uppercase tracking-widest text-charcoal font-semibold block mb-1">
                    Booking Reference #{confirmation.referenceNumber}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-4xl text-charcoal font-medium">
                    Appointment Request Received
                  </h2>
                  <div className="inline-flex items-center gap-1.5 mt-2.5 px-3 py-1 bg-amber-50 border border-amber-300 rounded-full text-amber-900 text-[11px] sm:text-xs">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
                    <span>Pending Branch Manager Confirmation</span>
                  </div>
                </div>

                <div className="bg-neutral-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-black/10 text-left text-xs sm:text-sm space-y-2.5 max-w-lg mx-auto shadow-sm">
                  <div className="flex justify-between py-1 border-b border-black/5">
                    <span className="text-charcoal/60">Guest Name</span>
                    <span className="font-medium text-charcoal">{formData.fullName}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-black/5">
                    <span className="text-charcoal/60">Salon Branch</span>
                    <span className="font-medium text-charcoal text-right ml-2">{selectedSalonObj.name} ({selectedSalonObj.city})</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-black/5">
                    <span className="text-charcoal/60">Treatment</span>
                    <span className="font-medium text-charcoal text-right ml-2">{formData.service}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-black/5">
                    <span className="text-charcoal/60">Date & Time</span>
                    <span className="font-medium text-charcoal text-right ml-2">{formData.preferredDate || 'Earliest Date'} at {formData.preferredTime}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-black/5">
                    <span className="text-charcoal/60">Party Size</span>
                    <span className="font-medium text-charcoal">{formData.numberOfPeople} Guest(s)</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-charcoal/60">Mobile Number</span>
                    <span className="font-medium text-charcoal">{formData.mobileNumber}</span>
                  </div>
                </div>

                <p className="text-[11px] sm:text-sm text-charcoal/70 max-w-md mx-auto leading-relaxed px-1">
                  As part of our personalized guest care, an appointment is only locked in after our salon branch manager speaks directly with you to verify stylist availability and service requirements. We will call you within 30 minutes during opening hours.
                </p>

                {/* WhatsApp Direct Action */}
                <div className="pt-3 sm:pt-4 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                  <a
                    href={`https://wa.me/94777123456?text=Hello%20Ramani%20Fernando%20Salons,%20I%20just%20submitted%20appointment%20request%20${confirmation.referenceNumber}%20for%20${encodeURIComponent(formData.service)}%20at%20${encodeURIComponent(selectedSalonObj.name)}.%20Please%20confirm%20my%20slot.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-6 sm:px-8 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95"
                  >
                    <MessageCircle className="w-4 h-4 flex-shrink-0" />
                    <span>Confirm Faster via WhatsApp</span>
                  </a>

                  <button
                    onClick={() => setConfirmation(null)}
                    className="w-full sm:w-auto px-6 sm:px-8 py-3.5 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white font-semibold text-xs uppercase tracking-wider transition-all active:scale-95"
                  >
                    Submit Another Booking
                  </button>
                </div>
              </div>
            ) : (
              /* Booking Form */
              <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                
                {/* Instant MioSalon Online Booking Callout */}
                <div className="bg-neutral-900 p-5 sm:p-6 rounded-xl sm:rounded-2xl border border-black/20 text-white flex flex-col md:flex-row items-center justify-between gap-4 shadow-md">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-white/90 text-[10px] font-semibold uppercase tracking-wider mb-1.5">
                      <Sparkles className="w-3 h-3 text-white" />
                      <span>Live Online Booking Platform</span>
                    </div>
                    <h3 className="font-serif text-lg sm:text-xl font-medium text-white">
                      Instant Confirmation via MioSalon
                    </h3>
                    <p className="text-white/70 text-xs sm:text-sm mt-1 max-w-lg font-light">
                      Book directly on our official MioSalon platform for real-time stylist availability and immediate appointment confirmation.
                    </p>
                  </div>
                  <a
                    href={MIO_SALON_BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full md:w-auto px-6 py-3 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white font-semibold text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 text-center flex-shrink-0 flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-4 h-4 text-white" />
                    <span>Open MioSalon Booking</span>
                  </a>
                </div>

                <div className="pt-2">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-charcoal/60 font-semibold block mb-1">
                    Step 1: Location & Services
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl text-charcoal font-normal">
                    Or Request an Appointment Directly
                  </h2>
                </div>

                {/* Preferred Salon */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-neutral-700" />
                    <span>Select Salon Branch *</span>
                  </label>
                  <select
                    name="preferredSalon"
                    value={formData.preferredSalon}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-neutral-300 bg-neutral-50 text-charcoal text-sm focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                  >
                    {locationsData.map((loc) => (
                      <option key={loc.id} value={loc.id}>
                        {loc.name} — {loc.city} ({loc.address})
                      </option>
                    ))}
                  </select>
                  <p className="text-[11px] text-charcoal/60 mt-1 italic">
                    Location Direct Line: {selectedSalonObj.phone[0]} | Hours: {selectedSalonObj.hours}
                  </p>
                </div>

                {/* Service Category & Specific Service */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                      Service Category *
                    </label>
                    <select
                      name="serviceCategory"
                      value={formData.serviceCategory}
                      onChange={(e) => {
                        const newCat = e.target.value;
                        const firstService = servicesData.find((c) => c.id === newCat)?.items[0]?.name || '';
                        setFormData((prev) => ({
                          ...prev,
                          serviceCategory: newCat,
                          service: firstService,
                        }));
                      }}
                      className="w-full px-4 py-3 rounded-xl border border-neutral-300 bg-neutral-50 text-charcoal text-sm focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                    >
                      <option value="hair">Haute Hair & Cuts</option>
                      <option value="skin">Skin Aesthetics & Facials</option>
                      <option value="nails">The Luxury Nail Bar</option>
                      <option value="makeup">Bridal Dressing & Makeup</option>
                      <option value="body">Body Spa & Wellness</option>
                      <option value="waxing">Waxing & Precision Threading</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                      Specific Service / Treatment *
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-neutral-300 bg-neutral-50 text-charcoal text-sm focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                    >
                      {servicesData
                        .find((c) => c.id === formData.serviceCategory)
                        ?.items.map((srv) => (
                          <option key={srv.id} value={srv.name}>
                            {srv.name} ({srv.duration})
                          </option>
                        ))}
                    </select>
                  </div>
                </div>

                <div className="pt-2 border-t border-black/10">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-charcoal/60 font-semibold block mb-1">
                    Step 2: Date & Scheduling
                  </span>
                  <h3 className="font-serif text-2xl text-charcoal font-normal mb-4">
                    When Would You Like to Visit?
                  </h3>
                </div>

                {/* Date, Time & Number of People */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-neutral-700" />
                      <span>Preferred Date *</span>
                    </label>
                    <input
                      type="date"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleInputChange}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 rounded-xl border border-neutral-300 bg-neutral-50 text-charcoal text-sm focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-neutral-700" />
                      <span>Preferred Time *</span>
                    </label>
                    <select
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-neutral-300 bg-neutral-50 text-charcoal text-sm focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                    >
                      <option value="09:00 AM">09:00 AM (Opening Slot)</option>
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="11:30 AM">11:30 AM</option>
                      <option value="01:00 PM">01:00 PM</option>
                      <option value="02:30 PM">02:30 PM</option>
                      <option value="04:00 PM">04:00 PM</option>
                      <option value="05:30 PM">05:30 PM</option>
                      <option value="06:30 PM">06:30 PM</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                      Number of People *
                    </label>
                    <select
                      name="numberOfPeople"
                      value={formData.numberOfPeople}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-neutral-300 bg-neutral-50 text-charcoal text-sm focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                    >
                      <option value={1}>1 Guest</option>
                      <option value={2}>2 Guests</option>
                      <option value={3}>3 Guests</option>
                      <option value={4}>4+ (Bridal Party / Group)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2 border-t border-black/10">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-charcoal/60 font-semibold block mb-1">
                    Step 3: Guest Information
                  </span>
                  <h3 className="font-serif text-2xl text-charcoal font-normal mb-4">
                    Your Contact Details
                  </h3>
                </div>

                {/* Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      placeholder="e.g. Ruwani Fernando"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-neutral-300 bg-neutral-50 text-charcoal text-sm focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5 flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-neutral-700" />
                      <span>Mobile Number (WhatsApp Preferred) *</span>
                    </label>
                    <input
                      type="tel"
                      name="mobileNumber"
                      placeholder="e.g. +94 77 123 4567"
                      value={formData.mobileNumber}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-neutral-300 bg-neutral-50 text-charcoal text-sm focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                    />
                  </div>
                </div>

                {/* Email & Stylist */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5 flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-neutral-700" />
                      <span>Email Address *</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="e.g. ruwani@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-neutral-300 bg-neutral-50 text-charcoal text-sm focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                      Stylist / Specialist Preference
                    </label>
                    <select
                      name="stylistPreference"
                      value={formData.stylistPreference}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-neutral-300 bg-neutral-50 text-charcoal text-sm focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                    >
                      <option value="Any Senior Stylist">First Available Senior Stylist</option>
                      <option value="Master Stylist">Master Stylist</option>
                      <option value="Bridal Specialist">Senior Bridal Artist</option>
                      <option value="Skin Aesthetician">Senior Skin Aesthetician</option>
                    </select>
                  </div>
                </div>

                {/* Additional Notes */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                    Additional Notes or Special Requests
                  </label>
                  <textarea
                    name="additionalNotes"
                    rows={3}
                    placeholder="e.g. Pre-wedding trial, specific hair length/texture, or special occasion timing..."
                    value={formData.additionalNotes}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50 text-charcoal text-sm focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                  />
                </div>

                {/* CTA */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white font-semibold text-xs uppercase tracking-[0.2em] shadow-lg transition-all flex items-center justify-center gap-2 group disabled:opacity-75"
                  >
                    {isSubmitting ? (
                      <span>Sending Request...</span>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 text-white group-hover:rotate-12 transition-transform" />
                        <span>Request Appointment</span>
                      </>
                    )}
                  </button>
                  <p className="text-[11px] text-charcoal/50 text-center mt-3">
                    * No online prepayment required. Appointments are confirmed upon phone or WhatsApp verification by our salon concierge.
                  </p>
                </div>

              </form>
            )}

          </div>

        </div>
      </section>

    </div>
  );
};

export default BookingPage;
