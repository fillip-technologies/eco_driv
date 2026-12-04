// Eco VX: data from the leaflet ecodriv_eco_vx_a5_full_bleed_leaflet.pdf
// Images: background-free cut-outs in assets/models/eco-vx/web
import vxCutoutImg from '../../assets/models/eco-vx/web/eco-vx-hero.png'
import vxFrontImg from '../../assets/models/eco-vx/web/eco-vx-front.png'
import vxRearImg from '../../assets/models/eco-vx/web/eco-vx-rear.png'
import vxSideImg from '../../assets/models/eco-vx/web/eco-vx-side.png'
import sideBlackImg from '../../assets/models/eco-vx/web/eco-vx-side-black.png'
import sideRedImg from '../../assets/models/eco-vx/web/eco-vx-side-red.png'
import sideSilverImg from '../../assets/models/eco-vx/web/eco-vx-side-silver.png'

const SIDE_SCALE = 'max-h-[240px] sm:max-h-[320px] lg:max-h-[380px]'

export default {
  id: 'eco-vx',
  slug: 'eco-vx',
  name: 'Eco VX',
  // Old links that should open this page
  redirectFrom: ['/apex', '/ecodriv-apex'],
  // Navbar / home carousel card
  menu: { image: vxCutoutImg, tag: 'Stylish · Powerful', specs: '25 km/h · Up to 80 km Range' },
  // Real photos of this model. Page sections fall back to the generic renders when a model has no images.
  images: {
    hero: vxCutoutImg,
    front: vxFrontImg,
    rear: vxRearImg,
    side: vxSideImg,
    profile: vxCutoutImg,
    closeUp: {
      image: vxSideImg,
      focus: {
        shocker: [0.81, 0.64],
        handle: [0.34, 0.08],
        disc: [0.14, 0.8],
        headlamp: [0.17, 0.37],
        taillamp: [0.92, 0.37],
        seat: [0.72, 0.3],
      },
    },
    // Leaflet colours: Blue, Silver, Black, White, Red. White has no photo yet: add it here when it does.
    colors: [
      {
        groupLabel: 'Available Colours',
        colors: [
          { id: 'blue', name: 'Blue', swatchBg: '#1D6FE0', swatchBorder: '#1558B0', image: vxSideImg, imgScale: SIDE_SCALE },
          { id: 'silver', name: 'Silver', swatchBg: '#C7CBD1', swatchBorder: '#9CA3AF', image: sideSilverImg, imgScale: SIDE_SCALE },
          { id: 'black', name: 'Black', swatchBg: '#18181B', swatchBorder: '#3F3F46', image: sideBlackImg, imgScale: SIDE_SCALE },
          { id: 'red', name: 'Red', swatchBg: '#A3162B', swatchBorder: '#7F1121', image: sideRedImg, imgScale: SIDE_SCALE },
        ],
      },
    ],
  },
  tag: 'Stylish · Powerful · Electric',
  isNew: true,
  // Hero bar: replaces the default speed / hours / charging-minutes stats
  heroStats: [
    { value: '25', unit: 'km/h', label: 'Top Speed' },
    { value: '4–6', unit: 'Hours', label: 'Charging Time' },
    { value: '80', unit: 'km', label: 'Max Range*' },
  ],
  // Spec table: replaces the default performance rows
  specsIntro:
    'A 250 W hub motor, LFP lithium battery with Smart BMS and 60–80 km of range: lightweight, easy to handle and made for college and city rides.',
  specs: [
    { label: 'Top Speed', value: '25 km/h', highlight: true, note: 'Quiet and smooth: no noise, no vibration' },
    { label: 'Range', value: '60–80 km', highlight: true, note: 'Range as per ideal test condition' },
    { label: 'Motor', value: '250 Watt', note: 'Hub motor' },
    { label: 'Battery', value: 'Lithium (LFP)', note: 'With Smart BMS' },
    { label: 'Charging Time', value: '4–6 Hours', note: 'Charge at home' },
    { label: 'Driving Modes', value: '3 Speed Modes' },
    { label: 'Wheels', value: '12-inch Alloy', note: 'Front & rear' },
    { label: 'Braking', value: 'Disc' },
    { label: 'Max Load', value: '150 kg' },
    { label: 'Remote Lock', value: 'Yes' },
    { label: 'Reverse Mode', value: 'Yes' },
  ],
  specsProfileNote: 'Lightweight and easy to handle: ideal for college and city rides.',
  quickSpecs: [
    { value: '150 kg', label: 'Max Load' },
    { value: '12" Alloy', label: 'Wheels' },
    { value: 'Disc', label: 'Brakes' },
  ],
  topSpeed: '25',
  hours: '4–6',
  range: '60–80 km',
  motorPower: '250 W',
  motorType: 'Hub Motor',
  battery: 'Lithium (LFP)',
  bms: 'Smart BMS',
  modes: '3 Speed Modes',
  wheelSize: '12-inch (F & R)',
  wheelMaterial: 'Alloy',
  braking: 'Disc',
  maxLoad: '150 kg',
  remoteLock: true,
  reverseMode: true,
}
