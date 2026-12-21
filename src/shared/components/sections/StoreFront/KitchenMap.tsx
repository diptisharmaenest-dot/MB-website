import Image, { type StaticImageData } from 'next/image'
import clsx from 'clsx'
import { LuMapPin } from 'react-icons/lu'
import mohaliMap from '@/assets/images/maps/mohali.jpg'

/**
 * Map of the area a home kitchen cooks in. Deliberately area level, never the chef's exact
 * address: a static OpenStreetMap image of the city centre (no third-party requests at view
 * time, no map controls), the brand pin and a soft ring that reads as "around here".
 * Cities without a map image fall back to a plain panel with the pin.
 *
 * Map data © OpenStreetMap contributors (ODbL) — the credit must stay visible.
 */
const CITY_MAPS: Record<string, { image: StaticImageData; lat: number; lon: number }> = {
  mohali: { image: mohaliMap, lat: 30.7046, lon: 76.7179 },
}

export default function KitchenMap({
  city,
  className,
  interactive = false,
}: {
  city: string
  className?: string
  /** true: the map links to OpenStreetMap. false (previews): purely visual. */
  interactive?: boolean
}) {
  const map = CITY_MAPS[city.trim().toLowerCase()]

  const pin = (
    <span className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden>
      <span className="absolute h-16 w-16 rounded-full bg-customer/15 ring-1 ring-customer/30" />
      <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-customer shadow-[0_4px_10px_rgba(219,26,26,0.45)] ring-2 ring-white">
        <LuMapPin className="h-4 w-4 text-white" />
      </span>
    </span>
  )

  if (!map) {
    return <div className={clsx('relative overflow-hidden rounded-[12px] bg-placeholder-bg', className)}>{pin}</div>
  }

  return (
    <div className={clsx('relative overflow-hidden rounded-[12px] bg-placeholder-bg ring-1 ring-ink/8', className)}>
      <Image src={map.image} alt={`Map of ${city}`} fill sizes="400px" className="object-cover" />
      {pin}
      {interactive ? (
        <a
          href={`https://www.openstreetmap.org/?mlat=${map.lat}&mlon=${map.lon}#map=14/${map.lat}/${map.lon}`}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0"
          aria-label={`Open a map of ${city}`}
        />
      ) : null}
      <span className="pointer-events-none absolute bottom-1.5 left-1.5 rounded-full bg-white/95 px-2 py-0.5 text-[11px] font-semibold text-ink/75 shadow-sm">
        Delivers around {city}
      </span>
      <span className="pointer-events-none absolute bottom-0 right-0 rounded-tl-md bg-white/80 px-1.5 py-px text-[9px] text-ink/60">
        © OpenStreetMap
      </span>
    </div>
  )
}
