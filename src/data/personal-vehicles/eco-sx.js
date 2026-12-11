// Eco SX: real photos. Specifications are the same as the Eco DX (see eco-dx.js):
// if one changes, update the other too.
// Images: background-free cut-outs in assets/models/eco-sx-web (made from assets/models/eco-SX)
import heroBannerImg from '../../assets/models/eco-sl-banner.png'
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
  menu: { image: sideBlueImg, specs: '25 km/h · Up to 80 km Range' },
  images: {
    heroBanner: heroBannerImg,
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
  heroStats: [
    { value: '25', unit: 'km/h', label: 'Top Speed' },
    { value: '4–6', unit: 'Hours', label: 'Charging Time' },
    { value: '80', unit: 'km', label: 'Max Range*' },
  ],
  specsIntro:
    'A 250 W hub motor, LFP lithium battery with Smart BMS and 60–80 km of range: lightweight, easy to handle and made for daily commutes.',
  specs: [
    { label: 'Top Speed', value: '25 km/h', highlight: true, note: 'Quiet and smooth: no noise, no vibration' },
    { label: 'Range', value: '60–80 km', highlight: true, note: 'Range as per ideal test conditions' },
    { label: 'Motor', value: '250 Watt', note: 'Hub motor' },
    { label: 'Battery', value: 'Lithium (LFP)', note: 'With Smart BMS' },
    { label: 'Charging Time', value: '4–6 Hours', note: 'Charge at home' },
    { label: 'Driving Modes', value: '3 Speed Modes' },
    { label: 'Wheel Size', value: 'F 12" · R 10"', note: 'Alloy wheels' },
    { label: 'Braking', value: 'Drum & Disc' },
    { label: 'Max Load', value: '150 kg' },
    { label: 'Remote Lock', value: 'Yes' },
    { label: 'Reverse Mode', value: 'Yes' },
  ],
  specsProfileNote: 'Lightweight and easy to handle: ideal for students and young riders.',
  quickSpecs: [
    { value: '150 kg', label: 'Max Load' },
    { value: '12" / 10"', label: 'Alloy Wheels' },
    { value: 'Drum & Disc', label: 'Brakes' },
  ],
  topSpeed: '25',
  hours: '4–6',
  range: '60–80 km',
  motorPower: '250 W',
  motorType: 'Hub Motor',
  battery: 'Lithium (LFP)',
  bms: 'Smart BMS',
  modes: '3 Speed Modes',
  wheelSize: 'F 12-inch, R 10-inch',
  wheelMaterial: 'Alloy',
  braking: 'Drum & Disc',
  maxLoad: '150 kg',
  remoteLock: true,
  reverseMode: true,
}
