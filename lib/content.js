// All copy is verbatim from thecollective-club.com (Phase 1 audit, docs/source-audit/03).

export const business = {
  address: '36 Jl. Made Lebah, Peliatan, Ubud, Gianyar, Bali 80571',
  addressLines: ['36 Jl. Made Lebah, Peliatan', 'Ubud, Gianyar, Bali 80571'],
  phone: '+62 851 1765 4860',
  tel: 'tel:+6285117654860',
  whatsapp: 'https://wa.me/6285117654860',
  email: 'info@thecollective-club.com',
  instagram: 'https://www.instagram.com/thecollective_club/',
  map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3945.7458385628374!2d115.2634904750129!3d-8.524038691518493!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd23df77e7ed98d%3A0x22b60d10df333f3d!2sThe%20Collective%20Club%20Pilates%20Studio%20Bali!5e0!3m2!1sen!2sid!4v1758510820997!5m2!1sen!2sid',
};

export const nav = [
  { href: '#club', label: 'The club' },
  { href: '#classes', label: 'Classes' },
  { href: '#infrared', label: 'Infrared' },
  { href: '#packages', label: 'Packages' },
  { href: '#visit', label: 'FAQ & visit' },
];

export const heroSlides = [
  { src: '/img/room-heated.webp', alt: 'A member in pink with a Pilates ring against the red wall', pos: '50% 30%' },
  { src: '/img/ugc-6.webp', alt: 'An instructor guiding a member on the reformer', pos: '50% 40%' },
  { src: '/img/cls-infrared.webp', alt: 'A member with a pink ball under the infrared light', pos: '50% 35%' },
  { src: '/img/ugc-2.webp', alt: 'A member pulling the straps under the neon TCC sign', pos: '50% 40%' },
];

export const chapters = [
  { k: 'The space', t: 'Reception, the café bar, the changing rooms and the mat room, all in one walk through.', d: '2:07', poster: '/img/bali-01-the-space.webp', video: '/video/bali-01-the-space.mp4' },
  { k: 'Infrared room', t: 'Heated Mat Flex under the red light. The infrared panels warm you, not the air.', d: '1:02', poster: '/img/bali-02-infrared.webp', video: '/video/bali-02-infrared.mp4' },
  { k: 'Reformer', t: 'Dynamic Reformer for every level. A coach guides you every step.', d: '1:07', poster: '/img/bali-03-reformer.webp', video: '/video/bali-03-reformer.mp4' },
  { k: 'Your people', t: 'No need to know anything or look a certain way. Every age, every body, every level.', d: '1:11', poster: '/img/bali-04-your-people.webp', video: '/video/bali-04-your-people.mp4' },
  { k: 'Café', t: 'Grab a coffee before class, or stay a while after.', d: '0:12', poster: '/img/bali-05-cafe-9x16.webp', video: '/video/cafe.mp4', cafe: true },
];

export const classes = [
  {
    id: 'infrared', filter: 'Infrared', name: 'Heated Mat Flex', img: '/img/tour-heat.webp', pos: '55% 40%',
    alt: 'A member lifting dumbbells under the red infrared light',
    line: 'Our signature Mat Flex in a gently infrared heated room, about 28–32°C. A proper sweat, without the harsh heat.',
    facts: ['About 28–32°C, all levels', 'Bring water and a towel (a must)', 'Not suitable during pregnancy'],
    price: '250K',
  },
  {
    id: 'reformer', filter: 'Reformer', name: 'Reformer', img: '/img/cls-reformer.webp', pos: '50% 45%',
    alt: 'Members on reformers in the reformer studio',
    line: 'Springs, straps and control. Entry, Essence, Elevate and Energise, from Level 1 to Level 3.',
    ladder: [['Entry', 'Start here'], ['Essence', 'Level 1'], ['Elevate', 'Level 2'], ['Energise', 'Level 3']],
    facts: ['Grip socks are a must'],
    price: '325K',
  },
  {
    id: 'barre', filter: 'Barre', name: 'Barre Fit', img: '/img/cls-barre.webp', pos: '45% 50%',
    alt: 'A Barre Fit class squatting with pink balls',
    line: 'Barre-inspired Pilates. Small moves, big burn.',
    facts: ['All levels', 'No dance experience needed', 'Small pulses, holds and lots of reps'],
    price: '250K',
  },
  {
    id: 'mat', filter: 'Mat', name: 'Mat Flex', img: '/img/cls-mat.webp', pos: '50% 50%',
    alt: 'A Mat Flex class in the daylight mat room',
    line: 'Contemporary Mat Pilates with hand weights, balls and bands. Stronger, longer, more mobile.',
    facts: ['All levels, in natural daylight', 'Hand weights, balls and bands', 'Everything is at the studio'],
    price: '250K',
  },
];

// Class finder (verbatim quiz data from the source)
export const quiz = [
  { q: 'Have you done Pilates before?', o: [['Never', 'new'], ['A few times', 'some'], ["I'm hooked", 'pro']] },
  { q: 'What do you want most?', o: [['Get stronger', 'strong', 'core, glutes, posture'], ['Sweat it out', 'sweat', 'heat and energy'], ['Switch off', 'calm', 'slow and deep'], ['Have fun', 'fun', 'music and people']] },
];
export const quizResults = {
  entry: ['Reformer Entry', 'Your coach sets your springs and walks you through every move. Slow, coached and precise.', 'reformer'],
  essence: ['Reformer Essence', 'Full body on the reformer, coached step by step. A strong place to start building strength.', 'reformer'],
  elevate: ['Reformer Elevate', "Core and glutes at intermediate pace. You'll feel it tomorrow.", 'reformer'],
  energise: ['Reformer Energise', 'Our level 3 reformer class, for when you know your way around the reformer. You get stronger and sweat it out.', 'reformer'],
  ir: ['Heated Mat Flex', 'Infrared heat at about 28–32°C, deep work, a real sweat. Bring water and a towel.', 'infrared'],
  irCalm: ['Heated Mat Flex', 'Warm muscles, slow breath, a gentle heat that lets you stretch deeper.', 'infrared'],
  barre: ['Barre Fit', 'Barre-inspired Pilates. Curated playlist, small moves, a big shake. All levels.', 'barre'],
};
export const quizPick = {
  strong: { new: 'essence', some: 'elevate', pro: 'energise' },
  sweat: { new: 'ir', some: 'barre', pro: 'energise' },
  calm: { new: 'entry', some: 'irCalm', pro: 'barre' },
  fun: { new: 'barre', some: 'barre', pro: 'energise' },
};

export const steps = [
  ['Grab the intro offer', 'Any 3 classes in 7 days for IDR 650K, or book a drop-in to try a class first.'],
  ['Book in the app', 'Reformer, Mat Flex, Barre or Heated Mat Flex, booked in the Momence app. Classes fill fast, so book a week ahead.'],
  ['Arrive 5–10 min early', "Grip socks for Reformer and a towel for heated classes (both a must). Water for every class. We'll show you the reformer and set you up."],
  ['Three classes, seven days', 'Mix any group classes you like. The 7 days start from the date of purchase.'],
  ['Make it free', 'Sign up for a monthly membership within the 7 days and your intro offer is free.'],
];

export const infraredRows = [
  ['How it heats', 'Radiant infrared warms you directly, like the sun on your skin.', 'Conventional heating raises the temperature of the air.'],
  ['The room', 'About 28–32°C. Warm, comfortable, even through the studio.', 'Often much hotter, with intense heat in the air.'],
  ['How it feels', 'Your body feels ready to move, so stretches go deeper.', 'Hot air can feel heavy before the class even starts.'],
  ['The class', 'Full-body Mat Flex with hand weights: strength, stability, control and flexibility.', 'The heat is the main event.'],
];

const M = 'https://momence.com/';
export const checkout = {
  intro: { title: 'Intro offer, any 3 classes', url: M + 'The-Collective-Club/membership/INTRO-OFFER-NEW-MEMBERS-any-3-classes/523224' },
  gift: { title: 'Gift card', url: M + 'The-Collective-Club/gift-card-checkout/91272' },
};

export const credits = [
  {
    tab: 'Infrared, Mat and Barre',
    rows: [
      { n: '1 class', price: '250K', note: 'Valid 30 days', url: M + 'm/523225' },
      { n: '5 classes', price: '1.1M', note: '220K a class, 30 days', url: M + 'm/517090' },
      { n: '10 classes', price: '1.95M', note: '195K a class, 60 days', url: M + 'm/523228', best: true },
    ],
  },
  {
    tab: 'Reformer',
    rows: [
      { n: '1 class', price: '325K', note: 'Valid 30 days', url: M + 'm/523226' },
      { n: '5 classes', price: '1.5M', note: '300K a class, 30 days', url: M + 'm/523227' },
      { n: '10 classes', price: '2.6M', note: '260K a class, 60 days', url: M + 'm/523229', best: true },
    ],
  },
  {
    tab: 'Mix and private',
    rows: [
      { n: '5 Reformer + 5 Mat', price: '2.4M', note: '10 classes, 60 days', book: true },
      { n: 'Private 1-1, Reformer', price: '1M', note: 'Valid 30 days', url: M + 'm/549994' },
      { n: 'Private 1-1, Mat', price: '800K', note: 'Valid 30 days', url: M + 'm/549998' },
    ],
  },
];

export const unlimited = {
  '1m': { url: M + 'm/618574', name: '1 month unlimited', price: '3.3M', per: '110K a class if you come every day', valid: 'Valid 30 days from activation' },
  '3m': { url: M + 'm/618576', name: '3 months unlimited', price: '9M', per: '100K a class if you come every day', valid: 'Valid 90 days from activation' },
};

export const terms = 'Single classes and 5 class packs are valid 30 days, 10 class packs 60 days, the intro offer 7 days, all from the date of purchase. Unlimited memberships run 30 or 90 days from activation. Cancel at least 12 hours before class: members pay Rp100,000 for a late cancellation and Rp150,000 for a no-show; on packs the credit comes off. No pauses, freezes or extensions. All purchases are final, no refunds or transfers. Prices in IDR, tax and service included. T&Cs apply.';

export const appBullets = [
  'Book and cancel classes',
  'Join waitlists and get a ping when a spot opens',
  'Buy passes and manage your membership',
  'Your classes this week, at a glance',
];

export const faq = [
  ['Starting', "I'm new to Pilates. Where do I start?", 'Welcome! Mat Flex or Barre Fit are a great first class. New to Reformer? Start with Reformer Entry. Come 5 minutes early so an instructor can show you the reformer and equipment.'],
  ['Starting', 'How do I start?', 'Start with the intro offer: any 3 Mat or Reformer group classes in 7 days for IDR 650K (new members only). Sign up for a monthly membership within the 7 days and your intro is free.'],
  ['Starting', 'What do I need to bring?', 'A water bottle, Pilates grip socks (a must for Reformer) and a towel for heated classes (a must for infrared). Socks and towels are for sale at the studio, and towels can be rented. And good vibes.'],
  ['Classes', 'What is infrared heated Pilates?', 'Our signature Mat Flex class in a gently infrared-heated studio. Infrared panels use radiant heat instead of heating the air, so the room sits at about 28 to 32°C. You warm up and sweat without the harsh heat of traditional hot Pilates.'],
  ['Classes', 'What if I am pregnant?', 'Congratulations, mama to be! Please get clearance from your doctor or OB/GYN before joining. Our instructors will modify exercises for you, but group classes are at your own risk. Infrared heated classes are not suitable during pregnancy.'],
  ['Classes', 'What if I have an injury?', 'Get clearance from your doctor or physio first, and tell your instructor before class so they can give you modifications. For the best results, book a private 1-1 session.'],
  ['Classes', "What if I'm late to class?", "Please arrive 5 to 10 minutes before class. Classes start on time and late arrivals can't join, so everyone gets an uninterrupted class."],
  ['Membership', 'What is the cancellation policy?', 'Cancel at least 12 hours before class. Members: late cancellations are Rp100,000 and no-shows Rp150,000. Packages and single classes: the class credit comes off your account.'],
  ['Membership', 'Do packages expire?', 'Yes. Single class: 30 days. Intro offer: 7 days. 5-class pack: 30 days. 10-class pack: 60 days. Unlimited memberships: 30 or 90 days. All from the date of purchase, no pauses or extensions.'],
  ['Membership', 'Can I transfer or refund credits?', 'No. All purchases are final. Credits, packages and memberships can\'t be refunded, transferred or shared. All prices are in IDR and include tax and service.'],
  ['Visiting', 'Do you accept drop-ins?', "Yes, but we can't promise a spot. Book in the Momence app to secure your place. Classes fill up fast, so book about a week ahead (you can book up to 4 weeks ahead)."],
  ['Visiting', 'How does the waitlist work?', "Join the waitlist in the Momence app. If a spot opens, you're added to the class automatically and get an app notification and email."],
  ['Visiting', 'Is TCC the same as The Collective Club?', 'Yes. TCC is short for The Collective Club, a boutique Pilates studio at 36 Jl. Made Lebah, Peliatan, Ubud, Bali. TCC Bali is the flagship studio.'],
];
