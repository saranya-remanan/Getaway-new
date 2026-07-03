/* ── Source city ─────────────────────────────────────────────────── */
window.GETAWAY_SOURCE = {
  city: 'Bangalore',
  display: 'Bangalore (Bengaluru)'
};

/* ── Category chips ──────────────────────────────────────────────── */
window.GETAWAY_CATEGORIES = [
  { id: 'beach',    label: 'Beach',             icon: 'water_sports' },
  { id: 'heritage', label: 'Heritage & Culture', icon: 'adventure' },
  { id: 'religious',label: 'Religious',          icon: 'darshan' },
  { id: 'spiritual',label: 'Spiritual',          icon: 'relaxation' },
  { id: 'food',     label: 'Food & Culture',     icon: 'natural_wildlife' },
  { id: 'family',   label: 'Family Getaways',    icon: 'people' },
  { id: 'weekend',  label: 'Weekend Escapes',    icon: 'outdoor_activities' },
  { id: 'monsoon',  label: 'Monsoon Getaways',   icon: 'date_range' }
];

/* ── Shared homepage section data — used by index.html and list.html */
window.GETAWAY_SECTIONS = {

  /* Handpicked weekend escapes → hero carousel */
  weekend: {
    title: 'This weekend — Handpicked escapes',
    items: [
      { img: 'https://hblimg.mmtcdn.com/content/hubble/img/dest_img/mmt/activities/m_Chennai_dest_landscape_l_839_1462.jpg',
        place: 'Chennai, Tamil Nadu', heading: 'Beaches, temples & iconic South Indian food',
        days: '2–3 days', tag: 'Beach . Food & Culture . Heritage',
        price: 'Bus from ₹349', link: 'detail.html?id=chennai' },
      { img: 'https://hblimg.mmtcdn.com/content/hubble/img/coimbatore/mmt/destination/m_Coimbatore_l_776_1163.jpg',
        place: 'Coimbatore, Tamil Nadu', heading: 'Coffee hills, temple trails & Kovai cotton sarees',
        days: '2 days', tag: 'Heritage . Spiritual . Nature',
        price: 'Bus from ₹409', link: 'detail.html?id=coimbatore' },
      { img: 'https://hblimg.mmtcdn.com/content/hubble/img/madurai/mmt/destination/m_destination-madurai-landscape_l_400_640.jpg',
        place: 'Madurai, Tamil Nadu', heading: 'Ancient temple city — spiritual & affordable',
        days: '2 days', tag: 'Religious . Heritage . Pilgrimage',
        price: 'Bus from ₹409', link: 'detail.html?id=madurai' }
    ]
  },

  /* Budget friendly */
  budget: {
    title: 'Getaway plans under ₹5000',
    items: [
      { img: 'https://hblimg.mmtcdn.com/content/hubble/img/chennai/mmt/activities/m_Chennai_destination_l_398_598.jpg',
        place: 'Chennai, Tamil Nadu', heading: 'Beaches, temples, and iconic South Indian food',
        days: '2 days', tag: 'Beach . Food & Culture',
        price: 'Bus + stay from ₹349', link: 'detail.html?id=chennai' },
      { img: 'https://hblimg.mmtcdn.com/content/hubble/img/destimgjun2022/mmt/activities/m_Coimbatore_l_671_1342.jpg',
        place: 'Coimbatore, Tamil Nadu', heading: 'Coffee hills, temple trails & Kovai cotton sarees',
        days: '2 days', tag: 'Heritage . Spiritual',
        price: 'Bus + stay from ₹409', link: 'detail.html?id=coimbatore' },
      { img: 'https://hblimg.mmtcdn.com/content/hubble/img/desttvimg/mmt/destination/m_Madurai_tv_destination_img_3_l_866_1304.jpg',
        place: 'Madurai, Tamil Nadu', heading: 'Ancient temple city with legendary street food',
        days: '2 days', tag: 'Religious . Heritage',
        price: 'Bus + stay from ₹409', link: 'detail.html?id=madurai' },
      { img: 'https://hblimg.mmtcdn.com/content/hubble/img/dest_img/mmt/activities/m_Hyderabad_dest_landscape_l_852_1195.jpg',
        place: 'Hyderabad, Telangana', heading: 'Grand forts, old bazaars & legendary biryani',
        days: '2–3 days', tag: 'Heritage . Food',
        price: 'Bus + stay from ₹449', link: 'detail.html?id=hyderabad' }
    ]
  },

  /* Monsoon / seasonal */
  monsoon: {
    title: 'For the "Monsoon travel"',
    items: [
      { img: 'https://hblimg.mmtcdn.com/content/hubble/img/destimgjun2022/mmt/activities/m_Coimbatore_shutterstock_3_l_926_1387.jpg',
        place: 'Coimbatore, Tamil Nadu', heading: 'Siruvani Waterfalls at their best',
        days: '2 days (Jul–Sep)', tag: 'Waterfalls . Nature',
        price: 'Ideal for 2 days', link: 'detail.html?id=coimbatore' },
      { img: 'https://hblimg.mmtcdn.com/content/hubble/img/desttvimg/mmt/destination/m_Chennai_tv_destination_img_9_l_655_1000.jpg',
        place: 'Chennai, Tamil Nadu', heading: 'Budget hotel deals & T. Nagar shopping',
        days: '2 days (Jun–Sep)', tag: 'Monsoon . Shopping',
        price: 'Ideal for 2 days', link: 'detail.html?id=chennai' },
      { img: 'https://hblimg.mmtcdn.com/content/hubble/img/madurai/mmt/destination/m_Madurai_activity_heritage_l_385_577.jpg',
        place: 'Madurai, Tamil Nadu', heading: 'Lush surroundings around Meenakshi Temple',
        days: '2 days (Jul–Sep)', tag: 'Temples . Monsoon',
        price: 'Ideal for 2 days', link: 'detail.html?id=madurai' },
      { img: 'https://hblimg.mmtcdn.com/content/hubble/img/desttvimg/mmt/destination/m_Hyderabad_tv_destination_img_2_l_894_1342.jpg',
        place: 'Hyderabad, Telangana', heading: 'Museum visits & Laad Bazaar shopping',
        days: '2–3 days (Jun–Sep)', tag: 'Heritage . Monsoon',
        price: 'Ideal for 2 days', link: 'detail.html?id=hyderabad' }
    ]
  },

  /* Hidden gems */
  gems: {
    title: 'Hidden gems',
    items: [
      { img: 'https://hblimg.mmtcdn.com/content/hubble/img/Dest_img/mmt/activities/m_Coimbatore_destination_image_2025jan_1_l_768_1365.jpg',
        place: 'Coimbatore, Tamil Nadu', heading: 'Adiyogi statue, Siruvani waterfalls & untouched Western Ghats trails',
        days: '2 days', tag: 'Nature . Spiritual',
        price: 'Ideal for 2 days', link: 'detail.html?id=coimbatore' },
      { img: 'https://hblimg.mmtcdn.com/content/hubble/img/desttvimg/mmt/destination/m_Madurai_tv_destination_img_5_l_802_1202.jpg',
        place: 'Madurai, Tamil Nadu', heading: 'India\'s oldest continuously inhabited city',
        days: '2 days', tag: 'Heritage . Culture',
        price: 'Ideal for 2 days', link: 'detail.html?id=madurai' }
    ]
  },

  /* Spiritual */
  spiritual: {
    title: 'Spiritual getaways',
    items: [
      { img: 'https://hblimg.mmtcdn.com/content/hubble/img/desttvimg/mmt/destination/m_Madurai_tv_destination_img_1_l_542_967.jpg',
        place: 'Madurai, Tamil Nadu', heading: 'Meenakshi Amman Temple & centuries of pilgrimage tradition',
        days: '2 days', tag: 'Temples . Heritage',
        price: 'Bus from ₹409', link: 'detail.html?id=madurai' },
      { img: 'https://hblimg.mmtcdn.com/content/hubble/img/destimg/mmt/activities/m_Coimbatore_shutterjulimg_1_l_1011_1514.jpg',
        place: 'Coimbatore, Tamil Nadu', heading: 'Adiyogi Shiva statue, Dhyanalinga & Marudhamalai Temple',
        days: '2 days', tag: 'Spiritual . Temples',
        price: 'Bus from ₹409', link: 'detail.html?id=coimbatore' },
      { img: 'https://hblimg.mmtcdn.com/content/hubble/img/desttvimg/mmt/destination/m_Chennai_tv_destination_img_8_l_562_1000.jpg',
        place: 'Chennai, Tamil Nadu', heading: 'Kapaleeshwarar Temple & Dravidian spiritual heritage',
        days: '2 days', tag: 'Temples . Coastal',
        price: 'Bus from ₹349', link: 'detail.html?id=chennai' }
    ]
  },

  /* Cultural & Heritage */
  heritage: {
    title: 'Cultural & Heritage',
    items: [
      { img: 'https://hblimg.mmtcdn.com/content/hubble/img/hyderabad/mmt/destination/m_Hyderabad_activity_heritage_l_773_1168.jpg',
        place: 'Hyderabad, Telangana', heading: 'Grand mosques, old-world bazaars and regal forts',
        days: '2–3 days', tag: 'Heritage . Culture',
        price: 'Bus from ₹449', link: 'detail.html?id=hyderabad' },
      { img: 'https://hblimg.mmtcdn.com/content/hubble/img/desttvimg/mmt/destination/m_Chennai_tv_destination_img_10_l_606_908.jpg',
        place: 'Chennai, Tamil Nadu', heading: 'Colonial Fort St. George & Dravidian temple art',
        days: '2–3 days', tag: 'Colonial . Heritage',
        price: 'Bus from ₹349', link: 'detail.html?id=chennai' },
      { img: 'https://hblimg.mmtcdn.com/content/hubble/img/desttvimg/mmt/destination/m_Madurai_tv_destination_img_4_l_829_1242.jpg',
        place: 'Madurai, Tamil Nadu', heading: 'Pandyan-era temples & Nayak palace architecture',
        days: '2 days', tag: 'Temples . Architecture',
        price: 'Bus from ₹409', link: 'detail.html?id=madurai' },
      { img: 'https://hblimg.mmtcdn.com/content/hubble/img/Dest_img/mmt/activities/m_Coimbatore_destination_image_2025jan_2_l_768_1152.jpg',
        place: 'Coimbatore, Tamil Nadu', heading: 'Textile heritage, GD Naidu Museum & Chera-era history',
        days: '2 days', tag: 'Heritage . Culture',
        price: 'Bus from ₹409', link: 'detail.html?id=coimbatore' }
    ]
  }
};

window.getawayListCardTitle = function(item) {
  var place = (item.place || '').split(',')[0].trim();
  return place + ' — ' + item.heading;
};

window.getawayWithTheme = function(url) {
  var sep = url.indexOf('?') >= 0 ? '&' : '?';
  if (document.documentElement.getAttribute('data-theme') === 'dark') return url + sep + 'theme=dark';
  return url;
};

window.getawayListUrl = function(sectionId) {
  return window.getawayWithTheme('list.html?section=' + encodeURIComponent(sectionId));
};
