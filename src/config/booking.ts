export const MIO_SALON_BOOKING_URL = 'https://www.welns.io/product/booking/WFRCHN298142?bk_src=LI103';

/**
 * Opens the official MioSalon / Welns online booking portal in a secure new tab.
 */
export const openMioSalonBooking = () => {
  window.open(MIO_SALON_BOOKING_URL, '_blank', 'noopener,noreferrer');
};
