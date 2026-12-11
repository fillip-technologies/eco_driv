// Eco EX: data from the brochure Ecodriv_Eco_EX_A4_Front_Back_Full_Bleed.pdf
// Images: background-free cut-outs in assets/models/eco-ex-web
import heroBannerImg from '../../assets/models/eco-ex.png'
import frontImg from '../../assets/models/eco-ex-web/eco-ex-front.png'
import rearImg from '../../assets/models/eco-ex-web/eco-ex-rear.png'
import sideBlueImg from '../../assets/models/eco-ex-web/eco-ex-side-blue.png'
import sideRedImg from '../../assets/models/eco-ex-web/eco-ex-side-red.png'
import sideGreenImg from '../../assets/models/eco-ex-web/eco-ex-side-green.png'
import sideBlackImg from '../../assets/models/eco-ex-web/eco-ex-side-black.png'
import sideWhiteImg from '../../assets/models/eco-ex-web/eco-ex-side-white.png'

const SIDE_SCALE = 'max-h-[240px] sm:max-h-[320px] lg:max-h-[380px]'

export default {
  id: 'eco-ex',
  slug: 'eco-ex',
  name: 'Eco EX',
  tag: 'Complete Family E-Scooter',
  isNew: true,
  // Eco EX replaced the Ecodriv 450: keep the old links working
  redirectFrom: ['/450', '/ecodriv-450'],
  menu: { image: sideBlueImg, tag: 'Family E-Scooter', specs: '25 km/h · Up to 150 km Range' },
  images: {
    heroBanner: heroBannerImg,
    front: frontImg,
    rear: rearImg,
    side: sideBlueImg,
    profile: sideBlueImg,
    closeUp: {
      image: sideBlueImg,
      focus: {
        shocker: [0.795, 0.64],
        handle: [0.35, 0.12],
        disc: [0.13, 0.81],
        headlamp: [0.275, 0.13],
        taillamp: [0.93, 0.33],
        seat: [0.69, 0.33],
      },
    },
    colors: [
      {
        groupLabel: 'Available in 5 Colours',
        colors: [
          { id: 'red', name: 'Red', swatchBg: '#B91C2C', swatchBorder: '#8F1420', image: sideRedImg, imgScale: SIDE_SCALE },
          { id: 'green', name: 'Green', swatchBg: '#0F5A55', swatchBorder: '#0A403C', image: sideGreenImg, imgScale: SIDE_SCALE },
          { id: 'black', name: 'Black', swatchBg: '#18181B', swatchBorder: '#3F3F46', image: sideBlackImg, imgScale: SIDE_SCALE },
          { id: 'blue', name: 'Blue', swatchBg: '#1F7FD1', swatchBorder: '#1763A6', image: sideBlueImg, imgScale: SIDE_SCALE },
          { id: 'white', name: 'White', swatchBg: '#FFFFFF', swatchBorder: '#D1D5DB', image: sideWhiteImg, imgScale: SIDE_SCALE },
        ],
      },
    ],
  },
  // Hero bar: replaces the default speed / hours / charging-minutes stats
  heroStats: [
    { value: '25', unit: 'km/h', label: 'Top Speed' },
    { value: '4–6', unit: 'Hours', label: 'Charging Time' },
    { value: '150', unit: 'km', label: 'Max Range*' },
  ],
  // Spec table: replaces the default performance rows
  specsIntro:
    'A 250 W hub motor, LFP lithium battery with Smart BMS and up to 150 km of range: every spec of the Eco EX, the complete family e-scooter.',
  specs: [
    { label: 'Top Speed', value: '25 km/h', highlight: true, note: 'Smooth, quiet ride for daily family commutes' },
    { label: 'Range (Option 1)', value: '60–80 km', highlight: true, note: 'Range as per ideal test condition' },
    { label: 'Range (Option 2)', value: '120–150 km', highlight: true, note: 'Range as per ideal test condition' },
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
  specsProfileNote: 'Spacious seat for 3 riders, strong build and a stable ride.',
  quickSpecs: [
    { value: '150 kg', label: 'Max Load' },
    { value: '12" Alloy', label: 'Wheels' },
    { value: 'Disc', label: 'Brakes' },
  ],
  topSpeed: '25',
  hours: '4–6',
  range: '60–150 km',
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
