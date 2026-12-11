import { useEffect, useRef } from 'react'
import { ArrowRight, Gauge, Clock, BatteryCharging } from 'lucide-react'
import gsap from 'gsap'
import apexHeroImg from '../../../assets/personal-mobility/model-hero-1.png'
import { DEFAULT_VEHICLE } from '../../../data/personalVehiclesData'
import { useProductHeroImage } from '../../../lib/useProductHeroImage'

export default function ApexHeroSection({ onBookTestRide, vehicle = DEFAULT_VEHICLE }) {
  const containerRef = useRef(null)
  const [customHeroUrl, clearCustomHeroUrl] = useProductHeroImage(vehicle?.id)
  // A model can set its own three hero stats (value / unit / label); otherwise the defaults are used
  const [speedStat, middleStat, chargeStat] = vehicle.heroStats || [
    { value: vehicle.topSpeed, unit: 'km/h', label: 'Top Speed' },
    { value: vehicle.hours, unit: 'Hours', label: 'Total Hours' },
    { value: vehicle.chargingTime, unit: 'Min', label: 'Charging Time' },
  ]

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    gsap.fromTo(
      el.querySelectorAll('.anim-fade'),
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.5,
        ease: 'power2.out',
        clearProps: 'all',
      }
    )

    gsap.fromTo(
      el.querySelectorAll('.anim-up'),
      { opacity: 0, y: 16 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        delay: 0.1,
        ease: 'power2.out',
        clearProps: 'all',
      }
    )
  }, [vehicle?.id])

  const hasBanner = Boolean(vehicle.images?.heroBanner)
  const bannerSrc = customHeroUrl || vehicle.images?.heroBanner
  const cutoutSrc = customHeroUrl || vehicle.images?.hero

  return (
    <section
      ref={containerRef}
      className={
        hasBanner
          ? 'relative w-full overflow-hidden bg-white -mt-[12px] lg:-mt-[96px]'
          : 'relative w-full h-screen min-h-[640px] max-h-[1080px] overflow-hidden bg-white -mt-[88px] sm:-mt-[96px]'
      }
    >
      {/* Hero Visual: Full-bleed model banner, centered cutout on studio backdrop, or default lineup */}
      {hasBanner ? (
        <div className="anim-fade relative w-full aspect-[2/1] bg-white overflow-hidden">
          <img
            src={bannerSrc}
            alt={`${vehicle.name}`}
            onError={clearCustomHeroUrl}
            className="w-full h-full object-contain pointer-events-none block"
            loading="eager"
          />
        </div>
      ) : cutoutSrc ? (
        // Product cut-out: centred on a soft studio backdrop instead of a full-bleed crop
        <div className="anim-fade absolute inset-0 bg-gradient-to-b from-white via-[#F4F8F5] to-[#E3EFE6] flex items-center justify-center pt-24 pb-44 sm:pb-36 px-4 pointer-events-none">
          <img
            src={cutoutSrc}
            alt={`${vehicle.name}`}
            onError={clearCustomHeroUrl}
            className="w-auto h-full max-w-full object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.18)]"
            loading="eager"
          />
        </div>
      ) : (
        <img
          src={apexHeroImg}
          alt={`${vehicle.name} Full View Lineup`}
          className="anim-fade absolute inset-0 top-0 left-0 w-full h-full object-cover object-top pointer-events-none"
          loading="eager"
        />
      )}

      {/* Floating Bottom HUD: Only km/h, Total Hours, Charging Time + Action Button */}
      <div
        className={`anim-up z-20 flex justify-center px-3 sm:px-4 ${
          hasBanner
            ? 'relative py-4 sm:py-5 lg:py-0 lg:absolute lg:bottom-5 lg:left-0 lg:right-0'
            : 'absolute bottom-4 sm:bottom-8 left-0 right-0'
        }`}
      >
        <div className="w-full max-w-4xl bg-white/95 backdrop-blur-xl border border-gray-200/90 rounded-2xl sm:rounded-full px-3.5 sm:px-8 py-3 sm:py-3.5 shadow-[0_12px_45px_rgba(0,0,0,0.1)] flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-6">
          
          {/* Metrics Row: 3 items (3-column grid on phone, flex on sm+) */}
          <div className="w-full sm:w-auto grid grid-cols-3 sm:flex sm:items-center sm:justify-start gap-1.5 sm:gap-7 md:gap-9">
            
            {/* 1. km/h (Top Speed) */}
            <div className="flex items-center gap-1.5 sm:gap-3 min-w-0 justify-center sm:justify-start">
              <div className="w-7 h-7 sm:w-11 sm:h-11 rounded-full bg-red-100/90 text-red-600 ring-2 ring-red-200/60 flex items-center justify-center shrink-0 shadow-xs">
                <Gauge className="w-3.5 h-3.5 sm:w-5 sm:h-5" strokeWidth={2.75} />
              </div>
              <div className="min-w-0">
                <div className="text-[15px] sm:text-2xl lg:text-3xl font-black font-sans text-black tracking-tight leading-none flex items-baseline">
                  {speedStat.value} <span className="text-[9px] sm:text-sm font-bold text-gray-800 font-sans ml-0.5">{speedStat.unit}</span>
                </div>
                <div className="text-[8.5px] sm:text-xs font-bold uppercase tracking-normal sm:tracking-wider text-gray-700 mt-0.5 sm:mt-1 truncate">
                  {speedStat.label}
                </div>
              </div>
            </div>

            <div className="hidden sm:block h-8 w-px bg-gray-300" />

            {/* 2. Total Hours (Ride Duration / Range) */}
            <div className="flex items-center gap-1.5 sm:gap-3 min-w-0 justify-center sm:justify-start border-x border-gray-200/60 sm:border-x-0 px-1 sm:px-0">
              <div className="w-7 h-7 sm:w-11 sm:h-11 rounded-full bg-amber-100/90 text-amber-600 ring-2 ring-amber-200/60 flex items-center justify-center shrink-0 shadow-xs">
                <Clock className="w-3.5 h-3.5 sm:w-5 sm:h-5" strokeWidth={2.75} />
              </div>
              <div className="min-w-0">
                <div className="text-[15px] sm:text-2xl lg:text-3xl font-black font-sans text-black tracking-tight leading-none flex items-baseline">
                  {middleStat.value} <span className="text-[9px] sm:text-sm font-bold text-gray-800 font-sans ml-0.5">{middleStat.unit}</span>
                </div>
                <div className="text-[8.5px] sm:text-xs font-bold uppercase tracking-normal sm:tracking-wider text-gray-700 mt-0.5 sm:mt-1 truncate">
                  {middleStat.label}
                </div>
              </div>
            </div>

            <div className="hidden sm:block h-8 w-px bg-gray-300" />

            {/* 3. Charging Time */}
            <div className="flex items-center gap-1.5 sm:gap-3 min-w-0 justify-center sm:justify-start">
              <div className="w-7 h-7 sm:w-11 sm:h-11 rounded-full bg-emerald-100/90 text-emerald-600 ring-2 ring-emerald-200/60 flex items-center justify-center shrink-0 shadow-xs">
                <BatteryCharging className="w-3.5 h-3.5 sm:w-5 sm:h-5" strokeWidth={2.75} />
              </div>
              <div className="min-w-0">
                <div className="text-[15px] sm:text-2xl lg:text-3xl font-black font-sans text-black tracking-tight leading-none flex items-baseline">
                  {chargeStat.value} <span className="text-[9px] sm:text-sm font-bold text-gray-800 font-sans ml-0.5">{chargeStat.unit}</span>
                </div>
                <div className="text-[8.5px] sm:text-xs font-bold uppercase tracking-normal sm:tracking-wider text-gray-700 mt-0.5 sm:mt-1 truncate">
                  {chargeStat.label}
                </div>
              </div>
            </div>

          </div>

          <div className="hidden sm:block h-8 w-px bg-gray-300" />

          {/* Minimal Action CTA Button */}
          <button
            type="button"
            onClick={onBookTestRide}
            className="w-full sm:w-auto px-5 sm:px-7 py-2.5 sm:py-3 rounded-full bg-black hover:bg-gray-800 text-white font-bold text-xs sm:text-sm transition-all shadow-md active:scale-95 cursor-pointer flex items-center justify-center gap-2 shrink-0"
          >
            <span>Book Test Ride</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

        </div>
      </div>
    </section>
  )
}
