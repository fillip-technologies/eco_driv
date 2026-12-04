// Models that don't have real photos or brochure data yet: their pages use the generic renders.
// When a model gets its own data, move it to its own file like eco-ex.js.
import scooty2Img from '../../assets/models/scooty-2.png'
import scooty3Img from '../../assets/models/scooty-3.png'

export const glide = {
  id: 'glide',
  slug: 'glide',
  name: 'Ecodriv Glide',
  menu: { image: scooty3Img, specs: '80 km/h · 160 km Range' },
  tag: 'Comfort & Family',
  isNew: false,
  topSpeed: '80',
  hours: '6.0',
  chargingTime: '50',
  range: '160 km',
  trueRange: '130 km',
  motorPower: '4.5 kW',
  torque: '22 Nm',
  battery: '3.5 kWh',
  acceleration: '3.4 sec',
  gradeability: '18°',
  modes: 'Eco · City · Cruise',
  warranty: '3 Years / 50,000 km',
}

export const ecodriv250 = {
  id: '250',
  slug: '250',
  name: 'Ecodriv 250',
  menu: { image: scooty2Img, specs: '85 km/h · 130 km Range' },
  tag: 'Sport Commuter',
  isNew: false,
  topSpeed: '85',
  hours: '4.5',
  chargingTime: '55',
  range: '130 km',
  trueRange: '100 km',
  motorPower: '4.0 kW',
  torque: '20 Nm',
  battery: '3.0 kWh',
  acceleration: '3.6 sec',
  gradeability: '16°',
  modes: 'Eco · Standard · Sport',
  warranty: '3 Years / 40,000 km',
}

export const ecodriv150 = {
  id: '150',
  slug: '150',
  name: 'Ecodriv 150',
  menu: { image: scooty3Img, specs: '75 km/h · 100 km Range' },
  tag: 'Smart Urban',
  isNew: false,
  topSpeed: '75',
  hours: '4.0',
  chargingTime: '60',
  range: '100 km',
  trueRange: '80 km',
  motorPower: '3.0 kW',
  torque: '16 Nm',
  battery: '2.4 kWh',
  acceleration: '4.2 sec',
  gradeability: '14°',
  modes: 'Eco · City',
  warranty: '3 Years / 30,000 km',
}
