// Eco E9: data from the leaflet Ecodriv_Eco_E9_A5_Leaflet_Clean.pdf
// Uses the background-free cut-outs from assets/models/eco-vx/web
import heroBannerImg from '../../assets/models/e9-banner.png'
import vxCutoutImg from '../../assets/models/eco-vx/web/eco-vx-hero.png'
import vxFrontImg from '../../assets/models/eco-vx/web/eco-vx-front.png'
import vxRearImg from '../../assets/models/eco-vx/web/eco-vx-rear.png'
import vxSideImg from '../../assets/models/eco-vx/web/eco-vx-side.png'
import sideBlackImg from '../../assets/models/eco-vx/web/eco-vx-side-black.png'
import sideRedImg from '../../assets/models/eco-vx/web/eco-vx-side-red.png'
import sideSilverImg from '../../assets/models/eco-vx/web/eco-vx-side-silver.png'

const SIDE_SCALE = 'max-h-[240px] sm:max-h-[320px] lg:max-h-[380px]'

export default {
  id: 'eco-e9',
  slug: 'eco-e9',
  name: 'Eco E9',
  tag: 'Stylish · Powerful · Electric',
  isNew: true,
  // Eco E9 replaced the Ecodriv Glide: keep the old links working
  redirectFrom: ['/glide', '/ecodriv-glide'],
  menu: { image: vxCutoutImg, tag: 'Ride Smart, Stay Ahead', specs: '25 km/h · Up to 80 km Range' },
  images: {
    heroBanner: heroBannerImg,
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
  heroStats: [
    { value: '25', unit: 'km/h', label: 'Top Speed' },
    { value: '4–6', unit: 'Hours', label: 'Charging Time' },
    { value: '80', unit: 'km', label: 'Max Range*' },
  ],
  specsIntro:
    'A 250 W hub motor, LFP lithium battery with Smart BMS and 60–80 km of range: lightweight, easy to handle and ideal for college and city rides.',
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
  specsProfileNote: 'Ride smart, stay ahead: perfect for the daily commute.',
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
