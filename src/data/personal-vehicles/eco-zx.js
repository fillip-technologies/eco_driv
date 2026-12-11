// Eco ZX: data from the leaflet Eco_ZX_A5_Full_Bleed_Extended.pdf
// Images: background-free cut-outs in assets/models/Eco ZX
import heroBannerImg from '../../assets/models/zx-banner.png'
import sideWhiteImg from '../../assets/models/Eco ZX/Eco ZX 1white.png'
import sideRedImg from '../../assets/models/Eco ZX/ECO ZX RED.png'
import sideGreenImg from '../../assets/models/Eco ZX/ZX - Green.png'
import sideBlackImg from '../../assets/models/Eco ZX/zx black 1.png'
import sideGreyImg from '../../assets/models/Eco ZX/zx-grey.png'
import frontImg from '../../assets/models/Eco ZX/Eco ZX 3 white.png'
import rearImg from '../../assets/models/Eco ZX/Eco ZX White.png'
import frontRedImg from '../../assets/models/Eco ZX/ECO ZX RED 3.png'
import rearRedImg from '../../assets/models/Eco ZX/ECO ZX RED 4.png'
import frontGreenImg from '../../assets/models/Eco ZX/zx green 1.png'
import rearGreenImg from '../../assets/models/Eco ZX/zx reen 2.png'
import front34BlackImg from '../../assets/models/Eco ZX/zx - black 4.png'
import rearBlackImg from '../../assets/models/Eco ZX/zx black 3.png'
import rearGreyImg from '../../assets/models/Eco ZX/zx - grey.png'

const SCALE = 'max-h-[240px] sm:max-h-[320px] lg:max-h-[380px]'

export default {
  id: 'eco-zx',
  slug: 'eco-zx',
  name: 'Eco ZX',
  tag: 'Stylish · Smart · Electric',
  isNew: true,
  // Eco ZX replaced the Ecodriv 250: keep the old links working
  redirectFrom: ['/250', '/ecodriv-250'],
  menu: { image: sideWhiteImg, tag: 'Power Your Next Chapter', specs: '25 km/h · Up to 150 km Range' },
  images: {
    heroBanner: heroBannerImg,
    front: frontImg,
    rear: rearImg,
    side: sideWhiteImg,
    profile: sideWhiteImg,
    // Close-up cards: each part uses the photo that shows it best
    // (focus = [x, y] of the image, 0-1; zoom = image width vs card width)
    // Close-up cards: each part uses the photo that shows it best, per colour
    // (focus = [x, y] of the image, 0-1; zoom = image width vs card width)
    closeUp: {
      image: sideWhiteImg,
      focus: { shocker: [0.81, 0.65], disc: [0.1, 0.79] },
      overrides: {
        handle: { image: frontImg, focus: [0.5, 0.12], zoom: 1.5 },
        headlamp: { image: frontImg, focus: [0.5, 0.45], zoom: 3.5 },
        taillamp: { image: rearImg, focus: [0.5, 0.36], zoom: 2.2 },
        seat: { image: rearImg, focus: [0.5, 0.27], zoom: 1.8 },
      },
      byColor: {
        white: {},
        red: {
          image: sideRedImg,
          focus: { shocker: [0.81, 0.63], disc: [0.1, 0.77] },
          overrides: {
            handle: { image: frontRedImg, focus: [0.49, 0.09], zoom: 1.5 },
            headlamp: { image: frontRedImg, focus: [0.5, 0.47], zoom: 3.5 },
            taillamp: { image: rearRedImg, focus: [0.5, 0.34], zoom: 2.2 },
            seat: { image: rearRedImg, focus: [0.51, 0.25], zoom: 1.8 },
          },
        },
        green: {
          image: sideGreenImg,
          focus: { shocker: [0.77, 0.63], disc: [0.1, 0.75] },
          overrides: {
            handle: { image: frontGreenImg, focus: [0.5, 0.1], zoom: 1.5 },
            headlamp: { image: frontGreenImg, focus: [0.51, 0.51], zoom: 3.5 },
            taillamp: { image: rearGreenImg, focus: [0.5, 0.36], zoom: 2.2 },
            seat: { image: rearGreenImg, focus: [0.5, 0.26], zoom: 1.8 },
          },
        },
        black: {
          image: sideBlackImg,
          focus: { shocker: [0.78, 0.62], disc: [0.1, 0.77] },
          overrides: {
            handle: { image: front34BlackImg, focus: [0.64, 0.19], zoom: 2 },
            headlamp: { image: front34BlackImg, focus: [0.17, 0.48], zoom: 3.5 },
            taillamp: { image: rearBlackImg, focus: [0.52, 0.34], zoom: 2.2 },
            seat: { image: rearBlackImg, focus: [0.52, 0.24], zoom: 1.8 },
          },
        },
        // No front-view photo for Grey yet: handlebar from the rear photo, lamp from the side
        grey: {
          image: sideGreyImg,
          focus: { shocker: [0.77, 0.63], disc: [0.11, 0.77] },
          overrides: {
            handle: { image: rearGreyImg, focus: [0.5, 0.11], zoom: 1.5 },
            headlamp: { image: sideGreyImg, focus: [0.13, 0.4], zoom: 4 },
            taillamp: { image: rearGreyImg, focus: [0.5, 0.37], zoom: 2.2 },
            seat: { image: rearGreyImg, focus: [0.49, 0.3], zoom: 1.8 },
          },
        },
      },
    },
    colors: [
      {
        groupLabel: 'Available in 5 Colours',
        colors: [
          { id: 'green', name: 'Green', swatchBg: '#1F5A3A', swatchBorder: '#143F28', image: sideGreenImg, imgScale: SCALE },
          { id: 'red', name: 'Red', swatchBg: '#8B1A2B', swatchBorder: '#65121F', image: sideRedImg, imgScale: SCALE },
          { id: 'black', name: 'Black', swatchBg: '#18181B', swatchBorder: '#3F3F46', image: sideBlackImg, imgScale: SCALE },
          { id: 'grey', name: 'Grey', swatchBg: '#8A8D94', swatchBorder: '#6B6E75', image: sideGreyImg, imgScale: SCALE },
          { id: 'white', name: 'White', swatchBg: '#FFFFFF', swatchBorder: '#D1D5DB', image: sideWhiteImg, imgScale: SCALE },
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
