// Eco DX: data from the leaflet Eco_DX_A5_Front_Back_Leaflet_Full_Bleed.pdf
// Images: background-free cut-outs in assets/models/eco-dx-web
import heroBannerImg from '../../assets/models/dx-banner.png'
import frontImg from '../../assets/models/eco-dx-web/eco-dx-front.png'
import rearImg from '../../assets/models/eco-dx-web/eco-dx-rear.png'
import sideBlueImg from '../../assets/models/eco-dx-web/eco-dx-side-blue.png'
import sideWhiteImg from '../../assets/models/eco-dx-web/eco-dx-side-white.png'
import sideGreyImg from '../../assets/models/eco-dx-web/eco-dx-side-grey.png'
import sideBlackImg from '../../assets/models/eco-dx-web/eco-dx-side-black.png'

const SIDE_SCALE = 'max-h-[240px] sm:max-h-[320px] lg:max-h-[380px]'

export default {
  id: 'eco-dx',
  slug: 'eco-dx',
  name: 'Eco DX',
  tag: 'Stylish · Smart · Electric',
  isNew: true,
  // Eco DX replaced the Ecodriv 200: keep the old links working
  redirectFrom: ['/200', '/ecodriv-200'],
  menu: { image: sideBlueImg, tag: 'Stylish · Smart', specs: '25 km/h · Up to 80 km Range' },
  images: {
    heroBanner: heroBannerImg,
    front: frontImg,
    rear: rearImg,
    side: sideBlueImg,
    profile: sideBlueImg,
    closeUp: {
      image: sideBlueImg,
      focus: {
        shocker: [0.785, 0.64],
        handle: [0.34, 0.11],
        disc: [0.13, 0.82],
        headlamp: [0.25, 0.14],
        taillamp: [0.94, 0.38],
        seat: [0.68, 0.36],
      },
    },
    // The leaflet also lists Red, but there is no red photo yet: add it here when there is
    colors: [
      {
        groupLabel: 'Available Colours',
        colors: [
          { id: 'blue', name: 'Blue', swatchBg: '#4CC3CF', swatchBorder: '#2FA3AF', image: sideBlueImg, imgScale: SIDE_SCALE },
          { id: 'white', name: 'White', swatchBg: '#FFFFFF', swatchBorder: '#D1D5DB', image: sideWhiteImg, imgScale: SIDE_SCALE },
          { id: 'grey', name: 'Grey', swatchBg: '#7480A6', swatchBorder: '#5A6488', image: sideGreyImg, imgScale: SIDE_SCALE },
          { id: 'black', name: 'Black', swatchBg: '#18181B', swatchBorder: '#3F3F46', image: sideBlackImg, imgScale: SIDE_SCALE },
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
