import vxCutoutImg from '../../assets/models/eco-vx/eco-vx-side-removebg-preview.png'
import vxFrontImg from '../../assets/models/eco-vx/eco-vx-front.jpeg'
import vxRearImg from '../../assets/models/eco-vx/eco-vx-right-side.jpeg'
import vxSideImg from '../../assets/models/eco-vx/eco-vx-side-2.jpeg'

export default {
  id: 'eco-vx',
  slug: 'eco-vx',
  name: 'Eco VX',
  // Old links that should open this page
  redirectFrom: ['/apex', '/ecodriv-apex'],
  // Navbar / home carousel card
  menu: { image: vxCutoutImg, specs: '100 km/h · 157 km Range' },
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
        shocker: [0.81, 0.63],
        handle: [0.35, 0.12],
        disc: [0.14, 0.76],
        headlamp: [0.17, 0.37],
        taillamp: [0.92, 0.38],
        seat: [0.72, 0.3],
      },
    },
    colors: [
      {
        groupLabel: 'Available In',
        colors: [
          {
            id: 'ocean-blue',
            name: 'Ocean Blue',
            swatchBg: '#1D6FE0',
            swatchBorder: '#1558B0',
            image: vxCutoutImg,
            imgScale: 'max-h-[320px] sm:max-h-[380px] lg:max-h-[420px]',
          },
        ],
      },
    ],
  },
  tag: 'Flagship Sport',
  isNew: true,
  topSpeed: '100',
  hours: '5.5',
  chargingTime: '45',
  range: '157 km',
  trueRange: '120 km',
  motorPower: '6.0 kW',
  torque: '26 Nm',
  battery: '3.7 kWh',
  acceleration: '2.9 sec',
  gradeability: '20°',
  modes: 'Eco · Ride · Sport · Warp+',
  warranty: '5 Years / 60,000 km',
}
