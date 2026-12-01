// All editable site content lives here. Change text, dates, links in this one file.

export const SITE = {
  name: 'Anchor Foundation',
  url: typeof __SITE_URL__ !== 'undefined' ? __SITE_URL__ : 'https://anchorfoundation.co.ke',
  email: 'info@anchorfoundation.co.ke',
  phone: '+254 741 973 192',
  phoneHref: 'tel:+254741973192',
  whatsapp: 'https://wa.me/254741973192',
  address: 'Nairobi, Kenya',
  till: '4455474',
}

export const SOCIALS = [
  { key: 'facebook', name: 'Facebook', url: 'https://www.facebook.com/share/1AvmGt3rw9/' },
  { key: 'instagram', name: 'Instagram', url: 'https://www.instagram.com/_anchorfoundation?igsh=MTI1YXJ0amp5OXJjZQ==' },
  { key: 'tiktok', name: 'TikTok', url: 'https://vm.tiktok.com/ZS9ew3DeFtEEh-fKOs4/' },
  { key: 'youtube', name: 'YouTube', url: 'https://youtube.com/@anchortv_254?si=nLRcUz6Nrbiwu8wM' },
]

export const NAV = [
  { href: '#about', label: 'About' },
  { href: '#programs', label: 'Programs' },
  { href: '#departments', label: 'Departments' },
  { href: '#events', label: 'Events' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
]

export const MEET_URL = 'https://meet.google.com/etn-xwuh-djh'

// Add the CEO's full name here and it appears on the website and in the app.
export const CEO = {
  name: '',
  title: 'Chief Executive Officer',
  text: 'Leading Anchor Foundation in its mission to empower and uplift our community through mindset, equipping and empowerment.',
}

// The Android app offered on the website. Update when you publish a new APK in public/downloads.
export const APP = { url: '/downloads/anchor-foundation.apk', version: '1.0.0', size: '13 MB' }

export const DEPARTMENTS = [
  { icon: 'church', title: 'Religion', text: 'Places of faith, spiritual growth and moral guidance.', head: 'Dennis Karani' },
  { icon: 'family', title: 'Family', text: 'The basic unit of society and the foundation for raising children.', head: 'Grace Wanjiru' },
  { icon: 'education', title: 'Education', text: 'Schools, teachers and systems that train the minds of the next generation.', head: 'Njoroge Muiruri' },
  { icon: 'government', title: 'Government (Politics)', text: 'Leaders and laws that maintain order and authority.', head: 'Patron' },
  { icon: 'media', title: 'Media', text: 'News and mass communication channels that report events and guide public perception.', head: 'Brenda Masaku' },
  { icon: 'arts', title: 'Arts and Entertainment', text: 'Music, sports, film and cultural celebrations.', head: 'Felix Mwangi' },
  { icon: 'business', title: 'Business', text: 'Commerce, finance and the production of resources.', head: 'Brenda Kithaka' },
]

export const PILLARS = [
  { title: 'Mindset', text: 'Shifting how people see themselves and their future, through faith, mentorship and encouragement.' },
  { title: 'Equipping', text: 'Giving young people and families the skills, support and resources they need to move forward.' },
  { title: 'Empowerment', text: 'Creating opportunities so every person can reach their full potential and give back.' },
]

export const MISSION =
  'To empower and uplift our community through collaborative efforts, equitable opportunities and sustainable initiatives, fostering a culture of education, inclusion and social justice.'
export const VISION =
  'To create a thriving and inclusive community where every individual has the opportunity to reach their full potential and contribute positively to society.'

export const VALUES = [
  { title: 'Community centered', text: 'Every programme starts with the people we serve.' },
  { title: 'Equity and justice', text: 'Fair opportunities for everyone, whatever their background.' },
  { title: 'Integrity and transparency', text: 'Honest, open and accountable in all that we do.' },
  { title: 'Empowerment through education', text: 'Knowledge and mentorship that change life stories.' },
]

// Programmes. `photos` are file names under src/assets (without .webp); the first one is the cover.
const range = (prefix, list) => list.map((n) => `${prefix}${n}`)
const home = range('programs/homevisit/homevisit_', [9, 1, 3, 4, 6, 7, 8, 2, 5, '_'])
const sport = (n) => `programs/sports/anch_sport${n}`
const worship = range('programs/worship/', ['a', 'a4', 'a1', 'a33', 'a3', 'a5'])
const trees = range('programs/treeplanting/', ['ee', 'tt2', 't', 'tttt', 'tt', 't3', 'e', 'ffy', 'tg', 'tt4', 'yy'])
const football = ['programs/sports/football2', sport(10), sport(12), sport(9)]
const riders = [sport(4), sport(1), 'anchor_4', sport(2), sport(3)]

export const PROGRAMS = [
  {
    id: 'charity', icon: 'charity', title: 'Charity Events', tagline: 'Love in action',
    description: 'We bring meals, supplies, care and company to the people who need them most.',
    items: ['Children’s homes', 'The elderly', 'People with disabilities'],
    photos: [...home, 'anchor_5', 'homevisit2'],
  },
  {
    id: 'talent', icon: 'talent', title: 'Talent Nurturing', tagline: 'Discover and grow gifts',
    description: 'Sport, dance and music that build discipline, teamwork and confidence in young people.',
    groups: [
      { name: 'Football', items: ['Anchor FC', 'Under 18', 'Legendary Team'] },
      { name: 'More sport', items: ['Skating', 'Volleyball', 'Basketball'] },
      { name: 'Anchor Riders', items: ['Anchor Ride Day, every 10th October'] },
      { name: 'Creative arts', items: ['Dancing Crew', 'Anchor Band'] },
    ],
    photos: [...football, sport(11), sport(8), ...riders],
  },
  {
    id: 'mentorship', icon: 'education', title: 'Mentorship', tagline: 'Guiding the next generation',
    description: 'Programmes that walk with learners and students as they make life-shaping choices.',
    items: ['College', 'High school', 'Primary school'],
    photos: ['streetkids1', 'streetkids2'],
  },
  {
    id: 'health', icon: 'health', title: 'Health Camps', tagline: 'Care that comes to you',
    description: 'Diagnosis in different towns and villages through partnership with our medical team.',
    items: ['Blood pressure checks', 'Sugar and weight checks', 'Health consultations'],
    photos: ['medical2', 'medical1'],
  },
  {
    id: 'spiritual', icon: 'church', title: 'Spiritual', tagline: 'Faith at the centre',
    description: 'Weekly fellowship online and a yearly worship event that gathers the Anchor family.',
    items: ['Gathering of Anchors, Thursdays 9–10 PM EAT', 'Worship event, last Friday of April'],
    photos: [...worship, 'programs/worship/a7'],
    link: { label: 'Join Thursday gathering', url: MEET_URL },
  },
  {
    id: 'media', icon: 'media', title: 'Media', tagline: 'Anchor Podcast',
    description: 'Catch the Anchor Podcast on our YouTube and Facebook pages.',
    items: ['Anchor Podcast on YouTube', 'Anchor Podcast on Facebook'],
    photos: [],
    link: { label: 'Watch on YouTube', url: SOCIALS[3].url },
    link2: { label: 'Facebook', url: SOCIALS[0].url },
  },
  {
    id: 'trees', icon: 'tree', title: 'Tree Planting', tagline: 'A greener Kenya',
    description: 'Planting and donating trees to schools, churches and neighbourhoods.',
    items: ['Schools', 'Churches', 'Communities'],
    photos: trees,
  },
  {
    id: 'sign', icon: 'hand', title: 'Sign Language Classes', tagline: 'Everyone included',
    description: 'Free classes open to both the hearing and the deaf.',
    items: ['Free to join', 'Hearing and deaf learners'],
    photos: ['signlanguage1'],
  },
]

export const GALLERY = [
  { id: 'charity', label: 'Charity', photos: [...home, 'anchor_5', 'homevisit1', 'homevisit2'] },
  { id: 'football', label: 'Football', photos: [...football, sport(11), sport(8)] },
  { id: 'riders', label: 'Riders', photos: riders },
  { id: 'worship', label: 'Worship', photos: worship },
  { id: 'community', label: 'Community', photos: ['streetkids1', 'streetkids2', 'medical2'] },
  { id: 'trees', label: 'Trees', photos: trees },
  { id: 'posters', label: 'Posters', photos: ['programs/events/sports', 'programs/sports/football1', sport(5), sport(7), sport(6), 'programs/worship/a7', 'medical1', 'signlanguage1', 'anchor_12'] },
]

// 24-hour local (Kenya, EAT = UTC+3) start times.
export const EVENTS = [
  { start: '2026-04-24T21:00:00+03:00', end: '2026-04-25T04:00:00+03:00', displayDate: '24 Apr 2026', title: 'Gathering of Anchors – Worship Night', venue: 'GPF Thiba', time: '9:00 PM – 4:00 AM' },
  { start: '2026-06-01T09:00:00+03:00', end: '2026-06-01T17:00:00+03:00', displayDate: '1 Jun 2026', title: 'Environmental Day', venue: 'Community Outreach', time: 'All day' },
  { start: '2026-08-09T10:00:00+03:00', end: '2026-08-09T15:00:00+03:00', displayDate: '9 Aug 2026', title: 'Children’s Home Outreach', venue: 'Nyeri Town', time: '10:00 AM – 3:00 PM' },
  { start: '2026-10-10T08:00:00+03:00', end: '2026-10-10T14:00:00+03:00', displayDate: '10 Oct 2026', title: 'Anchor Ride Day', venue: 'Ngurubani', time: '8:00 AM – 2:00 PM' },
  { start: '2026-12-13T09:00:00+03:00', end: '2026-12-13T13:00:00+03:00', displayDate: '13 Dec 2026', title: 'Anchor Thanksgiving Day', venue: 'UPC Church, Thiba', time: '9:00 AM – 1:00 PM' },
]
