// Eco E9: data from the leaflet Ecodriv_Eco_E9_A5_Leaflet_Clean.pdf
// No photos yet: the page uses the generic scooter renders. When photos arrive, add an
// `images` block (hero / front / rear / side / profile / closeUp) like eco-ex.js.
import scootyBlackImg from '../../assets/models/scooty-1.png'
import scootyRedImg from '../../assets/models/scooty-2.png'
import scootyBlueImg from '../../assets/models/scooty-3.png'
import scootyWhiteImg from '../../assets/personal-mobility/view-2.png'

// Placeholder renders until real colour photos are added
const SCALE = 'max-h-[300px] sm:max-h-[360px] lg:max-h-[400px]'

export default {
  id: 'eco-e9',
  slug: 'eco-e9',
  name: 'Eco E9',
  tag: 'Stylish · Powerful · Electric',
  isNew: true,
  // Eco E9 replaced the Ecodriv Glide: keep the old links working
  redirectFrom: ['/glide', '/ecodriv-glide'],
  menu: { image: scootyRedImg, tag: 'Ride Smart, Stay Ahead', specs: '25 km/h · Up to 80 km Range' },
  images: {
    colors: [
      {
        groupLabel: 'Available in 5 Colours',
        colors: [
          { id: 'blue', name: 'Blue', swatchBg: '#1D6FE0', swatchBorder: '#1558B0', image: scootyBlueImg, imgScale: SCALE },
          { id: 'silver', name: 'Silver', swatchBg: '#C0C4CA', swatchBorder: '#9CA3AF', image: scootyWhiteImg, imgScale: SCALE, customFilter: 'grayscale(1) brightness(0.92)' },
          { id: 'black', name: 'Black', swatchBg: '#18181B', swatchBorder: '#3F3F46', image: scootyBlackImg, imgScale: SCALE },
          { id: 'white', name: 'White', swatchBg: '#FFFFFF', swatchBorder: '#D1D5DB', image: scootyWhiteImg, imgScale: SCALE },
          { id: 'red', name: 'Red', swatchBg: '#B91C3C', swatchBorder: '#8F1430', image: scootyRedImg, imgScale: SCALE },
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
