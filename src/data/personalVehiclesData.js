// All personal-mobility scooters. Each model lives in its own file in ./personal-vehicles.
//
// To add or replace a model: create/edit its file, then add it to PERSONAL_VEHICLES below.
// The order of this list is the order used everywhere: navbar menu, home carousel,
// footer links and the page routes (/<slug>, plus any redirectFrom links).
import ecoVx from './personal-vehicles/eco-vx'
import ecoEx from './personal-vehicles/eco-ex'
import ecoDx from './personal-vehicles/eco-dx'
import { glide, ecodriv250, ecodriv150 } from './personal-vehicles/placeholder-models'

export const PERSONAL_VEHICLES = [ecoVx, glide, ecoEx, ecodriv250, ecoDx, ecodriv150]

export const PERSONAL_VEHICLES_MAP = Object.fromEntries(PERSONAL_VEHICLES.map((v) => [v.id, v]))

export const DEFAULT_VEHICLE = ecoVx

export const vehicleHref = (vehicle) => `/${vehicle.slug}`
