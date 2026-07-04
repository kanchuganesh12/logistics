// All 7 services drive the shared ServicePage template + the home services grid.
// Icons are lucide-react component names, resolved in components.
export const services = [
  {
    slug: 'business-storage',
    title: 'Business Storage',
    category: 'storage',
    icon: 'Warehouse',
    short: 'Secure, scalable warehousing for stock, equipment and archives.',
    heroImage:
      'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1600&q=70',
    overview: [
      'Free up your office and shop floor with flexible business storage built for growing companies. Whether you need to hold seasonal stock, surplus inventory, machinery or exhibition material, our clean, monitored warehouses give you space you can scale up or down every month.',
      'Every consignment is barcoded and shelved in a dedicated bay, so you always know what is in store and can request a pickup or delivery whenever you need it. Racked storage, pallet storage and bulk floor space are all available across our South India network.',
    ],
    included: [
      'CCTV-monitored, access-controlled warehouses',
      'Racked, pallet and bulk floor storage options',
      'Barcoded inventory with itemised records',
      'Flexible monthly plans — scale up or down',
      'Fire safety and pest-controlled facilities',
      'On-demand pickup and re-delivery',
    ],
    steps: [
      { title: 'Enquiry', text: 'Tell us what you need to store and for how long.' },
      { title: 'Survey & Quote', text: 'We assess volume and share a transparent monthly rate.' },
      { title: 'Pickup & Intake', text: 'Our crew collects, packs and logs every item in.' },
      { title: 'Store & Access', text: 'Goods stay secure; request delivery anytime.' },
    ],
    faqs: [
      { q: 'Is there a minimum storage period?', a: 'No long lock-in — plans are billed monthly and you can exit with short notice.' },
      { q: 'Can I access my goods during storage?', a: 'Yes. Request a partial or full delivery and we schedule it, usually within 24–48 hours.' },
      { q: 'How is my inventory tracked?', a: 'Every item or pallet is barcoded and logged, and you receive an itemised intake record.' },
      { q: 'Are the warehouses insured?', a: 'Facilities are covered, and we can arrange transit and storage insurance on request.' },
    ],
  },
  {
    slug: 'documents-storage',
    title: 'Documents Storage',
    category: 'storage',
    icon: 'FileArchive',
    short: 'Confidential, indexed archival for business records and files.',
    heroImage:
      'https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=1600&q=70',
    overview: [
      'Keep your business records safe, organised and retrievable with our dedicated document storage service. We store files, ledgers, contracts and archives in secure, climate-aware facilities with strict access control — ideal for offices, clinics, law firms and financial institutions.',
      'Each box is indexed and catalogued so you can request a specific file or the whole carton and have it delivered quickly. When records reach the end of their retention period, we arrange certified secure destruction.',
    ],
    included: [
      'Indexed, barcoded archive boxes',
      'Access-controlled, CCTV-monitored storage',
      'Fast file and box retrieval on request',
      'Climate-aware, pest-controlled facilities',
      'Confidential handling and chain-of-custody',
      'Certified secure shredding at end of life',
    ],
    steps: [
      { title: 'Enquiry', text: 'Share how many boxes and your retrieval needs.' },
      { title: 'Survey & Quote', text: 'We plan indexing and share a clear rate.' },
      { title: 'Pickup & Index', text: 'We collect, barcode and catalogue every box.' },
      { title: 'Retrieve Anytime', text: 'Request a file or carton and we deliver it.' },
    ],
    faqs: [
      { q: 'How fast can I get a file back?', a: 'Standard retrieval is next business day; urgent same-day retrieval can be arranged.' },
      { q: 'Are my documents confidential?', a: 'Yes — access is restricted and logged, with a full chain-of-custody trail.' },
      { q: 'Do you destroy documents securely?', a: 'We provide certified shredding with a destruction certificate on request.' },
      { q: 'Can I store digital and physical records?', a: 'We focus on physical archives and can pair with scan-on-demand for key files.' },
    ],
  },
  {
    slug: 'household-storage',
    title: 'Household Storage',
    category: 'storage',
    icon: 'Home',
    short: 'Safe short and long-term storage for your home belongings.',
    heroImage:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=70',
    overview: [
      'Moving between homes, going abroad, or simply short on space? Our household storage keeps your furniture, appliances and personal belongings safe for as long as you need. Everything is professionally packed, wrapped and stored in clean, monitored units.',
      'We handle collection, careful packing and inventory so you can hand over your things with confidence. When you are ready, we deliver them back to your new address — packed the same way they left.',
    ],
    included: [
      'Professional packing and wrapping',
      'Clean, dry, monitored storage units',
      'Itemised inventory of every article',
      'Short-term and long-term plans',
      'Furniture disassembly and reassembly',
      'Doorstep pickup and re-delivery',
    ],
    steps: [
      { title: 'Enquiry', text: 'Tell us your home size and storage duration.' },
      { title: 'Survey & Quote', text: 'We estimate volume and share a monthly rate.' },
      { title: 'Pack & Pickup', text: 'We pack, wrap, inventory and collect your goods.' },
      { title: 'Store & Return', text: 'Kept safe until we deliver to your new home.' },
    ],
    faqs: [
      { q: 'How are fragile items protected?', a: 'Fragile goods are bubble-wrapped, boxed and clearly labelled before storage.' },
      { q: 'Can I store for just a month?', a: 'Yes — plans start at one month and extend as long as you need.' },
      { q: 'Will my furniture be dismantled?', a: 'Large furniture is safely dismantled for storage and reassembled on delivery.' },
      { q: 'Is my inventory documented?', a: 'You receive an itemised list of everything taken into storage.' },
    ],
  },
  {
    slug: 'household-shifting',
    title: 'Household Shifting',
    category: 'logistics',
    icon: 'Truck',
    short: 'End-to-end home relocation, packed and moved with care.',
    heroImage:
      'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1600&q=70',
    overview: [
      'Shifting your home should feel effortless. Our household shifting service manages the entire move — packing, loading, transport, unloading and reassembly — so your family settles in without the stress. Trained, verified crews treat every item like their own.',
      'From studio apartments to large villas, we plan the right vehicle and manpower, protect your belongings with quality materials, and track the move from pickup to delivery. Local, intercity and interstate moves are all covered.',
    ],
    included: [
      'Trained, background-verified packing crew',
      'Quality packing materials for every item',
      'Furniture dismantling and reassembly',
      'Right-sized vehicles for local and intercity',
      'Real-time updates from pickup to delivery',
      'Unpacking and placement at destination',
    ],
    steps: [
      { title: 'Enquiry', text: 'Share your home size and moving dates.' },
      { title: 'Survey & Quote', text: 'We survey your goods and share a fixed quote.' },
      { title: 'Pack & Pickup', text: 'We pack, label, load and dispatch your goods.' },
      { title: 'Deliver & Setup', text: 'We unload, unpack and place items at your new home.' },
    ],
    faqs: [
      { q: 'Do you handle interstate moves?', a: 'Yes — we move homes locally, intercity and across states in South India and beyond.' },
      { q: 'How do you price a home move?', a: 'Pricing is based on home size, distance, volume and services; we share a fixed quote after survey.' },
      { q: 'Is my move insured?', a: 'We offer transit insurance so your belongings are protected end to end.' },
      { q: 'Do you unpack at the new home?', a: 'Yes, our crew unpacks and reassembles furniture as part of a full-service move.' },
    ],
  },
  {
    slug: 'domestic-relocation',
    title: 'Domestic Relocation',
    category: 'logistics',
    icon: 'MapPinned',
    short: 'Intercity and interstate moves across South India and beyond.',
    heroImage:
      'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1600&q=70',
    overview: [
      'Relocating to a new city for work or family? Our domestic relocation service takes care of the long haul — coordinated packing, dedicated vehicles, route planning and timely delivery to your new city. We keep you informed at every leg of the journey.',
      'With a pan-South-India network and trusted partners nationwide, we handle door-to-door moves for households and professionals, ensuring your belongings arrive safely and on schedule.',
    ],
    included: [
      'Door-to-door intercity and interstate moves',
      'Dedicated vehicles and planned routing',
      'Professional packing and labelling',
      'Real-time shipment tracking',
      'Transit insurance options',
      'Flexible delivery scheduling',
    ],
    steps: [
      { title: 'Enquiry', text: 'Tell us your origin, destination and timeline.' },
      { title: 'Survey & Quote', text: 'We plan the route, vehicle and share a quote.' },
      { title: 'Pack & Dispatch', text: 'We pack, load and dispatch on the agreed date.' },
      { title: 'Deliver On Time', text: 'Your goods arrive at the new city, unpacked and placed.' },
    ],
    faqs: [
      { q: 'How long does an intercity move take?', a: 'Most South India moves complete in 1–4 days depending on distance and route.' },
      { q: 'Can I track my shipment?', a: 'Yes — you receive updates and can check status from pickup to delivery.' },
      { q: 'Do you move vehicles too?', a: 'We can arrange two-wheeler and car transport alongside your household goods.' },
      { q: 'What if my delivery date changes?', a: 'Delivery scheduling is flexible; let us know and we adjust the plan.' },
    ],
  },
  {
    slug: 'packers-and-movers',
    title: 'Packers & Movers',
    category: 'logistics',
    icon: 'PackageCheck',
    short: 'Professional packing and moving for homes and offices.',
    heroImage:
      'https://images.unsplash.com/photo-1622021142947-da7dedc7c39a?auto=format&fit=crop&w=1600&q=70',
    overview: [
      'Our packers and movers service combines skilled crews, quality materials and the right vehicles to move your home or office safely. We handle everything from delicate glassware to heavy appliances, packing each item to withstand the journey.',
      'Whether it is a quick local shift or a full intercity relocation, we bring a proven process, transparent pricing and dependable timelines — so your move is smooth from the first box to the last.',
    ],
    included: [
      'Expert packing with quality materials',
      'Careful handling of fragile and heavy items',
      'Loading and unloading by trained crew',
      'Right-sized, well-maintained vehicles',
      'Transparent, itemised pricing',
      'Transit insurance available',
    ],
    steps: [
      { title: 'Enquiry', text: 'Share what needs moving and your preferred date.' },
      { title: 'Survey & Quote', text: 'We assess your goods and share a fixed price.' },
      { title: 'Pack & Load', text: 'We pack, label, load and transport your goods.' },
      { title: 'Deliver & Unpack', text: 'We unload and unpack safely at the destination.' },
    ],
    faqs: [
      { q: 'Are your movers verified?', a: 'Yes — all crew members are trained and background-verified.' },
      { q: 'What areas do you cover?', a: 'We serve Bangalore, Chennai, Hyderabad, Vijayawada and cities across South India.' },
      { q: 'Do you provide packing materials?', a: 'Yes — cartons, bubble wrap, stretch film and blankets are all included.' },
      { q: 'How far in advance should I book?', a: 'We recommend 2–3 days for local moves and about a week for intercity relocations.' },
    ],
  },
  {
    slug: 'packing-and-unpacking',
    title: 'Packing & Unpacking',
    category: 'logistics',
    icon: 'Boxes',
    short: 'Standalone professional packing and unpacking service.',
    heroImage:
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1600&q=70',
    overview: [
      'Prefer to arrange your own transport but want the goods packed professionally? Our standalone packing and unpacking service protects your belongings with the same care and materials we use on full moves — without you lifting a roll of tape.',
      'Our crew packs room by room, labels every carton, and can return to unpack and organise at your destination, so you unbox into a home that is ready to live in.',
    ],
    included: [
      'Room-by-room professional packing',
      'Quality cartons, wrap and cushioning',
      'Clear labelling and inventory',
      'Fragile and valuables special care',
      'Unpacking and placement on request',
      'Debris and material clearance',
    ],
    steps: [
      { title: 'Enquiry', text: 'Tell us the rooms and items to be packed.' },
      { title: 'Survey & Quote', text: 'We estimate materials and share a rate.' },
      { title: 'Pack', text: 'Our crew packs, labels and inventories everything.' },
      { title: 'Unpack', text: 'We return to unpack and organise if needed.' },
    ],
    faqs: [
      { q: 'Can I book only packing?', a: 'Yes — packing, unpacking, or both can be booked independently of transport.' },
      { q: 'How long does packing take?', a: 'A typical 2 BHK is packed in 3–5 hours depending on volume.' },
      { q: 'Do you pack valuables?', a: 'Yes, valuables and fragile items get dedicated cushioning and labelling.' },
      { q: 'Will you clear the packing debris?', a: 'We clear away used cartons and materials after unpacking on request.' },
    ],
  },
]

export const servicesBySlug = Object.fromEntries(services.map((s) => [s.slug, s]))
export const getService = (slug) => servicesBySlug[slug]
