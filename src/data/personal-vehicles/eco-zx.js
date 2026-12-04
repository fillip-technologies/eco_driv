// Eco ZX: data from the leaflet Eco_ZX_A5_Full_Bleed_Extended.pdf
// No photos yet: the page uses the generic scooter renders. When photos arrive, add an
// `images` block (hero / front / rear / side / profile / closeUp) like eco-ex.js.
import scootyBlackImg from '../../assets/models/scooty-1.png'
import scootyRedImg from '../../assets/models/scooty-2.png'
import scootyWhiteImg from '../../assets/personal-mobility/view-2.png'

// Placeholder renders until real colour photos are added
const SCALE = 'max-h-[300px] sm:max-h-[360px] lg:max-h-[400px]'

export default {
  id: 'eco-zx',
  slug: 'eco-zx',
  name: 'Eco ZX',
  tag: 'Stylish · Smart · Electric',
  isNew: true,
  // Eco ZX replaced the Ecodriv 250: keep the old links working
  redirectFrom: ['/250', '/ecodriv-250'],
  menu: { image: scootyBlackImg, tag: 'Power Your Next Chapter', specs: '25 km/h · Up to 150 km Range' },
  images: {
    colors: [
      {
        groupLabel: 'Available in 5 Colours',
        colors: [
          { id: 'green', name: 'Green', swatchBg: '#1F7A3A', swatchBorder: '#165C2B', image: scootyWhiteImg, imgScale: SCALE, customFilter: 'hue-rotate(95deg) saturate(1.2)' },
          { id: 'brown', name: 'Brown', swatchBg: '#6B4430', swatchBorder: '#4F3122', image: scootyRedImg, imgScale: SCALE, customFilter: 'sepia(0.6) saturate(0.7) brightness(0.8)' },
          { id: 'red', name: 'Red', swatchBg: '#C81E1E', swatchBorder: '#9B1515', image: scootyRedImg, imgScale: SCALE },
          { id: 'black', name: 'Black', swatchBg: '#18181B', swatchBorder: '#3F3F46', image: scootyBlackImg, imgScale: SCALE },
          { id: 'white', name: 'White', swatchBg: '#FFFFFF', swatchBorder: '#D1D5DB', image: scootyWhiteImg, imgScale: SCALE },
        ],
      },
    ],
  },
  heroStats: [
    { value: '25', unit: 'km/h', label: 'Top Speed' },
    { value: '4–6', unit: 'Hours', label: 'Charging Time' },
    { value: '150', unit: 'km', label: 'Max Range*' },
  ],
  specsIntro:
    'A 250 W hub motor, LFP lithium battery with Smart BMS and up to 150 km of range: the smart e-scooter for ambitious young India.',
  specs: [
    { label: 'Top Speed', value: '25 km/h', highlight: true, note: 'Quiet and smooth: no noise, no vibration' },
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
  specsProfileNote: 'Ideal for work, college and side hustles.',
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
