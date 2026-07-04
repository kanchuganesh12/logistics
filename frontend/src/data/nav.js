// Navigation structure for navbar + mobile drawer.
export const nav = [
  { label: 'Home', to: '/' },
  {
    label: 'Our Company',
    children: [
      { label: 'About Us', to: '/about-us' },
      { label: 'Our Team', to: '/our-team' },
    ],
  },
  {
    label: 'Logistics Solutions',
    children: [
      { label: 'Packers & Movers', to: '/services/packers-and-movers' },
      { label: 'Household Shifting', to: '/services/household-shifting' },
      { label: 'Packing & Unpacking', to: '/services/packing-and-unpacking' },
      { label: 'Domestic Relocation', to: '/services/domestic-relocation' },
    ],
  },
  {
    label: 'Storage Solutions',
    children: [
      { label: 'Household Storage', to: '/services/household-storage' },
      { label: 'Business Storage', to: '/services/business-storage' },
      { label: 'Documents Storage', to: '/services/documents-storage' },
    ],
  },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact Us', to: '/contact-us' },
]
