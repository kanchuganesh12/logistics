export const stats = [
  { value: 3000, suffix: 'K+', display: 3, label: 'Customers Served', unit: 'K' },
  { value: 10500, display: 10.5, suffix: 'K+', label: 'Pickups & Deliveries', unit: 'K' },
  { value: 235, display: 235, suffix: '+', label: 'Vehicles', unit: '' },
  { value: 130, display: 130, suffix: '+', label: 'People in Team', unit: '' },
]

// Simpler shape used by the animated StatsBand (count-up to `to`, then append suffix)
export const statBand = [
  { to: 3, suffix: 'K+', label: 'Customers Served' },
  { to: 10.5, suffix: 'K+', label: 'Pickups & Deliveries', decimals: 1 },
  { to: 235, suffix: '+', label: 'Vehicles' },
  { to: 130, suffix: '+', label: 'People in Team' },
]

export const whyUs = [
  {
    icon: 'Users',
    title: '3000+ Happy Customers',
    text: 'Real-time knowledge of your goods in transit, backed by thousands of successful moves.',
  },
  {
    icon: 'Clock',
    title: 'On-Time Delivery',
    text: 'Guaranteed delivery windows and planned routing so your goods arrive when promised.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Safe Handling',
    text: 'Monitored from booking to delivery — damage-free and theft-free, every single time.',
  },
  {
    icon: 'Headphones',
    title: 'Responsive Support',
    text: 'Call or email and reach a real person who resolves your query quickly.',
  },
]

export const values = [
  { icon: 'ShieldCheck', title: 'Integrity', text: 'Honest pricing and straight answers, always.' },
  { icon: 'BadgeCheck', title: 'Reliability', text: 'We do what we say, on the timeline we promise.' },
  { icon: 'Lock', title: 'Safety', text: 'Your goods are protected at every stage.' },
  { icon: 'Heart', title: 'Customer-First', text: 'Every decision starts with your convenience.' },
]
