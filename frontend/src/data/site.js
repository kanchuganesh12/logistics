// Central site config — edit brand + contact details here, nothing is hardcoded in components.
export const site = {
  brand: 'Abhiram Logistics',
  brandShort: 'Abhiram',
  tagline: 'Transport, Storage & Relocation Solutions',
  domain: 'https://abhiramlogistics.in',
  logo: '/images/logo.svg',
  logoWhite: '/images/logo-white.svg',
  brochure: '/brochure.pdf',

  // TODO: replace all placeholder contact details below with the real ones.
  phonePrimary: '+91 00000 00000',
  phoneSecondary: '+91 00000 00000',
  // digits only, for tel: and WhatsApp
  phonePrimaryDigits: '910000000000',
  whatsappNumber: '910000000000',

  email: 'your-email@example.com',

  address: {
    line1: 'Your Address Line 1',
    line2: 'City, State – PIN, India',
    full: 'Your Address Line 1, City, State – PIN, India',
    city: 'City',
    state: 'State',
    postalCode: '000000',
    country: 'IN',
    geo: { lat: 0, lng: 0 },
  },

  hours: 'Mon – Sat: 9:00 AM – 7:00 PM',

  social: {
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
    x: 'https://x.com/',
    linkedin: 'https://linkedin.com/',
  },

  // Google Maps embed (place/address). Replace with the real embed URL.
  mapEmbed:
    'https://www.google.com/maps?q=Peenya+2nd+Stage+Bangalore&output=embed',
}

// Helper: build a WhatsApp deep link with a pre-filled message
export function whatsappLink(message = "Hello, I'm looking for a logistics quote.") {
  return `https://api.whatsapp.com/send?phone=${site.whatsappNumber}&text=${encodeURIComponent(
    message,
  )}`
}

// Cities used across the quote widget
export const cities = {
  origin: ['Bangalore', 'Chennai', 'Hyderabad', 'Vijayawada'],
  destination: [
    'Bangalore', 'Mysore', 'Hassan', 'Udupi', 'Mangalore', 'Puttur', 'Hubli',
    'Gulbarga', 'Bijapur', 'Bagalkote', 'Solapur', 'Chittoor', 'Tirupati',
    'Salem', 'Kochi', 'Trichy', 'Coimbatore',
  ],
  vehicles: ['Tata Ace', 'Super Ace', 'Truck 14ft', 'Truck 17ft', 'Truck 20ft', 'Truck 32ft'],
  bhk: ['1 BHK', '2 BHK', '3 BHK', 'More'],
  storageTypes: ['Business Storage', 'Home Storage'],
}
