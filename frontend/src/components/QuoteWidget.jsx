import { useState } from 'react'
import { cities } from '../data/site.js'
import LeadModal from './LeadModal.jsx'

const tabs = [
  { key: 'storage', label: 'Storage' },
  { key: 'logistics', label: 'Logistics' },
  { key: 'packers', label: 'Packers & Movers' },
]

function Select({ value, onChange, options, placeholder }) {
  return (
    <select
      className="h-14 w-full rounded-lg border border-line bg-white px-4 text-[15px] text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((o) => (
        <option key={o} value={o}>{o}</option>
      ))}
    </select>
  )
}

function Text({ value, onChange, placeholder }) {
  return (
    <input
      className="h-14 w-full rounded-lg border border-line bg-white px-4 text-[15px] text-ink outline-none transition placeholder:text-ink-muted focus:border-accent focus:ring-2 focus:ring-accent/20"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
    />
  )
}

export default function QuoteWidget() {
  const [tab, setTab] = useState('storage')

  // Storage
  const [storagePickup, setStoragePickup] = useState('')
  const [storageType, setStorageType] = useState('')
  const [storageConfig, setStorageConfig] = useState('')

  // Logistics
  const [origin, setOrigin] = useState('')
  const [destination, setDestination] = useState('')
  const [vehicle, setVehicle] = useState('')

  // Packers
  const [packersPickup, setPackersPickup] = useState('')
  const [packersConfig, setPackersConfig] = useState('')

  const [modalOpen, setModalOpen] = useState(false)

  const config = {
    storage: {
      source: 'quote_storage',
      details: { pickup: storagePickup, type: storageType, configuration: storageConfig },
      summary: `Storage${storagePickup ? ` from ${storagePickup}` : ''}${storageType ? `, ${storageType}` : ''}${storageConfig ? `, ${storageConfig}` : ''}`,
    },
    logistics: {
      source: 'quote_logistics',
      details: { origin, destination, vehicle },
      summary: `Logistics${origin ? `, ${origin}` : ''}${destination ? ` → ${destination}` : ''}${vehicle ? `, ${vehicle}` : ''}`,
    },
    packers: {
      source: 'quote_packers',
      details: { pickup: packersPickup, configuration: packersConfig },
      summary: `Packers & Movers${packersPickup ? ` from ${packersPickup}` : ''}${packersConfig ? `, ${packersConfig}` : ''}`,
    },
  }[tab]

  const buildMessage = (name, phone) =>
    `Hi, I need a quote — ${config.summary}. Name: ${name}, Phone: ${phone}`

  return (
    <div id="quote" className="w-full scroll-mt-24">
      {/* Text tabs */}
      <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-6">
        {tabs.map((t) => {
          const active = tab === t.key
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`relative pb-1 text-base font-semibold transition sm:text-lg ${
                active ? 'text-white' : 'text-white/60 hover:text-white'
              }`}
            >
              {t.label}
              {active && <span className="absolute -bottom-0.5 left-0 h-0.5 w-full rounded-full bg-accent" />}
            </button>
          )
        })}
      </div>

      {/* Horizontal form bar */}
      <div className="rounded-xl bg-white/95 p-3 shadow-2xl ring-1 ring-black/5 backdrop-blur">
        <div className="grid gap-3 md:grid-cols-[repeat(3,1fr)_auto] md:items-center">
          {tab === 'storage' && (
            <>
              <Text value={storagePickup} onChange={setStoragePickup} placeholder="Pickup Location*" />
              <Select value={storageType} onChange={setStorageType} options={cities.storageTypes} placeholder="Select Storage Type" />
              <Select value={storageConfig} onChange={setStorageConfig} options={cities.bhk} placeholder="Select Configuration" />
            </>
          )}

          {tab === 'logistics' && (
            <>
              <Select value={origin} onChange={setOrigin} options={cities.origin} placeholder="Current City" />
              <Select value={destination} onChange={setDestination} options={cities.destination} placeholder="Destination" />
              <Select value={vehicle} onChange={setVehicle} options={cities.vehicles} placeholder="Vehicle Type" />
            </>
          )}

          {tab === 'packers' && (
            <>
              <Text value={packersPickup} onChange={setPackersPickup} placeholder="Pickup Location*" />
              <Select value={packersConfig} onChange={setPackersConfig} options={cities.bhk.slice(0, 3)} placeholder="Select Configuration" />
              <div className="hidden md:block" />
            </>
          )}

          <button
            onClick={() => setModalOpen(true)}
            className="h-14 rounded-lg bg-accent px-8 text-[15px] font-semibold uppercase tracking-wide text-white transition hover:bg-accent-hover md:px-10"
          >
            Get Quote
          </button>
        </div>
      </div>

      <LeadModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        source={config.source}
        details={config.details}
        buildMessage={buildMessage}
        title="Get Your Free Quote"
      />
    </div>
  )
}
