// All personal-mobility scooters. Each model lives in its own file in ./personal-vehicles.
//
// To add or replace a model: create/edit its file, then add it to PERSONAL_VEHICLES below.
// The order of this list is the order used everywhere: navbar menu, home carousel,
// footer links and the page routes (/<slug>, plus any redirectFrom links).
// Eco VX temporarily hidden
// import ecoVx from './personal-vehicles/eco-vx'
import ecoEx from './personal-vehicles/eco-ex'
import ecoDx from './personal-vehicles/eco-dx'
import ecoE9 from './personal-vehicles/eco-e9'
import ecoZx from './personal-vehicles/eco-zx'
import ecoSx from './personal-vehicles/eco-sx'

export const PERSONAL_VEHICLES = [
  // ecoVx,
  ecoE9,
  ecoEx,
  ecoZx,
  ecoDx,
  ecoSx,
]

export const PERSONAL_VEHICLES_MAP = Object.fromEntries(PERSONAL_VEHICLES.map((v) => [v.id, v]))

// export const DEFAULT_VEHICLE = ecoVx
export const DEFAULT_VEHICLE = ecoE9

export const vehicleHref = (vehicle) => `/${vehicle.slug}`
