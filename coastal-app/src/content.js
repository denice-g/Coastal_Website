import kitchen1 from './assets/Coastal_Kitchen_Image.jpeg'
import bath1 from './assets/Coastal_Bathroom1.jpeg'
import bath2 from './assets/Coastal_Bathrrom2.jpeg'

// Turn sections on/off here
export const show = {
  team: false,
  partners: false,
  featuredProject: false,
}

export const nav = [
  { label: 'Selected work', href: '/#work' },
  { label: 'Our expertise', href: '/#expertise' },
  { label: 'Our approach', href: '/#approach' },
  ...(show.team ? [{ label: 'The team', href: '/#team' }] : []),
]

export const contact = {
  email: 'info@coastrcs.com', // [EMAIL]
  phone: '(561) 800-6493',
  address: '6600 Georgia Ave. Suite 4, WPB, FL 33405',
}

// Add `image` (imported file or URL) + `alt` to show a real photo instead of the placeholder.
export const projects = [
  { id: 'p1', featured: true, label: 'Boyton Beach · Full Kitchen Renovation', image: kitchen1},
  { id: 'p2', featured: true, label: 'Jupiter · Full Bathroom Renovation', image: bath1 },
  { id: 'p3', featured: true, label: 'Wellington · Full Bathroom Renovation', image: bath2},
]

export const services = [
  {
    icon: 'renovation',
    title: 'Full Home Renovations',
    blurb: 'A clear plan and careful workmanship, so the home you have becomes the home you want.',
    items: ['Whole-home and multi-room remodels', 'Kitchens, baths and living spaces', 'Structural, layout and finish upgrades'],
  },
  {
    icon: 'custom',
    title: 'Custom Home Construction',
    blurb: 'From lot and plans to move-in day, one team accountable for the build.',
    items: ['Ground-up custom homes', 'Coordination with your architect and designer', 'Transparent scope, schedule and budget'],
  },
]

export const steps = [
  { n: 'I', title: 'Align the vision', text: 'We listen first, then define scope, budget and timeline in plain language so you know the next step.' },
  { n: 'II', title: 'Build with precision', text: 'Careful planning, regular updates and quality craftsmanship from demolition through finish details.' },
  { n: 'III', title: 'Walk through together', text: 'A final walkthrough and clear closeout, so you move in knowing what was built and how to care for it.' },
]

export const team = [
  { name: '[NAME]', role: '[TITLE]', bio: '[One-sentence bio.]' },
  { name: '[NAME]', role: '[TITLE]', bio: '[One-sentence bio.]' },
  { name: '[NAME]', role: '[TITLE]', bio: '[One-sentence bio.]' },
]

export const partners = ['[PARTNER LOGO]', '[PARTNER LOGO]', '[PARTNER LOGO]', '[PARTNER LOGO]']

export const checklist = [
  'Your address or lot location',
  'What you want to renovate or build',
  'Your ideal timeline',
  'Any plans or inspiration photos',
]
