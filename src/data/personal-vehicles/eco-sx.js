// Eco SX: real photos, but no brochure yet.
// TODO: the spec numbers below are the old Ecodriv 150 placeholder values, not real Eco SX data.
// Replace them (or add heroStats / specs like eco-ex.js) when the Eco SX details arrive.
// Images: background-free cut-outs in assets/models/eco-sx-web (made from assets/models/eco-SX)
import heroImg from '../../assets/models/eco-sx-web/eco-sx-hero.png'
import frontImg from '../../assets/models/eco-sx-web/eco-sx-front.png'
import rearImg from '../../assets/models/eco-sx-web/eco-sx-rear.png'
import sideBlueImg from '../../assets/models/eco-sx-web/eco-sx-side-blue.png'
import sideBlackImg from '../../assets/models/eco-sx-web/eco-sx-side-black.png'
import sideGreyImg from '../../assets/models/eco-sx-web/eco-sx-side-grey.png'
import sideRedImg from '../../assets/models/eco-sx-web/eco-sx-side-red.png'
import sideWhiteImg from '../../assets/models/eco-sx-web/eco-sx-side-white.png'

const SIDE_SCALE = 'max-h-[240px] sm:max-h-[320px] lg:max-h-[380px]'

export default {
  id: 'eco-sx',
  slug: 'eco-sx',
  name: 'Eco SX',
  // Eco SX replaced the Ecodriv 150: keep the old links working
  redirectFrom: ['/150', '/ecodriv-150'],
  menu: { image: sideBlueImg, specs: '75 km/h · 100 km Range' },
  images: {
    hero: heroImg,
    front: frontImg,
    rear: rearImg,
    side: sideBlackImg,
    profile: sideBlueImg,
    closeUp: {
      image: sideBlackImg,
      focus: {
        shocker: [0.79, 0.65],
        handle: [0.34, 0.08],
        disc: [0.12, 0.82],
        headlamp: [0.25, 0.11],
        taillamp: [0.93, 0.38],
        seat: [0.68, 0.33],
      },
    },
    colors: [
      {
        groupLabel: 'Available Colours',
        colors: [
          { id: 'blue', name: 'Blue', swatchBg: '#1E3A8A', swatchBorder: '#172E6E', image: sideBlueImg, imgScale: SIDE_SCALE },
          { id: 'black', name: 'Black', swatchBg: '#18181B', swatchBorder: '#3F3F46', image: sideBlackImg, imgScale: SIDE_SCALE },
          { id: 'grey', name: 'Grey', swatchBg: '#9CA3AF', swatchBorder: '#6B7280', image: sideGreyImg, imgScale: SIDE_SCALE },
          { id: 'red', name: 'Red', swatchBg: '#9F1239', swatchBorder: '#7F0E2D', image: sideRedImg, imgScale: SIDE_SCALE },
          { id: 'white', name: 'White', swatchBg: '#FFFFFF', swatchBorder: '#D1D5DB', image: sideWhiteImg, imgScale: SIDE_SCALE },
        ],
      },
    ],
  },
  tag: 'Smart Urban',
  isNew: true,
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
