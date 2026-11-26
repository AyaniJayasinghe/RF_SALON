import React, { useState } from 'react';
import { X, Calendar, Clock, MapPin, Sparkles, CheckCircle2, MessageCircle, Phone, AlertCircle } from 'lucide-react';
import { locationsData } from '../data/locationsData';
import { servicesData } from '../data/servicesData';
import { AppointmentFormData, BookingConfirmation } from '../types';
import { MIO_SALON_BOOKING_URL } from '../config/booking';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefillService?: string;
  prefillSalon?: string;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  prefillService,
  prefillSalon,
}) => {
  const [formData, setFormData] = useState<AppointmentFormData>({
    fullName: '',
    mobileNumber: '',
    email: '',
    preferredSalon: prefillSalon || locationsData[0].id,
    serviceCategory: 'hair',
    service: prefillService || servicesData[0].items[0].name,
    preferredDate: '',
    preferredTime: '10:00 AM',
    numberOfPeople: 1,
    stylistPreference: 'Any Senior Stylist',
    additionalNotes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);

  if (!isOpen) return null;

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
    }, 800);
  };

  const handleReset = () => {
    setConfirmation(null);
    onClose();
  };

  const selectedSalonObj = locationsData.find((l) => l.id === formData.preferredSalon) || locationsData[0];

  return (
    <div className="fixed inset-0 z-50 bg-[#0D0D0D]/85 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-black/10 overflow-hidden my-auto max-h-[94vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="bg-[#0D0D0D] text-white px-5 sm:px-8 py-4 sm:py-6 relative flex-shrink-0 border-b border-white/10">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-5 sm:right-5 text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 active:scale-95 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5 text-white" />
          </button>

          <span className="text-[9px] uppercase tracking-[0.25em] text-white/70 font-semibold block mb-0.5">
            Bespoke Salon Reservations
          </span>
          <h2 className="font-serif text-xl sm:text-3xl font-normal text-white">
            {confirmation ? 'Appointment Request Received' : 'Reserve Your Experience'}
          </h2>
          <p className="text-white/70 text-[11px] sm:text-xs mt-0.5">
            {confirmation
              ? 'Thank you for choosing Ramani Fernando Salons.'
              : 'Fill in your details below and our concierge will contact you to confirm.'}
          </p>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-8 overflow-y-auto flex-1 bg-white">
          {confirmation ? (
            /* Confirmation State */
            <div className="text-center py-2 sm:py-4 space-y-5 animate-fade-in">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-100 border-2 border-emerald-500/40 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 sm:w-9 sm:h-9" />
              </div>

              <div>
                <span className="text-xs uppercase tracking-widest text-charcoal font-semibold block mb-1">
                  Reference #{confirmation.referenceNumber}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-charcoal font-medium">
                  We Have Received Your Request!
                </h3>
                <div className="inline-flex items-center gap-1.5 mt-2 px-3 py-1 bg-amber-50 border border-amber-300 rounded-full text-amber-900 text-[11px] sm:text-xs">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
                  <span>Pending Salon Stylist Confirmation</span>
                </div>
              </div>

              <div className="bg-neutral-50 rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-black/10 text-left text-xs sm:text-sm space-y-2 max-w-lg mx-auto shadow-sm">
                <div className="flex justify-between py-1 border-b border-black/5">
                  <span className="text-charcoal/60">Guest Name</span>
                  <span className="font-medium text-charcoal">{formData.fullName}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-black/5">
                  <span className="text-charcoal/60">Salon Branch</span>
                  <span className="font-medium text-charcoal truncate ml-2">{selectedSalonObj.name} ({selectedSalonObj.city})</span>
                </div>
                <div className="flex justify-between py-1 border-b border-black/5">
                  <span className="text-charcoal/60">Treatment</span>
                  <span className="font-medium text-charcoal truncate ml-2">{formData.service}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-black/5">
                  <span className="text-charcoal/60">Date & Time</span>
                  <span className="font-medium text-charcoal">{formData.preferredDate || 'Earliest Slot'} at {formData.preferredTime}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-charcoal/60">Mobile</span>
                  <span className="font-medium text-charcoal">{formData.mobileNumber}</span>
                </div>
              </div>

              <p className="text-[11px] sm:text-xs text-charcoal/70 max-w-md mx-auto leading-relaxed px-1">
                An appointment is <strong className="text-charcoal">only confirmed</strong> after our salon branch manager speaks directly with you to verify stylist scheduling. We will contact you within 30 minutes during opening hours.
              </p>

              {/* Fast WhatsApp Connect */}
              <div className="pt-2 flex flex-col sm:flex-row gap-2.5 sm:gap-3 justify-center">
                <a
                  href={`https://wa.me/94777123456?text=Hello%20Ramani%20Fernando%20Salons,%20I%20just%20submitted%20appointment%20request%20${confirmation.referenceNumber}%20for%20${encodeURIComponent(formData.service)}%20at%20${encodeURIComponent(selectedSalonObj.name)}.%20Please%20confirm%20my%20slot.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all active:scale-95"
                >
                  <MessageCircle className="w-4 h-4 flex-shrink-0" />
                  <span>Confirm Faster via WhatsApp</span>
                </a>

                <button
                  onClick={handleReset}
                  className="px-6 py-3 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white font-medium text-xs uppercase tracking-wider transition-all active:scale-95"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            /* Booking Form */
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              
              {/* Direct MioSalon Booking Button */}
              <div className="bg-neutral-50 border border-black/10 rounded-xl p-3.5 flex items-center justify-between gap-3">
                <div className="text-left">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-charcoal block">
                    Instant Live Booking
                  </span>
                  <p className="text-xs text-charcoal/80">
                    Book immediately with real-time slot selection on MioSalon.
                  </p>
                </div>
                <a
                  href={MIO_SALON_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-[#4A0404] text-white hover:bg-[#300202] text-[11px] font-semibold uppercase tracking-wider transition-all whitespace-nowrap shadow-sm active:scale-95 flex items-center gap-1.5"
                >
                  <Calendar className="w-3.5 h-3.5 text-white" />
                  <span>Open MioSalon</span>
                </a>
              </div>
              
              {/* Salon Selection */}
              <div>
                <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-charcoal mb-1 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-charcoal flex-shrink-0" />
                  <span>Select Salon Branch *</span>
                </label>
                <select
                  name="preferredSalon"
                  value={formData.preferredSalon}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50 text-charcoal text-sm focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                >
                  {locationsData.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.name} — {loc.city}
                    </option>
                  ))}
                </select>
                <p className="text-[10px] text-charcoal/60 mt-1 italic">
                  Direct Line: {selectedSalonObj.phone[0]} | Hours: {selectedSalonObj.hours}
                </p>
              </div>

              {/* Service Selection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-charcoal mb-1">
                    Category *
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
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50 text-charcoal text-sm focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                  >
                    <option value="hair">Haute Hair & Cuts</option>
                    <option value="skin">Skin Aesthetics & Facials</option>
                    <option value="nails">The Nail Bar</option>
                    <option value="makeup">Bridal & Glamour Makeup</option>
                    <option value="body">Body Spa & Wellness</option>
                    <option value="waxing">Waxing & Threading</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-charcoal mb-1">
                    Specific Treatment *
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50 text-charcoal text-sm focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10"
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

              {/* Date, Time & Number of Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-charcoal mb-1 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-charcoal flex-shrink-0" />
                    <span>Preferred Date *</span>
                  </label>
                  <input
                    type="date"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleInputChange}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50 text-charcoal text-sm focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                  />
                </div>

                <div>
                  <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-charcoal mb-1 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-charcoal flex-shrink-0" />
                    <span>Preferred Time *</span>
                  </label>
                  <select
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50 text-charcoal text-sm focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                  >
                    <option value="09:00 AM">09:00 AM</option>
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
                  <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-charcoal mb-1">
                    Guests *
                  </label>
                  <select
                    name="numberOfPeople"
                    value={formData.numberOfPeople}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50 text-charcoal text-sm focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                  >
                    <option value={1}>1 Person</option>
                    <option value={2}>2 People</option>
                    <option value={3}>3 People</option>
                    <option value={4}>4+ (Group / Bridal)</option>
                  </select>
                </div>
              </div>

              {/* Guest Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-charcoal mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="e.g. Ruwani Perera"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50 text-charcoal text-sm focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                  />
                </div>

                <div>
                  <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-charcoal mb-1 flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-charcoal flex-shrink-0" />
                    <span>Mobile (WhatsApp) *</span>
                  </label>
                  <input
                    type="tel"
                    name="mobileNumber"
                    placeholder="e.g. +94 77 123 4567"
                    value={formData.mobileNumber}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50 text-charcoal text-sm focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-charcoal mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="e.g. ruwani@gmail.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50 text-charcoal text-sm focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                  />
                </div>

                <div>
                  <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-charcoal mb-1">
                    Stylist Preference
                  </label>
                  <select
                    name="stylistPreference"
                    value={formData.stylistPreference}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50 text-charcoal text-sm focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10"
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
                <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-charcoal mb-1">
                  Additional Notes
                </label>
                <textarea
                  name="additionalNotes"
                  rows={2}
                  placeholder="e.g. Pre-wedding trial, or hair length details..."
                  value={formData.additionalNotes}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 bg-neutral-50 text-charcoal text-sm focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                />
              </div>

              {/* Submission Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 sm:py-4 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white font-semibold uppercase tracking-[0.18em] text-xs shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-75"
                >
                  {isSubmitting ? (
                    <span>Submitting Request...</span>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-white flex-shrink-0" />
                      <span>Request Appointment</span>
                    </>
                  )}
                </button>
                <p className="text-[10px] text-charcoal/50 text-center mt-2">
                  * Appointments are confirmed upon phone or WhatsApp verification.
                </p>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
