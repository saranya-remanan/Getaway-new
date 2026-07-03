/* ── Getaway destination data ─────────────────────────────────────────── */
const HQ   = '?w=1200&q=90&auto=format&fit=crop';
const CARD = '?w=900&q=90&auto=format&fit=crop';
const Q    = CARD;

window.DESTINATIONS = {

  /* ── KANNUR / THEYYAM ─────────────────────────────────────────────── */
  kannur: {
    id: 'kannur',
    bannerImg: 'Kannur-optimized.png',
    heroVideo: 'kannur-hero.mp4',
    bannerObjPos: 'center center',
    pill: { text: 'Ideal for 2 Days trip' },
    dateRange: 'Oct – Feb (Best Season)',
    titleLines: ['Experience the', 'Malabar coast at Kannur'],
    location: 'Kannur, Kerala',
    travelTime: '8 hrs',
    weather: '26-28°C',
    description: 'Kannur sits on the Malabar coast where Marco Polo once called it the "Great Emporium of Spice Trade." Today it\'s a place of ancient sea forts, India\'s longest drive-in beach, handloom villages and — if you time it right — the most spectacular ritual art on earth.',
    tags: 'Culture . Coastal . Heritage',
    thingsToKnow: [
      'Muzhappilangad is India\'s longest drive-in beach at 4 km — go at dawn or dusk for the best light and fewest crowds',
      'St. Angelo Fort offers panoramic sea views from its ramparts — arrive at sunset for an unmissable golden hour over the Arabian Sea',
      'Theyyam season runs October to May — check local temple calendars to catch a live performance, free and open to everyone'
    ],
    knownFor: {
      heading: '"Kannur"', subheading: 'known for', squiggleW: '89px',
      items: [
        { img: 'theyyam_banner.png', objPos: 'left center', label: 'Theyyam', ytId: 'BeczZlAnnQM' },
        { img: 'https://images.unsplash.com/photo-1713502359486-d3611d924f61'+Q, label: 'Muzhuppilangad beach', ytId: 'hweTJNEWzoM' },
        { img: 'https://images.unsplash.com/photo-1752673508949-f4aeeaef75f0'+Q, label: 'Thalasseri Biriyani', ytQ: 'Thalasseri+Biryani+Kerala' },
        { img: 'https://images.unsplash.com/photo-1714645818805-da5adaca356a'+Q, label: 'Parassinikadavu Temple', ytQ: 'Parassinikadavu+Muthappan+Theyyam+Kannur' }
      ]
    },
    planTitle: 'Plan your', planSub: 'Kannur days', planSqW: '67px',
    hotels: {
      subtitle: 'Stay at Kannur (Ernakulam)',
      items: [
        { name: 'KBC Green Park Hotel', area: 'Resort · Chalad', dist: '5.3 km from city centre', origPrice: '₹4200', price: '₹3200', img: 'https://images.unsplash.com/photo-1701421016474-09b19faa9f77'+CARD, rating: '4.4', reviews: '1841' },
        { name: 'Krishna Beach Resort', area: 'Resort · Chalad', dist: '5.3 km from city centre', origPrice: '₹4200', price: '₹3200', img: 'https://images.unsplash.com/photo-1724947052687-e580b3010aad'+CARD, rating: '4.4', reviews: '1841', badge: '20% off' },
        { name: 'Beach Princess Hotel', area: 'Resort · Thalassery', dist: '3.1 km from city centre', origPrice: '₹3800', price: '₹2800', img: 'https://images.unsplash.com/photo-1701421016474-09b19faa9f77'+Q, rating: '4.2', reviews: '762' },
        { name: 'Ayesha Beach Resort', area: 'Resort · Payyambalam', dist: '1.8 km from city centre', origPrice: '₹4500', price: '₹3500', img: 'https://images.unsplash.com/photo-1724947052687-e580b3010aad'+Q, rating: '4.3', reviews: '541' },
        { name: 'The Kannur Beach Hotel', area: 'Hotel · Beach Road', dist: '0.5 km from city centre', origPrice: '₹5200', price: '₹4200', img: 'https://images.unsplash.com/photo-1720975658882-54ccac0b8c9f'+Q, rating: '4.5', reviews: '328' }
      ]
    },
    buses: {
      route: 'Bangalore ↔ Kannur',
      items: [
        { dep: '20:15', arr: '09:00', dur: '7h 30m', seats: '11', price: '₹450', operator: 'Green Line Travels and H..', busType: 'Volvo multi axle A/C sleeper (2+1)', rating: '4.4', reviews: '1841' },
        { dep: '20:15', arr: '09:00', dur: '7h 30m', seats: '11', price: '₹450', operator: 'Green Line Travels and H..', busType: 'Volvo multi axle A/C sleeper (2+1)', rating: '4.4', reviews: '1841' },
        { dep: '20:30', arr: '10:00', dur: '7h 30m', seats: '14', price: '₹480', operator: 'SRS Travels', busType: 'Volvo multi axle A/C sleeper (2+1)', rating: '4.2', reviews: '986' },
        { dep: '21:00', arr: '09:30', dur: '7h 30m', seats: '9', price: '₹520', operator: 'VRL Travels', busType: 'Volvo multi axle A/C sleeper (2+1)', rating: '4.2', reviews: '986' },
        { dep: '22:00', arr: '11:00', dur: '7h 30m', seats: '18', price: '₹390', operator: 'KPN Travels', busType: 'Volvo multi axle A/C sleeper (2+1)', rating: '4.2', reviews: '986' }
      ]
    },
    foods: {
      heading: 'Authentic tastes of Kannur',
      items: [
        { num: '1', label: 'Chicken Biryani', img: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a'+Q, ytQ: 'Chicken+Biryani+recipe' },
        { num: '2', label: 'Mint Lime Iced Tea', img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc'+Q, ytQ: 'Mint+Lime+Iced+Tea+recipe' },
        { num: '3', label: 'Steamed Mussels', img: 'https://images.unsplash.com/photo-1710775694428-5f6e66ae6a4c'+Q, ytQ: 'Steamed+Mussels+recipe' },
        { num: '4', label: 'Idiyappam & Stew', img: 'https://images.unsplash.com/photo-1620894592665-c68bdefed3fd'+Q, ytQ: 'Idiyappam+Vegetable+Stew+Kerala' },
        { num: '5', label: 'Mango Achar', img: 'https://images.unsplash.com/photo-1664791461482-79f5deee490f'+Q, ytQ: 'Mango+Achar+pickle+recipe' }
      ]
    },
    places: {
      heading: 'Things to do & see',
      subtitle: 'Kannur has more than you think',
      items: [
        { tag: 'Beach Escape', name: 'Muzhappilangad Drive In Beach', desc: "Kerala's only drive-in beach", img: 'https://images.unsplash.com/photo-1713502359486-d3611d924f61'+Q, ytId: 'hweTJNEWzoM' },
        { tag: 'Scenic Drives', name: 'Palakkayam Thattu', desc: 'Amazing view at 3,500ft above sea level.', img: 'https://images.unsplash.com/photo-1777532996402-9f6104b73d7e'+CARD, ytQ: 'Palakkayam+Thattu+Kannur' },
        { tag: 'Heritage', name: 'Fort St. Angelo', desc: '500-year-old Portuguese sea fort', img: 'https://images.unsplash.com/photo-1647668747141-4c1505825332'+Q, ytId: 'h7rXe6MmPkQ' },
        { tag: 'Wildlife', name: 'Parassinikadavu', desc: 'Famous snake park & Muthappan temple', img: 'https://images.unsplash.com/photo-1660994116172-28efd88bd6b5'+Q, ytQ: 'Parassinikadavu+Kannur' },
        { tag: 'Culture', name: 'Arakkal Museum', desc: 'Only Muslim royal family in Kerala', img: 'https://images.unsplash.com/photo-1652960245376-17eb4a87f98b'+Q, ytQ: 'Arakkal+Museum+Kannur' }
      ]
    }
  },

  /* ── FORT KOCHI / BIENNALE ────────────────────────────────────────── */
  kochi: {
    id: 'kochi',
    bannerImg: 'Kochi-optimized.webp',
    heroVideo: 'kochi-hero.mp4',
    bannerObjPos: 'center center',
    pill: { text: 'Ideal for 3 Days trip' },
    dateRange: 'Oct – Feb (Best Season)',
    titleLines: ['Experience the', 'colonial harbour of Fort Kochi'],
    location: 'Fort Kochi, Kerala',
    travelTime: '12 hrs',
    weather: '28-32°C',
    description: 'Fort Kochi wears its 500-year history lightly — Portuguese churches, Dutch palaces, Jewish synagogues and Chinese fishing nets all share the same cobbled streets. Walk the lanes at dawn, watch fishermen haul their catch, and let the sea breeze do the rest.',
    tags: 'Coastal . Heritage . Culture',
    thingsToKnow: [
      'Chinese Fishing Nets are most magical at sunrise — arrive before 7am when fishermen are working and the golden light hits the water',
      'Fort Kochi is best explored on foot or by rented bicycle — most heritage lanes are too narrow for cars',
      'St. Francis Church (built 1503) is India\'s oldest European church — Vasco da Gama was briefly buried here'
    ],
    knownFor: {
      heading: '"Fort Kochi"', subheading: 'known for', squiggleW: '105px',
      items: [
        { img: 'Kochi-optimized.webp', label: 'Chinese Fishing Nets', ytQ: 'Chinese+Fishing+Nets+Fort+Kochi' },
        { img: 'https://images.unsplash.com/photo-1652960245376-17eb4a87f98b'+CARD, label: 'Mattancherry', ytQ: 'Mattancherry+Jew+Town+Kochi+spice' },
        { img: 'https://images.unsplash.com/photo-1543198926-22fea2a870dd'+Q, label: 'Kathakali', ytQ: 'Kathakali+performance+Kerala' },
        { img: 'https://images.unsplash.com/photo-1571980844080-5568fbce49f7'+Q, label: 'Heritage Walks', ytQ: 'Fort+Kochi+heritage+walk' }
      ]
    },
    planTitle: 'Plan your', planSub: 'Fort Kochi days', planSqW: '90px',
    hotels: {
      subtitle: 'Stay at Fort Kochi',
      items: [
        { name: 'Brunton Boatyard Hotel', area: 'Heritage · Fort Kochi', dist: '0.3 km from Fishing Nets', origPrice: '₹8500', price: '₹6800', img: 'https://images.unsplash.com/photo-1701421016474-09b19faa9f77'+Q, rating: '4.8', reviews: '2341' },
        { name: 'Malabar House', area: 'Boutique · Fort Kochi', dist: '0.5 km from Mattancherry Palace', origPrice: '₹7200', price: '₹5400', img: 'https://images.unsplash.com/photo-1724947052687-e580b3010aad'+Q, rating: '4.7', reviews: '1652', badge: '25% off' },
        { name: 'CGH Earth Spice Village', area: 'Eco Resort · Kumbalangi', dist: '8 km from Fort Kochi', origPrice: '₹9000', price: '₹7200', img: 'https://images.unsplash.com/photo-1720975658882-54ccac0b8c9f'+Q, rating: '4.9', reviews: '891' },
        { name: 'Old Harbour Hotel', area: 'Heritage · Fort Kochi', dist: '0.2 km from Chinese Nets', origPrice: '₹6500', price: '₹4800', img: 'https://images.unsplash.com/photo-1724947052687-e580b3010aad'+Q, rating: '4.6', reviews: '1124' },
        { name: 'Forte Kochi', area: 'Boutique · Fort Kochi', dist: '0.4 km from Dutch Palace', origPrice: '₹5800', price: '₹4200', img: 'https://images.unsplash.com/photo-1701421016474-09b19faa9f77'+Q, rating: '4.5', reviews: '763' }
      ]
    },
    buses: {
      route: 'Bangalore ↔ Fort Kochi',
      items: [
        { dep: '19:00', arr: '07:30', dur: '12h 30m', seats: '8', price: '₹750', operator: 'KSRTC Airavat Club Class', busType: 'Volvo multi axle A/C sleeper (2+1)', rating: '4.3', reviews: '3241' },
        { dep: '19:30', arr: '08:00', dur: '12h 30m', seats: '12', price: '₹680', operator: 'Orange Tours Travels', busType: 'Volvo A/C sleeper (2+1)', rating: '4.1', reviews: '1876' },
        { dep: '20:00', arr: '09:00', dur: '13h 00m', seats: '6', price: '₹820', operator: 'RedBus Premium', busType: 'Volvo multi axle A/C sleeper (2+1)', rating: '4.4', reviews: '987' },
        { dep: '20:30', arr: '09:30', dur: '13h 00m', seats: '15', price: '₹620', operator: 'VRL Travels', busType: 'Volvo A/C sleeper (2+1)', rating: '4.2', reviews: '2134' },
        { dep: '21:00', arr: '10:00', dur: '13h 00m', seats: '11', price: '₹590', operator: 'KPN Travels', busType: 'Volvo A/C sleeper (2+1)', rating: '4.0', reviews: '1543' }
      ]
    },
    foods: {
      heading: 'Must try foods in "Fort Kochi"',
      items: [
        { num: '1', label: 'Grilled Fish', img: 'https://images.unsplash.com/photo-1673436977947-0787164a9abc'+Q, ytQ: 'Grilled+Whole+Fish+recipe' },
        { num: '2', label: 'South Indian Thali', img: 'https://images.unsplash.com/photo-1742281257687-092746ad6021'+Q, ytQ: 'South+Indian+Thali+meals' },
        { num: '3', label: 'Idiyappam & Stew', img: 'https://images.unsplash.com/photo-1620894592665-c68bdefed3fd'+Q, ytQ: 'Idiyappam+Vegetable+Stew+Kerala' },
        { num: '4', label: 'Prawns in Red Sauce', img: 'https://images.unsplash.com/photo-1761545832792-535fafbad368'+Q, ytQ: 'Prawns+red+sauce+recipe' },
        { num: '5', label: 'North Indian Thali', img: 'https://images.unsplash.com/photo-1567337710282-00832b415979'+Q, ytQ: 'North+Indian+Thali+meals' }
      ]
    },
    places: {
      heading: 'Places to visit "Fort Kochi"',
      subtitle: 'Heritage, art & backwaters',
      items: [
        { tag: 'Heritage', name: 'Chinese Fishing Nets', desc: 'Iconic 600-year-old cantilever fishing nets at sunset', img: 'Kochi-optimized.webp', ytQ: 'Chinese+Fishing+Nets+Kochi' },
        { tag: 'Heritage', name: 'Jew Town & Synagogue', desc: 'Oldest functioning synagogue in the Commonwealth, surrounded by spice traders', img: 'https://images.unsplash.com/photo-1647668747141-4c1505825332'+Q, ytQ: 'Jew+Town+Mattancherry+Kochi+synagogue' },
        { tag: 'Heritage', name: 'Dutch Palace', desc: 'Mattancherry Palace with Kerala murals', img: 'https://images.unsplash.com/photo-1652960245376-17eb4a87f98b'+Q, ytQ: 'Dutch+Palace+Mattancherry+Kochi' },
        { tag: 'Culture', name: 'Jewish Synagogue', desc: 'Oldest active synagogue in Commonwealth', img: 'https://images.unsplash.com/photo-1647668747141-4c1505825332'+Q, ytQ: 'Jewish+Synagogue+Kochi' },
        { tag: 'Scenic', name: 'Marine Drive', desc: 'Promenade with backwater views at dusk', img: 'https://images.unsplash.com/photo-1645680149311-5a00ae5a2b2a'+Q, ytQ: 'Marine+Drive+Kochi' }
      ]
    }
  },

  /* ── COORG ───────────────────────────────────────────────────────── */
  coorg: {
    id: 'coorg',
    bannerImg: 'Coorg-optimized.webp',
    heroVideo: 'coorg-hero.mp4',
    bannerObjPos: 'center center',
    pill: { text: 'Ideal for 3 Days trip' },
    dateRange: 'Nov – Feb (Best Season)',
    titleLines: ['Experience the', 'coffee hills of Coorg'],
    location: 'Kodagu, Karnataka',
    travelTime: '6 hrs',
    weather: '15-28°C',
    description: 'Coorg (Kodagu) rises in the misty Western Ghats — rolling coffee estates, spice-scented air, and Abbey Falls cutting through monsoon green. Walk plantation trails at dawn, taste freshly brewed arabica at a Kodava homestay, and breathe in the cool mountain quiet that makes every hill-station break feel unhurried.',
    tags: 'Nature . Coffee . Trekking',
    thingsToKnow: [
      'Coffee picking season (Nov–Feb) is when estates open for free guided walks — book in advance',
      'Coorg is home to India\'s largest Tibetan settlement at Bylakuppe — the golden temple is unmissable',
      'The Kodava people are a warrior clan — homestays here offer the most authentic cultural experience'
    ],
    knownFor: {
      heading: '"Coorg"', subheading: 'known for', squiggleW: '67px',
      items: [
        { img: 'Coorg-optimized.webp', label: 'Coffee Estates', ytQ: 'Coorg+coffee+plantation+Karnataka' },
        { img: 'https://images.unsplash.com/photo-1655128629694-3f94cc94b544'+Q, label: 'Abbey Falls', ytQ: 'Abbey+Falls+Coorg+Karnataka' },
        { img: 'https://images.unsplash.com/photo-1652960245376-17eb4a87f98b'+Q, label: 'Namdroling Monastery', ytQ: 'Namdroling+Golden+Temple+Coorg' },
        { img: 'https://images.unsplash.com/photo-1571980844080-5568fbce49f7'+Q, label: "Raja's Seat", ytQ: 'Rajas+Seat+Coorg+sunset' }
      ]
    },
    planTitle: 'Plan your', planSub: 'Coorg days', planSqW: '67px',
    hotels: {
      subtitle: 'Stay at Coorg (Madikeri)',
      items: [
        { name: 'Coorg Wilderness Resort', area: 'Jungle Resort · Siddapura', dist: '12 km from Madikeri', origPrice: '₹7500', price: '₹5800', img: 'https://images.unsplash.com/photo-1701421016474-09b19faa9f77'+Q, rating: '4.7', reviews: '1342' },
        { name: 'Misty Woods Resort', area: 'Boutique · Galibeedu', dist: '8 km from Abbey Falls', origPrice: '₹6200', price: '₹4600', img: 'https://images.unsplash.com/photo-1720975658882-54ccac0b8c9f'+Q, rating: '4.5', reviews: '987', badge: '20% off' },
        { name: 'Orange County Resort', area: 'Eco Resort · Siddapur', dist: '15 km from Madikeri', origPrice: '₹12000', price: '₹9500', img: 'https://images.unsplash.com/photo-1724947052687-e580b3010aad'+Q, rating: '4.9', reviews: '2187' },
        { name: 'The Tamara Coorg', area: 'Luxury · Yavakapadi', dist: '18 km from Madikeri', origPrice: '₹15000', price: '₹11200', img: 'https://images.unsplash.com/photo-1724947052687-e580b3010aad'+Q, rating: '4.8', reviews: '654' },
        { name: 'Bison River Resort', area: 'Nature Resort · Virajpet', dist: '20 km from Madikeri', origPrice: '₹5500', price: '₹4000', img: 'https://images.unsplash.com/photo-1701421016474-09b19faa9f77'+Q, rating: '4.4', reviews: '432' }
      ]
    },
    buses: {
      route: 'Bangalore ↔ Madikeri',
      items: [
        { dep: '21:00', arr: '05:30', dur: '6h 30m', seats: '14', price: '₹420', operator: 'KSRTC Rajahamsa', busType: 'A/C Sleeper (2+1)', rating: '4.3', reviews: '2876' },
        { dep: '21:30', arr: '06:00', dur: '6h 30m', seats: '9', price: '₹380', operator: 'SRS Travels', busType: 'A/C Sleeper (2+1)', rating: '4.1', reviews: '1543' },
        { dep: '22:00', arr: '06:30', dur: '6h 30m', seats: '16', price: '₹350', operator: 'VRL Travels', busType: 'A/C Semi-sleeper', rating: '4.0', reviews: '987' },
        { dep: '22:30', arr: '07:00', dur: '6h 30m', seats: '8', price: '₹460', operator: 'Kallada Travels', busType: 'Volvo A/C Sleeper', rating: '4.4', reviews: '1234' },
        { dep: '23:00', arr: '07:30', dur: '6h 30m', seats: '12', price: '₹320', operator: 'KPN Travels', busType: 'A/C Semi-sleeper', rating: '3.9', reviews: '876' }
      ]
    },
    foods: {
      heading: 'Must try foods in "Coorg"',
      items: [
        { num: '1', label: 'Roast Pork', img: 'https://images.unsplash.com/photo-1762305193665-4334391da15f'+Q, ytQ: 'Roast+Pork+recipe' },
        { num: '2', label: 'Pour-over Coffee', img: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31'+Q, ytQ: 'Pour+over+Coffee+brewing' },
        { num: '3', label: 'Shrimp Gumbo', img: 'https://images.unsplash.com/photo-1559847844-5315695dadae'+Q, ytQ: 'Shrimp+Gumbo+recipe' },
        { num: '4', label: 'Butter Chicken', img: 'https://images.unsplash.com/photo-1606471191009-63994c53433b'+Q, ytQ: 'Butter+Chicken+recipe' },
        { num: '5', label: 'Old Fashioned', img: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187'+Q, ytQ: 'Old+Fashioned+cocktail+recipe' }
      ]
    },
    places: {
      heading: 'Places to visit "Coorg"',
      subtitle: 'Waterfalls, forests & tea',
      items: [
        { tag: 'Waterfall', name: 'Abbey Falls', desc: 'Spectacular 70ft waterfall in coffee forest', img: 'https://images.unsplash.com/photo-1655128629694-3f94cc94b544'+Q, ytQ: 'Abbey+Falls+Coorg' },
        { tag: 'Viewpoint', name: "Raja's Seat", desc: 'Sunset viewpoint with valley panorama', img: 'Coorg-optimized.webp', ytQ: 'Rajas+Seat+Coorg+viewpoint' },
        { tag: 'Monastery', name: 'Namdroling Monastery', desc: 'Golden Temple of the Tibetan settlement', img: 'https://images.unsplash.com/photo-1652960245376-17eb4a87f98b'+Q, ytQ: 'Namdroling+Monastery+Coorg' },
        { tag: 'Wildlife', name: 'Dubare Elephant Camp', desc: 'Interact with trained elephants at sunrise', img: 'https://images.unsplash.com/photo-1647668747141-4c1505825332'+Q, ytQ: 'Dubare+Elephant+Camp+Coorg' },
        { tag: 'Trekking', name: 'Iruppu Falls', desc: '170ft waterfall with Brahmagiri trek', img: 'https://images.unsplash.com/photo-1713502359486-d3611d924f61'+Q, ytQ: 'Iruppu+Falls+Coorg+trek' }
      ]
    }
  },

  /* ── COIMBATORE / MANCHESTER OF SOUTH INDIA ─────────────────────── */
  coimbatore: {
    id: 'coimbatore',
    bannerImg: 'https://hblimg.mmtcdn.com/content/hubble/img/coimbatore/mmt/destination/m_Coimbatore_l_776_1163.jpg',
    gallery: [
      'https://hblimg.mmtcdn.com/content/hubble/img/destimgjun2022/mmt/activities/m_Coimbatore_l_671_1342.jpg',
      'https://hblimg.mmtcdn.com/content/hubble/img/destimgjun2022/mmt/activities/m_Coimbatore_shutterstock_3_l_926_1387.jpg',
      'https://hblimg.mmtcdn.com/content/hubble/img/Dest_img/mmt/activities/m_Coimbatore_destination_image_2025jan_1_l_768_1365.jpg'
    ],
    heroVideo: null,
    bannerObjPos: 'center center',
    pill: { text: 'Ideal for 2 Days trip' },
    dateRange: 'Oct – Mar (Best Season)',
    titleLines: ['Experience the', 'Manchester of South India'],
    location: 'Coimbatore, Tamil Nadu',
    travelTime: '7 hrs 30 mins',
    weather: '22–31°C',
    description: 'Coimbatore, or Kovai, is Tamil Nadu\'s second-largest city, situated on the Noyyal River and bordered by the picturesque Western Ghats. Home to Adiyogi, the world\'s largest bust sculpture, Marudhamalai Hill Temple, and the sweetest waterfalls at Siruvani — the city blends spiritual grandeur with lush nature.',
    tags: 'Spiritual . Nature . Heritage',
    thingsToKnow: [
      'The Adiyogi Shiva statue at Isha Yoga Center is best experienced at dawn — arrive before 6am when morning programmes begin and the golden light illuminates the face',
      'Siruvani Waterfalls and dam water are renowned for being among the sweetest tasting water in the world — carry a bottle to fill up',
      'Coimbatore is India\'s textile capital — Gandhipuram and Ukkadam markets stock high-quality Kovai cotton at manufacturer\'s prices, far cheaper than retail'
    ],
    knownFor: {
      heading: '"Coimbatore"', subheading: 'known for', squiggleW: '113px',
      items: [
        { img: 'https://hblimg.mmtcdn.com/content/hubble/img/coimbatore/mmt/destination/m_Coimbatore_l_776_1163.jpg', label: 'Adiyogi Shiva Statue', ytQ: 'Adiyogi+Shiva+Statue+Coimbatore+Isha' },
        { img: 'https://hblimg.mmtcdn.com/content/hubble/img/destimgjun2022/mmt/activities/m_Coimbatore_shutterstock_3_l_926_1387.jpg', label: 'Marudhamalai Temple', ytQ: 'Marudhamalai+Temple+Coimbatore' },
        { img: 'https://hblimg.mmtcdn.com/content/hubble/img/Dest_img/mmt/activities/m_Coimbatore_destination_image_2025jan_1_l_768_1365.jpg', label: 'Siruvani Waterfalls', ytQ: 'Siruvani+Waterfalls+Coimbatore' },
        { img: 'https://hblimg.mmtcdn.com/content/hubble/img/destimgjun2022/mmt/activities/m_Coimbatore_l_671_1342.jpg', label: 'Kovai Cotton Sarees', ytQ: 'Kovai+Cotton+Sarees+Coimbatore+textile' }
      ]
    },
    planTitle: 'Plan your', planSub: 'Coimbatore days', planSqW: '113px',
    hotels: {
      subtitle: 'Stay at Coimbatore',
      items: [
        { name: 'Vivanta Coimbatore', area: 'Luxury · Avinashi Road', dist: '8 km from Adiyogi', origPrice: '₹8500', price: '₹6800', img: 'https://images.unsplash.com/photo-1701421016474-09b19faa9f77'+Q, rating: '4.8', reviews: '1876' },
        { name: 'Le Meridien Coimbatore', area: 'Business · Avinashi Road', dist: '10 km from Marudhamalai', origPrice: '₹7200', price: '₹5600', img: 'https://images.unsplash.com/photo-1724947052687-e580b3010aad'+Q, rating: '4.6', reviews: '2341', badge: '22% off' },
        { name: 'Hotel Residency Towers', area: 'Classic · Race Course', dist: '3 km from Railway Station', origPrice: '₹5500', price: '₹4200', img: 'https://images.unsplash.com/photo-1720975658882-54ccac0b8c9f'+Q, rating: '4.4', reviews: '3102' },
        { name: 'Heritage Inn', area: 'Boutique · Sidhapudur', dist: '2 km from city centre', origPrice: '₹4200', price: '₹3200', img: 'https://images.unsplash.com/photo-1701421016474-09b19faa9f77'+Q, rating: '4.3', reviews: '1543' },
        { name: 'Hotel Royal Mist', area: 'Budget · Gandhipuram', dist: '1 km from Bus Stand', origPrice: '₹3000', price: '₹2200', img: 'https://images.unsplash.com/photo-1724947052687-e580b3010aad'+Q, rating: '4.1', reviews: '876' }
      ]
    },
    buses: {
      route: 'Bangalore ↔ Coimbatore',
      items: [
        { dep: '21:30', arr: '05:00', dur: '7h 30m', seats: '12', price: '₹409', operator: 'KSRTC Airavat Club Class', busType: 'Volvo multi axle A/C sleeper (2+1)', rating: '4.4', reviews: '6214' },
        { dep: '22:00', arr: '05:30', dur: '7h 30m', seats: '8', price: '₹450', operator: 'KPN Travels', busType: 'Volvo A/C sleeper (2+1)', rating: '4.3', reviews: '4832' },
        { dep: '22:30', arr: '06:00', dur: '7h 30m', seats: '16', price: '₹480', operator: 'SRS Travels', busType: 'Volvo multi axle A/C sleeper (2+1)', rating: '4.2', reviews: '3187' },
        { dep: '23:00', arr: '06:30', dur: '7h 30m', seats: '6', price: '₹520', operator: 'VRL Travels', busType: 'Volvo A/C sleeper (2+1)', rating: '4.1', reviews: '2341' },
        { dep: '21:00', arr: '04:45', dur: '7h 45m', seats: '20', price: '₹370', operator: 'IntrCity SmartBus', busType: 'A/C Semi-sleeper (2+2)', rating: '4.0', reviews: '1987' }
      ]
    },
    foods: {
      heading: 'Must try foods in "Coimbatore"',
      items: [
        { num: '1', label: 'Kollu Rasam', img: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc'+Q, ytQ: 'Kollu+Rasam+Coimbatore+recipe' },
        { num: '2', label: 'Kalakki', img: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976'+Q, ytQ: 'Kalakki+Coimbatore+street+food' },
        { num: '3', label: 'Annapoorna Sambar', img: 'https://images.unsplash.com/photo-1593560704563-f176a2eb61db'+Q, ytQ: 'Annapoorna+Sambar+Coimbatore+recipe' },
        { num: '4', label: 'Payasam', img: 'https://images.unsplash.com/photo-1551024506-0bccd828d307'+Q, ytQ: 'Payasam+Tamil+Nadu+recipe' }
      ]
    },
    places: {
      heading: 'Places to visit "Coimbatore"',
      subtitle: 'Spiritual landmarks & nature',
      items: [
        { tag: 'Spiritual Landmark', name: 'Adiyogi', desc: 'Isha Yoga Center — home to Adiyogi, the 112-ft face of Shiva and the origin of yoga', img: 'https://hblimg.mmtcdn.com/content/hubble/img/coimbatore/mmt/destination/m_Coimbatore_l_776_1163.jpg', ytQ: 'Adiyogi+Isha+Yoga+Center+Coimbatore' },
        { tag: 'Religious', name: 'Marudhamalai', desc: 'Hilltop temple worshipping Lord Murugan with stunning panoramic city views', img: 'https://hblimg.mmtcdn.com/content/hubble/img/destimgjun2022/mmt/activities/m_Coimbatore_shutterstock_3_l_926_1387.jpg', ytQ: 'Marudhamalai+Temple+Coimbatore' },
        { tag: 'Nature', name: 'Singanallur Lake', desc: 'Popular picnic destination abundant with plant and animal life', img: 'https://hblimg.mmtcdn.com/content/hubble/img/Dest_img/mmt/activities/m_Coimbatore_destination_image_2025jan_1_l_768_1365.jpg', ytQ: 'Singanallur+Lake+Coimbatore' },
        { tag: 'Waterfall', name: 'Siruvani Waterfalls', desc: 'World-famous for the sweetest tasting water — located inside pristine reserve forests', img: 'https://hblimg.mmtcdn.com/content/hubble/img/destimgjun2022/mmt/activities/m_Coimbatore_l_671_1342.jpg', ytQ: 'Siruvani+Waterfalls+Coimbatore' },
        { tag: 'Museum', name: 'GD Naidu Museum', desc: 'Fascinating museum with vintage motor cars and scientific innovations by local legend GD Naidu', img: 'https://hblimg.mmtcdn.com/content/hubble/img/coimbatore/mmt/destination/m_Coimbatore_l_776_1163.jpg', ytQ: 'GD+Naidu+Museum+Coimbatore' }
      ]
    }
  },

  /* ── HYDERABAD / CITY OF PEARLS ──────────────────────────────────── */
  hyderabad: {
    id: 'hyderabad',
    bannerImg: 'https://hblimg.mmtcdn.com/content/hubble/img/dest_img/mmt/activities/m_Hyderabad_dest_landscape_l_852_1195.jpg',
    gallery: [
      'https://hblimg.mmtcdn.com/content/hubble/img/desttvimg/mmt/destination/m_Hyderabad_tv_destination_img_1_l_831_1402.jpg',
      'https://hblimg.mmtcdn.com/content/hubble/img/hyderabad/mmt/destination/m_Hyderabad_activity_food_l_593_890.jpg',
      'https://hblimg.mmtcdn.com/content/hubble/img/hyderabad/mmt/destination/m_Hyderabad_activity_heritage_l_773_1168.jpg'
    ],
    heroVideo: null,
    bannerObjPos: 'center center',
    pill: { text: 'Ideal for 2–3 Days trip' },
    dateRange: 'Oct – Mar (Best Season)',
    titleLines: ['Experience the', 'city of pearls'],
    location: 'Hyderabad, Telangana',
    travelTime: '9 hrs',
    weather: '28–32°C',
    description: 'Hyderabad is where grand mosques, old-world bazaars and regal forts co-exist harmoniously with a glittering business district. Known as the City of Pearls, it meshes traditional and modern architecture with rich culture and the world-famous Hyderabadi biryani — a city that rewards every kind of traveller.',
    tags: 'Heritage . Food & Culture . Architecture',
    thingsToKnow: [
      'Charminar is most magical just after sunrise before the bazaars open — climb to the top for panoramic views of the old city for just ₹25',
      'Hyderabadi biryani varies dramatically by restaurant — the original Dum biryani at Paradise Restaurant or Bawarchi is a pilgrimage in itself',
      'Golconda Fort\'s acoustics are extraordinary — a hand-clap at the entrance gate can be heard at the throne room 1 km away, a 400-year-old engineering marvel'
    ],
    knownFor: {
      heading: '"Hyderabad"', subheading: 'known for', squiggleW: '107px',
      items: [
        { img: 'https://hblimg.mmtcdn.com/content/hubble/img/hyderabad/mmt/destination/m_Hyderabad_activity_heritage_l_773_1168.jpg', label: 'Charminar', ytQ: 'Charminar+Hyderabad' },
        { img: 'https://hblimg.mmtcdn.com/content/hubble/img/hyderabad/mmt/destination/m_Hyderabad_activity_food_l_593_890.jpg', label: 'Hyderabadi Biryani', ytQ: 'Hyderabadi+Biryani+recipe' },
        { img: 'https://hblimg.mmtcdn.com/content/hubble/img/dest_img/mmt/activities/m_Hyderabad_dest_landscape_l_852_1195.jpg', label: 'Golconda Fort', ytQ: 'Golconda+Fort+Hyderabad' },
        { img: 'https://hblimg.mmtcdn.com/content/hubble/img/desttvimg/mmt/destination/m_Hyderabad_tv_destination_img_1_l_831_1402.jpg', label: 'Laad Bazaar', ytQ: 'Laad+Bazaar+Charminar+Hyderabad' }
      ]
    },
    planTitle: 'Plan your', planSub: 'Hyderabad days', planSqW: '107px',
    hotels: {
      subtitle: 'Stay at Hyderabad',
      items: [
        { name: 'Taj Falaknuma Palace', area: 'Palace Hotel · Falaknuma', dist: '6 km from Charminar', origPrice: '₹28000', price: '₹22000', img: 'https://images.unsplash.com/photo-1724947052687-e580b3010aad'+Q, rating: '4.9', reviews: '2143' },
        { name: 'ITC Kohenur', area: 'Luxury · HITEC City', dist: '18 km from Charminar', origPrice: '₹12000', price: '₹9500', img: 'https://images.unsplash.com/photo-1720975658882-54ccac0b8c9f'+Q, rating: '4.8', reviews: '1876', badge: '20% off' },
        { name: 'Hyatt Hyderabad', area: 'Business · Banjara Hills', dist: '12 km from Charminar', origPrice: '₹9500', price: '₹7200', img: 'https://images.unsplash.com/photo-1701421016474-09b19faa9f77'+Q, rating: '4.6', reviews: '3241' },
        { name: 'Novotel Hyderabad', area: 'Business · HITEC City', dist: '20 km from old city', origPrice: '₹7500', price: '₹5800', img: 'https://images.unsplash.com/photo-1724947052687-e580b3010aad'+Q, rating: '4.4', reviews: '2654' },
        { name: 'The Park Hyderabad', area: 'Boutique · Somajiguda', dist: '10 km from Charminar', origPrice: '₹6200', price: '₹4800', img: 'https://images.unsplash.com/photo-1701421016474-09b19faa9f77'+Q, rating: '4.3', reviews: '1987' }
      ]
    },
    buses: {
      route: 'Bangalore ↔ Hyderabad',
      items: [
        { dep: '20:00', arr: '05:00', dur: '9h 00m', seats: '14', price: '₹449', operator: 'KSRTC Airavat Club Class', busType: 'Volvo multi axle A/C sleeper (2+1)', rating: '4.4', reviews: '7832' },
        { dep: '20:30', arr: '05:30', dur: '9h 00m', seats: '9', price: '₹499', operator: 'SRS Travels', busType: 'Volvo A/C sleeper (2+1)', rating: '4.3', reviews: '5421' },
        { dep: '21:00', arr: '06:00', dur: '9h 00m', seats: '18', price: '₹529', operator: 'Orange Tours & Travels', busType: 'Volvo multi axle A/C sleeper (2+1)', rating: '4.2', reviews: '3987' },
        { dep: '21:30', arr: '06:30', dur: '9h 00m', seats: '6', price: '₹580', operator: 'VRL Travels', busType: 'Volvo A/C sleeper (2+1)', rating: '4.2', reviews: '2876' },
        { dep: '22:00', arr: '07:15', dur: '9h 15m', seats: '22', price: '₹399', operator: 'KPN Travels', busType: 'A/C Semi-sleeper (2+2)', rating: '4.0', reviews: '4321' }
      ]
    },
    foods: {
      heading: 'Must try foods in "Hyderabad"',
      items: [
        { num: '1', label: 'Hyderabadi Biryani', img: 'https://hblimg.mmtcdn.com/content/hubble/img/hyderabad/mmt/destination/m_Hyderabad_activity_food_l_593_890.jpg', ytQ: 'Hyderabadi+Dum+Biryani+recipe' },
        { num: '2', label: 'Haleem', img: 'https://images.unsplash.com/photo-1547592180-85f173990554'+Q, ytQ: 'Haleem+Hyderabad+recipe' },
        { num: '3', label: 'Double Ka Meetha', img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb'+Q, ytQ: 'Double+Ka+Meetha+Hyderabad+recipe' },
        { num: '4', label: 'Irani Chai', img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc'+Q, ytQ: 'Irani+Chai+Hyderabad+Nimrah+Cafe' }
      ]
    },
    places: {
      heading: 'Places to visit "Hyderabad"',
      subtitle: 'Forts, palaces & bazaars',
      items: [
        { tag: 'Heritage Monument', name: 'Charminar', desc: 'Built in 1591 — the most iconic landmark of Hyderabad in magnificent Indo-Islamic style', img: 'https://hblimg.mmtcdn.com/content/hubble/img/hyderabad/mmt/destination/m_Hyderabad_activity_heritage_l_773_1168.jpg', ytQ: 'Charminar+Hyderabad' },
        { tag: 'Palace', name: 'Chowmahalla Palace', desc: 'Seat of the Asaf Jahi dynasty — intricate architecture, royal gardens and 200 years of Nizam history', img: 'https://hblimg.mmtcdn.com/content/hubble/img/dest_img/mmt/activities/m_Hyderabad_dest_landscape_l_852_1195.jpg', ytQ: 'Chowmahalla+Palace+Hyderabad' },
        { tag: 'Lake', name: 'Hussain Sagar Lake', desc: 'Iconic 16th-century lake with a monolithic Buddha statue on a small island — take the ferry across', img: 'https://hblimg.mmtcdn.com/content/hubble/img/desttvimg/mmt/destination/m_Hyderabad_tv_destination_img_1_l_831_1402.jpg', ytQ: 'Hussain+Sagar+Lake+Hyderabad' },
        { tag: 'Market', name: 'Laad Bazaar', desc: 'Famous for bangles and traditional handcrafted accessories — just steps from Charminar', img: 'https://hblimg.mmtcdn.com/content/hubble/img/desttvimg/mmt/destination/m_Hyderabad_tv_destination_img_1_l_831_1402.jpg', ytQ: 'Laad+Bazaar+Hyderabad+bangles' },
        { tag: 'Fort', name: 'Golconda Fort', desc: '12th-century hilltop fort with remarkable acoustics — the whisper gallery is a 400-year-old engineering wonder', img: 'https://hblimg.mmtcdn.com/content/hubble/img/hyderabad/mmt/destination/m_Hyderabad_activity_heritage_l_773_1168.jpg', ytQ: 'Golconda+Fort+Hyderabad' },
        { tag: 'Entertainment', name: 'Ramoji Film City', desc: 'One of the world\'s largest film studio complexes — a full-day experience of cinematic sets and nature walks', img: 'https://hblimg.mmtcdn.com/content/hubble/img/dest_img/mmt/activities/m_Hyderabad_dest_landscape_l_852_1195.jpg', ytQ: 'Ramoji+Film+City+Hyderabad' }
      ]
    }
  },

  /* ── CHENNAI / PEARL OF SOUTH INDIA ─────────────────────────────── */
  chennai: {
    id: 'chennai',
    bannerImg: 'https://hblimg.mmtcdn.com/content/hubble/img/dest_img/mmt/activities/m_Chennai_dest_landscape_l_839_1462.jpg',
    gallery: [
      'https://hblimg.mmtcdn.com/content/hubble/img/desttvimg/mmt/destination/m_Chennai_tv_destination_img_10_l_606_908.jpg',
      'https://hblimg.mmtcdn.com/content/hubble/img/desttvimg/mmt/destination/m_Chennai_tv_destination_img_9_l_655_1000.jpg',
      'https://hblimg.mmtcdn.com/content/hubble/img/chennai/mmt/activities/m_Chennai_destination_l_398_598.jpg'
    ],
    heroVideo: null,
    bannerObjPos: 'center center',
    pill: { text: 'Ideal for 2–3 Days trip' },
    dateRange: 'Nov – Feb (Best Season)',
    titleLines: ['Experience the', 'pearl of South India'],
    location: 'Chennai, Tamil Nadu',
    travelTime: '6 hrs 15 mins',
    weather: '28–32°C',
    description: 'Chennai is one of the biggest metropolitan cities in India — from intricately-designed temples to scenic beaches, there are plenty of places to explore. Chennai is all about submerging oneself into the culture and traditions of the city, with scenic views, incredible architecture and charming historical buildings along the Bay of Bengal.',
    tags: 'Beach . Heritage . Food & Culture',
    thingsToKnow: [
      'Marina Beach is the world\'s second longest urban beach — visit at dawn when fishermen haul their catch and the city is still quiet',
      'Kapaleeshwarar Temple in Mylapore is a 7th-century Dravidian masterpiece — the evening ceremony (deeparadhana) is the most atmospheric time to visit',
      'Chennai\'s filter coffee is a ritual, not just a drink — head to any Murugan Idli Shop or Saravana Bhavan for the real deal served in a steel tumbler and davara'
    ],
    knownFor: {
      heading: '"Chennai"', subheading: 'known for', squiggleW: '91px',
      items: [
        { img: 'https://hblimg.mmtcdn.com/content/hubble/img/dest_img/mmt/activities/m_Chennai_dest_landscape_l_839_1462.jpg', label: 'Marina Beach', ytQ: 'Marina+Beach+Chennai' },
        { img: 'https://hblimg.mmtcdn.com/content/hubble/img/desttvimg/mmt/destination/m_Chennai_tv_destination_img_10_l_606_908.jpg', label: 'Kapaleeshwarar Temple', ytQ: 'Kapaleeshwarar+Temple+Chennai' },
        { img: 'https://hblimg.mmtcdn.com/content/hubble/img/desttvimg/mmt/destination/m_Chennai_tv_destination_img_9_l_655_1000.jpg', label: 'Fort St. George', ytQ: 'Fort+St+George+Chennai' },
        { img: 'https://images.unsplash.com/photo-1511920170033-f8396924c348'+Q, label: 'Filter Coffee', ytQ: 'Chennai+filter+coffee' }
      ]
    },
    planTitle: 'Plan your', planSub: 'Chennai days', planSqW: '91px',
    hotels: {
      subtitle: 'Stay at Chennai',
      items: [
        { name: 'Taj Connemara', area: 'Heritage · Anna Salai', dist: '3 km from Marina Beach', origPrice: '₹9500', price: '₹7800', img: 'https://images.unsplash.com/photo-1701421016474-09b19faa9f77'+Q, rating: '4.8', reviews: '3241' },
        { name: 'The Park Chennai', area: 'Boutique · Anna Salai', dist: '4 km from Fort St. George', origPrice: '₹7800', price: '₹6200', img: 'https://images.unsplash.com/photo-1724947052687-e580b3010aad'+Q, rating: '4.6', reviews: '2187', badge: '20% off' },
        { name: 'ITC Grand Chola', area: 'Luxury · Guindy', dist: '8 km from Marina Beach', origPrice: '₹14000', price: '₹11500', img: 'https://images.unsplash.com/photo-1720975658882-54ccac0b8c9f'+Q, rating: '4.9', reviews: '1876' },
        { name: 'Radisson Blu', area: 'Business · Airport Road', dist: '2 km from Airport', origPrice: '₹6500', price: '₹5200', img: 'https://images.unsplash.com/photo-1701421016474-09b19faa9f77'+Q, rating: '4.4', reviews: '2543' },
        { name: 'Hotel Chennai Gateway', area: 'Classic · T. Nagar', dist: '5 km from Kapaleeshwarar Temple', origPrice: '₹4500', price: '₹3400', img: 'https://images.unsplash.com/photo-1724947052687-e580b3010aad'+Q, rating: '4.2', reviews: '1124' }
      ]
    },
    buses: {
      route: 'Bangalore ↔ Chennai',
      items: [
        { dep: '22:00', arr: '04:30', dur: '6h 30m', seats: '14', price: '₹349', operator: 'KSRTC Airavat Club Class', busType: 'Volvo multi axle A/C sleeper (2+1)', rating: '4.5', reviews: '8932' },
        { dep: '22:30', arr: '05:00', dur: '6h 30m', seats: '9', price: '₹399', operator: 'SRS Travels', busType: 'Volvo A/C sleeper (2+1)', rating: '4.3', reviews: '5421' },
        { dep: '23:00', arr: '05:30', dur: '6h 30m', seats: '18', price: '₹429', operator: 'IntrCity SmartBus', busType: 'Volvo multi axle A/C sleeper (2+1)', rating: '4.4', reviews: '3187' },
        { dep: '23:30', arr: '06:00', dur: '6h 30m', seats: '6', price: '₹459', operator: 'VRL Travels', busType: 'Volvo A/C sleeper (2+1)', rating: '4.2', reviews: '2876' },
        { dep: '21:30', arr: '04:15', dur: '6h 45m', seats: '22', price: '₹320', operator: 'KPN Travels', busType: 'A/C Semi-sleeper (2+2)', rating: '4.1', reviews: '4321' }
      ]
    },
    foods: {
      heading: 'Must try foods in "Chennai"',
      items: [
        { num: '1', label: 'Filter Coffee', img: 'https://images.unsplash.com/photo-1511920170033-f8396924c348'+Q, ytQ: 'Chennai+filter+coffee+recipe' },
        { num: '2', label: 'Dosa', img: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976'+Q, ytQ: 'Masala+Dosa+Chennai+recipe' },
        { num: '3', label: 'Pongal', img: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc'+Q, ytQ: 'Ven+Pongal+Chennai+recipe' },
        { num: '4', label: 'Nethili Fry', img: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91'+Q, ytQ: 'Nethili+Fish+Fry+Chennai+recipe' },
        { num: '5', label: 'Sundal', img: 'https://images.unsplash.com/photo-1593560704563-f176a2eb61db'+Q, ytQ: 'Sundal+Chennai+recipe' }
      ]
    },
    places: {
      heading: 'Places to visit "Chennai"',
      subtitle: 'Beaches, temples & culture',
      items: [
        { tag: 'Beach', name: 'Marina Beach', desc: 'World\'s second longest urban beach — 13 km of golden sand along the Bay of Bengal', img: 'https://hblimg.mmtcdn.com/content/hubble/img/dest_img/mmt/activities/m_Chennai_dest_landscape_l_839_1462.jpg', ytQ: 'Marina+Beach+Chennai' },
        { tag: 'Beach', name: 'Besant Nagar Beach', desc: 'Named after Annie Besant — a calmer, quieter stretch where Marina Beach ends', img: 'https://hblimg.mmtcdn.com/content/hubble/img/desttvimg/mmt/destination/m_Chennai_tv_destination_img_9_l_655_1000.jpg', ytQ: 'Besant+Nagar+Beach+Chennai' },
        { tag: 'Religious', name: 'Kapaleeshwarar Temple', desc: 'Majestic 7th-century Dravidian temple dedicated to Lord Shiva in the heritage district of Mylapore', img: 'https://hblimg.mmtcdn.com/content/hubble/img/desttvimg/mmt/destination/m_Chennai_tv_destination_img_10_l_606_908.jpg', ytQ: 'Kapaleeshwarar+Temple+Mylapore+Chennai' },
        { tag: 'Religious', name: 'Ashta Lakshmi Temple', desc: 'Honours eight incarnations of Goddess Lakshmi on the scenic East Coast Road', img: 'https://hblimg.mmtcdn.com/content/hubble/img/chennai/mmt/activities/m_Chennai_destination_l_398_598.jpg', ytQ: 'Ashta+Lakshmi+Temple+Chennai' },
        { tag: 'Cultural Heritage', name: 'Dakshinachitra', desc: 'Fascinating living museum offering an introduction to southern India\'s art, craft and architecture', img: 'https://hblimg.mmtcdn.com/content/hubble/img/dest_img/mmt/activities/m_Chennai_dest_landscape_l_839_1462.jpg', ytQ: 'Dakshinachitra+Chennai+museum' },
        { tag: 'Religious', name: 'Parthasarathy Temple', desc: 'Eighth-century temple in Triplicane devoted to Lord Krishna, eulogised by Alvar saints', img: 'https://hblimg.mmtcdn.com/content/hubble/img/chennai/mmt/activities/m_Chennai_destination_l_398_598.jpg', ytQ: 'Parthasarathy+Temple+Triplicane+Chennai' }
      ]
    }
  },

  /* ── MADURAI / TEMPLE CITY ───────────────────────────────────────── */
  madurai: {
    id: 'madurai',
    bannerImg: 'https://images.unsplash.com/photo-1692173248120-59547c3d4653'+HQ,
    gallery: [
      'https://images.unsplash.com/photo-1651073231492-169afcf84f36'+HQ,
      'https://images.unsplash.com/photo-1693741219030-5c99f03c8a99'+HQ,
      'https://images.unsplash.com/photo-1706932642959-97cdde19ef0b'+HQ
    ],
    heroVideo: null,
    bannerObjPos: 'center center',
    pill: { text: 'Ideal for 2 Days trip' },
    dateRange: 'Oct – Mar (Best Season)',
    titleLines: ['Experience the', 'temple city of Madurai'],
    location: 'Madurai, Tamil Nadu',
    travelTime: '8 hrs 15 mins',
    weather: '22-35°C',
    description: 'Madurai lies on the banks of the Vaigai river, renowned for rich heritage, temples and Sangams. Most heritage sites are built in Dravidian architecture. The city is planned in traditional concentric rectangular forms with temples at the centre — one of the most outstanding Hindu pilgrimage centres in India and the oldest continuously inhabited city in the world.',
    tags: 'Heritage . Temples . Culture',
    thingsToKnow: [
      'Meenakshi Amman Temple\'s morning (6:30am) and evening (9pm) ceremonies are the most atmospheric times to visit — arrive early for the procession through the temple corridors',
      'The city is planned in concentric rings around the temple — walking the streets of the old town around the gopurams is an experience in itself, best done at dawn',
      'Thirumalai Nayak Mahal hosts a Sound & Light show every evening — the 240-pillared palace is dramatically lit after dark, don\'t miss it'
    ],
    knownFor: {
      heading: '"Madurai"', subheading: 'known for', squiggleW: '83px',
      items: [
        { img: 'https://images.unsplash.com/photo-1692173248120-59547c3d4653'+Q, label: 'Meenakshi Amman Temple', ytQ: 'Meenakshi+Amman+Temple+Madurai' },
        { img: 'https://images.unsplash.com/photo-1651073231492-169afcf84f36'+Q, label: 'Thirumalai Nayakkar Palace', ytQ: 'Thirumalai+Nayak+Mahal+Madurai' },
        { img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb'+Q, label: 'Jigarthanda', ytQ: 'Jigarthanda+Madurai+recipe' },
        { img: 'https://images.unsplash.com/photo-1610016302534-6f67f1c968d8'+Q, label: 'Sungudi Sarees', ytQ: 'Sungudi+Saree+Madurai+weave' }
      ]
    },
    planTitle: 'Plan your', planSub: 'Madurai days', planSqW: '89px',
    hotels: {
      subtitle: 'Stay at Madurai',
      items: [
        { name: 'Heritage Madurai', area: 'Heritage Resort · Melakkal', dist: '4 km from Meenakshi Temple', origPrice: '₹8500', price: '₹6800', img: 'https://images.unsplash.com/photo-1701421016474-09b19faa9f77'+Q, rating: '4.8', reviews: '2103' },
        { name: 'Vivanta Madurai', area: 'Luxury · Bypass Road', dist: '3.5 km from city centre', origPrice: '₹7200', price: '₹5600', img: 'https://images.unsplash.com/photo-1724947052687-e580b3010aad'+Q, rating: '4.7', reviews: '1842', badge: '22% off' },
        { name: 'The GRT Regency', area: 'Business · Dindigul Road', dist: '2 km from Railway Station', origPrice: '₹5500', price: '₹4200', img: 'https://images.unsplash.com/photo-1720975658882-54ccac0b8c9f'+Q, rating: '4.5', reviews: '3214' },
        { name: 'Fortune Pandiyan Hotel', area: 'Heritage · Race Course Road', dist: '1.5 km from Meenakshi Temple', origPrice: '₹4800', price: '₹3600', img: 'https://images.unsplash.com/photo-1701421016474-09b19faa9f77'+Q, rating: '4.3', reviews: '1567' },
        { name: 'Hotel Sangam', area: 'Classic · Alagarkuil Road', dist: '0.8 km from Gandhi Museum', origPrice: '₹3800', price: '₹2900', img: 'https://images.unsplash.com/photo-1724947052687-e580b3010aad'+Q, rating: '4.1', reviews: '987' }
      ]
    },
    buses: {
      route: 'Bangalore ↔ Madurai',
      items: [
        { dep: '20:00', arr: '04:30', dur: '8h 30m', seats: '12', price: '₹409', operator: 'KSRTC Airavat Club Class', busType: 'Volvo multi axle A/C sleeper (2+1)', rating: '4.4', reviews: '5231' },
        { dep: '20:30', arr: '05:00', dur: '8h 30m', seats: '8', price: '₹450', operator: 'KPN Travels', busType: 'Volvo A/C sleeper (2+1)', rating: '4.3', reviews: '3842' },
        { dep: '21:00', arr: '05:30', dur: '8h 30m', seats: '16', price: '₹480', operator: 'SRS Travels', busType: 'Volvo multi axle A/C sleeper (2+1)', rating: '4.2', reviews: '2156' },
        { dep: '21:30', arr: '06:00', dur: '8h 30m', seats: '6', price: '₹520', operator: 'Parveen Travels', busType: 'Volvo A/C sleeper (2+1)', rating: '4.1', reviews: '1423' },
        { dep: '22:00', arr: '06:30', dur: '8h 30m', seats: '20', price: '₹380', operator: 'VRL Travels', busType: 'A/C Semi-sleeper (2+2)', rating: '4.0', reviews: '1987' }
      ]
    },
    foods: {
      heading: 'Must try foods in "Madurai"',
      items: [
        { num: '1', label: 'Jigarthanda', img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb'+Q, ytQ: 'Jigarthanda+Madurai+recipe' },
        { num: '2', label: 'Murugan Idli', img: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc'+Q, ytQ: 'Murugan+Idli+Madurai' },
        { num: '3', label: 'Kari Dosa', img: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976'+Q, ytQ: 'Kari+Dosa+Madurai+recipe' },
        { num: '4', label: 'Mutton Chukka', img: 'https://images.unsplash.com/photo-1545566810-5ee4b0b71c51'+Q, ytQ: 'Mutton+Chukka+Madurai+recipe' },
        { num: '5', label: 'Paruthi Paal', img: 'https://images.unsplash.com/photo-1544145945-f90425340c7e'+Q, ytQ: 'Paruthi+Paal+Madurai+cotton+seed+milk' }
      ]
    },
    places: {
      heading: 'Places to visit "Madurai"',
      subtitle: 'Temples, palaces & culture',
      items: [
        { tag: 'Religious', name: 'Meenakshi Temple', desc: 'The most popular Madurai temple — morning & evening ceremonies are perfect to seek blessings of the Goddess', img: 'https://images.unsplash.com/photo-1692173248120-59547c3d4653'+Q, ytQ: 'Meenakshi+Amman+Temple+Madurai' },
        { tag: 'Historical', name: 'Thirumalai Nayak Mahal', desc: '240-pillared palace combining Italian and Dravidian styles, built by King Thirumalai Nayak', img: 'https://images.unsplash.com/photo-1651073231492-169afcf84f36'+Q, ytQ: 'Thirumalai+Nayak+Mahal+Madurai' },
        { tag: 'Historical', name: 'Gandhi Memorial Museum', desc: 'Rare photographs, manuscripts and letters tracing the story of Mahatma Gandhi\'s life', img: 'https://images.unsplash.com/photo-1693741219030-5c99f03c8a99'+Q, ytQ: 'Gandhi+Memorial+Museum+Madurai' },
        { tag: 'Religious', name: 'Kallazhagar Temple', desc: 'Seven-tiered gopuram housing shrines to Vishnu, with exceptional Vijayanagara sculptures', img: 'https://images.unsplash.com/photo-1706932642959-97cdde19ef0b'+Q, ytQ: 'Kallazhagar+Temple+Madurai' },
        { tag: 'Shopping', name: 'Puthu Mandapam', desc: 'Centuries-old hall of 124 sculpted pillars — now a lively bazaar selling silks and handicrafts', img: 'https://images.unsplash.com/photo-1692173248120-59547c3d4653'+Q, ytQ: 'Puthu+Mandapam+Madurai+shopping' }
      ]
    }
  }
};
