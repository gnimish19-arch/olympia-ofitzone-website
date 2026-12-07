/* ==========================================================================
   OLYMPIA OFITZONE — Static Business Data (Lucknow Network)
   Pure vanilla JavaScript (works in browsers & Node.js unit tests)
   ========================================================================== */

(function (root) {
  'use strict';

  var BRAND_CONTACT = {
    brandName: 'OLYMPIA OFITZONE',
    tagline: 'Live Healthy With Us',
    foundedYear: 2000,
    membersCount: '25,000+',
    centersLabel: '18 Centers',
    heritageLabel: '18-Center Lucknow Network',
    hoAddress:
      'KDT Plaza, Ram Ram Bank Chauraha, Sector Q, Aliganj, Lucknow, Uttar Pradesh 226024',
    primaryPhone: '+91 93074 13571',
    primaryPhoneHref: 'tel:+919307413571',
    whatsappHref:
      'https://wa.me/919307413571?text=Hi%20Olympia%20Ofitzone%2C%20I%20would%20like%20to%20enquire%20about%20membership%20and%20training.',
    instagramHandle: '@ofitzone_official',
    instagramHref: 'https://instagram.com/ofitzone_official',
    email: 'ofitzone@gmail.com',
    emailHref: 'mailto:ofitzone@gmail.com',
    hours: 'Mon – Sat: 5:30 AM – 10:00 PM · Sun: 6:30 AM – 1:00 PM',
  };

  var ZONES = [
    'All',
    'Aliganj & Central',
    'Jankipuram & North',
    'Indira Nagar & East',
    'Sitapur Rd & IIM',
  ];

  var GALLERY_CATEGORIES = [
    'All Spaces',
    'Training Floors',
    'Strength & Iron',
    'Cardio & Turf',
    'Club Receptions',
  ];

  var INTEREST_OPTIONS = [
    'Strength & Hypertrophy',
    'Athletic & Functional Turf',
    'Fat Loss & Body Recomposition',
    '1-on-1 Personal Coaching',
    'General Membership Enquiry',
    'Student Membership Enquiry',
    'Branch Timings & Facilities',
  ];

  var TIME_SLOTS = [
    'Morning (5:30 AM – 9:30 AM)',
    'Midday (10:00 AM – 4:00 PM)',
    'Evening (4:30 PM – 9:30 PM)',
  ];

  var LUCKNOW_CENTERS = [
    {
      id: 'ram-ram-bank',
      name: 'Ram Ram Bank (Head Office)',
      shortName: 'Ram Ram Bank',
      zone: 'Aliganj & Central',
      address:
        'KDT Plaza, Ram Ram Bank Chauraha, Sector Q, Aliganj, Lucknow, UP 226024',
      pincode: '226024',
      phone: '+91 91409 16686',
      secondaryPhone: '+91 93074 13571',
      hours: '5:30 AM – 10:00 PM',
      isHeadOffice: true,
      highlights: ['Flagship Strength Floor', 'Personal Coaching', 'Cardio Studio'],
      image: './assets/images/branches/ram-ram-bank-0.jpg',
      galleryImage: './assets/images/branches/ram-ram-bank-1.jpg',
      mapX: 43,
      mapY: 48,
      mapsQuery:
        'Olympia Ofitzone KDT Plaza Ram Ram Bank Chauraha Sector Q Aliganj Lucknow',
    },
    {
      id: 'kapoorthala',
      name: 'Kapoorthala',
      shortName: 'Kapoorthala',
      zone: 'Aliganj & Central',
      address:
        'C-4, Kapoorthala Road, Ram Sanehi Ghat, Chandralok, Lucknow, UP 226024',
      pincode: '226024',
      phone: '+91 90050 61133',
      secondaryPhone: '+91 93074 13571',
      hours: '5:30 AM – 10:00 PM',
      highlights: ['Plate-Loaded Machines', 'Student Friendly', 'Bodybuilding Zone'],
      image: './assets/images/branches/kapoorthala-0.jpg',
      galleryImage: './assets/images/branches/kapoorthala-1.jpg',
      mapX: 43,
      mapY: 74,
      mapsQuery: 'Olympia Ofitzone C-4 Kapoorthala Road Chandralok Lucknow',
    },
    {
      id: 'indira-nagar',
      name: 'Indira Nagar',
      shortName: 'Indira Nagar',
      zone: 'Indira Nagar & East',
      address: '1st Floor, D-2000, Sector 12, Indira Nagar, Lucknow, UP 226016',
      pincode: '226016',
      phone: '+91 93353 13571',
      secondaryPhone: '+91 93074 13571',
      hours: '5:30 AM – 10:00 PM',
      highlights: [
        'Olympic Lifting Platform',
        'Calibrated Bumper Plates',
        'Free Weights',
      ],
      image: './assets/images/branches/indira-nagar-0.png',
      galleryImage: './assets/images/branches/indira-nagar-1.png',
      mapX: 61,
      mapY: 59,
      mapsQuery: 'Olympia Ofitzone D-2000 Sector 12 Indira Nagar Lucknow',
    },
    {
      id: 'faridi-nagar',
      name: 'Faridi Nagar',
      shortName: 'Faridi Nagar',
      zone: 'Indira Nagar & East',
      address:
        '638/108, Mayur Vihar, Chandanapur, Indira Nagar, Lucknow, UP 226015',
      pincode: '226015',
      phone: '+91 92197 83232',
      secondaryPhone: '+91 93074 13571',
      hours: '5:30 AM – 10:00 PM',
      highlights: ['Functional Conditioning', 'Guided Fat Loss', 'Cardio Deck'],
      image: './assets/images/branches/faridi-nagar-0.png',
      galleryImage: './assets/images/branches/faridi-nagar-1.png',
      mapX: 72,
      mapY: 42,
      mapsQuery:
        'Olympia Ofitzone Mayur Vihar Faridi Nagar Indira Nagar Lucknow',
    },
    {
      id: 'bbd',
      name: 'BBD University Road',
      shortName: 'BBD',
      zone: 'Indira Nagar & East',
      address:
        'BBD University, Goel Hostel Gate, Faizabad Rd, opp. Goel Phase 4, Ganeshpur Rahmanpur, UP 226028',
      pincode: '226028',
      phone: '+91 63944 65634',
      secondaryPhone: '+91 93074 13571',
      hours: '5:30 AM – 10:00 PM',
      highlights: ['Campus Athlete Hub', 'Pro Bodyline Machines', 'Spacious Floor'],
      image: './assets/images/branches/bbd-0.jpg',
      galleryImage: './assets/images/branches/bbd-1.jpg',
      mapX: 90,
      mapY: 36,
      mapsQuery: 'Olympia Ofitzone BBD University Faizabad Road Lucknow',
    },
    {
      id: 'malhaur',
      name: 'Malhaur (Gomti Nagar)',
      shortName: 'Malhaur',
      zone: 'Indira Nagar & East',
      address:
        'Hall No. 1, First Floor, Sangraaj Tower, Chak Mallhouri, Malhaur Railway Station Rd, Gomti Nagar, Lucknow, UP 226028',
      pincode: '226028',
      phone: '+91 91405 95245',
      secondaryPhone: '+91 93074 13571',
      hours: '5:30 AM – 10:00 PM',
      highlights: ['Modern Cable Rigs', 'Indoor Cycling', 'Air-Conditioned Hall'],
      image: './assets/images/branches/malhaur-1.jpg',
      galleryImage: './assets/images/branches/malhaur-0.jpg',
      mapX: 85,
      mapY: 76,
      mapsQuery: 'Olympia Ofitzone Sangraaj Tower Malhaur Gomti Nagar Lucknow',
    },
    {
      id: 'mulayam-nagar',
      name: 'Mulayam Nagar',
      shortName: 'Mulayam Nagar',
      zone: 'Indira Nagar & East',
      address:
        'D.K Pulse Apartments Plaza, Mulayam Nagar, Ismailganj, Kamta, Lucknow, UP 226028',
      pincode: '226028',
      phone: '+91 79857 26376',
      secondaryPhone: '+91 93074 13571',
      hours: '5:30 AM – 10:00 PM',
      highlights: ['Strength & Conditioning', 'Dedicated Trainers', 'Easy Parking'],
      image: './assets/images/branches/mulayam-nagar-0.jpg',
      galleryImage: './assets/images/branches/mulayam-nagar-1.jpg',
      mapX: 79,
      mapY: 58,
      mapsQuery:
        'Olympia Ofitzone DK Pulse Apartments Plaza Mulayam Nagar Kamta Lucknow',
    },
    {
      id: 'tedhipuliya',
      name: 'Tedhipuliya',
      shortName: 'Tedhipuliya',
      zone: 'Jankipuram & North',
      address:
        'Prabha Complex, beside Citykart, Tedhipuliya, Jankipuram, Lucknow, UP 226021',
      pincode: '226021',
      phone: '+91 90263 29811',
      secondaryPhone: '+91 93074 13571',
      hours: '5:30 AM – 10:00 PM',
      highlights: ['Warm Wood Interiors', 'Pro Bodyline Fleet', 'Hypertrophy Coaching'],
      image: './assets/images/branches/tedhipuliya-0.jpg',
      galleryImage: './assets/images/branches/tedhipuliya-1.jpg',
      mapX: 54,
      mapY: 36,
      mapsQuery:
        'Olympia Ofitzone Prabha Complex Tedhipuliya Jankipuram Lucknow',
    },
    {
      id: 'tiwari-chouraha',
      name: 'Tiwari Chouraha / Jankipuram Ext.',
      shortName: 'Tiwari Chouraha',
      zone: 'Jankipuram & North',
      address:
        'Dwivedi Complex, Tiwari Chauraha, Sita Vihar Colony, Jankipuram Extension, Lucknow, UP 226021',
      pincode: '226021',
      phone: '+91 90262 32230',
      secondaryPhone: '+91 93074 13571',
      hours: '5:30 AM – 10:00 PM',
      highlights: [
        'Power Racks & Squat Bays',
        'Community Atmosphere',
        'Full Cardio Line',
      ],
      image: './assets/images/branches/tiwari-chouraha-0.jpg',
      galleryImage: './assets/images/branches/tiwari-chouraha-1.jpg',
      mapX: 61,
      mapY: 18,
      mapsQuery:
        'Olympia Ofitzone Dwivedi Complex Tiwari Chauraha Jankipuram Extension Lucknow',
    },
    {
      id: 'madiyaon',
      name: 'Madiyaon',
      shortName: 'Madiyaon',
      zone: 'Jankipuram & North',
      address:
        'Super Market, Maha Laxmi Tiraha, Mohibullapur, Madiyanva, Lucknow, UP 226021',
      pincode: '226021',
      phone: '+91 99561 68577',
      secondaryPhone: '+91 93074 13571',
      hours: '5:30 AM – 10:00 PM',
      highlights: ['Cardio Treadmill Bank', 'Strength Circuit', 'Certified Coaches'],
      image: './assets/images/branches/madiyaon-0.jpg',
      galleryImage: './assets/images/branches/madiyaon-1.jpg',
      mapX: 37,
      mapY: 20,
      mapsQuery: 'Olympia Ofitzone Maha Laxmi Tiraha Madiyaon Lucknow',
    },
    {
      id: 'bharatnagar',
      name: 'Bharatnagar',
      shortName: 'Bharatnagar',
      zone: 'Sitapur Rd & IIM',
      address:
        'Pandey Complex, Plot No. 1, Maharaja Agrasen Marg, Sitapur Rd, Mohibullapur, Lucknow, UP 226020',
      pincode: '226020',
      phone: '+91 73551 97863',
      secondaryPhone: '+91 93074 13571',
      hours: '5:30 AM – 10:00 PM',
      highlights: ['Sitapur Rd Access', 'Free Weights Arena', 'Beginner Onboarding'],
      image: './assets/images/branches/bharatnagar-0.png',
      galleryImage: './assets/images/branches/bharatnagar-1.jpg',
      mapX: 29,
      mapY: 39,
      mapsQuery:
        'Olympia Ofitzone Pandey Complex Bharatnagar Sitapur Road Lucknow',
    },
    {
      id: 'faizullaganj',
      name: 'Faizullaganj',
      shortName: 'Faizullaganj',
      zone: 'Sitapur Rd & IIM',
      address:
        'Ghaila Rd, in front of Judwa Mandir, Sant Kabir Nagar, Keshav Nagar 2, Faizullaganj, Lucknow, UP 226013',
      pincode: '226013',
      phone: '+91 63944 65634',
      secondaryPhone: '+91 93074 13571',
      hours: '5:30 AM – 10:00 PM',
      highlights: ['Neighborhood Hub', 'Personal Training', 'Mobility & Core'],
      image: './assets/images/branches/faizullaganj-0.png',
      galleryImage: './assets/images/branches/faizullaganj-1.png',
      mapX: 21,
      mapY: 56,
      mapsQuery: 'Olympia Ofitzone Ghaila Road Faizullaganj Lucknow',
    },
    {
      id: 'iim',
      name: 'IIM Road',
      shortName: 'IIM Road',
      zone: 'Sitapur Rd & IIM',
      address: 'IIM Rd, near Parinay Guest House, Bhitauli, Lucknow, UP 226013',
      pincode: '226013',
      phone: '+91 92368 10190',
      secondaryPhone: '+91 93074 13571',
      hours: '5:30 AM – 10:00 PM',
      highlights: ['Near IIM Lucknow', 'Athletic Turf & Racks', 'Flexible Timings'],
      image: './assets/images/branches/iim-0.jpg',
      galleryImage: './assets/images/branches/iim-1.jpg',
      mapX: 14,
      mapY: 28,
      mapsQuery: 'Olympia Ofitzone IIM Road Bhitauli Lucknow',
    },
  ];

  var TRAINING_PROGRAMS = [
    {
      id: 'strength-hypertrophy',
      number: '01',
      title: 'Strength & Hypertrophy',
      category: 'Strength',
      duration: '60–75 min',
      intensity: 'Progressive Load',
      audience: 'Bodybuilders & Lifters',
      summary:
        'Calibrated Olympic barbells, heavy plate-loaded leverage machines, and progressive overload programming designed for serious muscle growth and raw strength.',
      focusPoints: [
        'Olympic Platforms & Squat Bays',
        'Full Dumbbell Runs up to 50kg+',
        'Biomechanics & Form Coaching',
      ],
      image: './assets/images/branches/indira-nagar-0.png',
    },
    {
      id: 'athletic-conditioning',
      number: '02',
      title: 'Athletic & Functional Turf',
      category: 'Athletic',
      duration: '45–60 min',
      intensity: 'High Output',
      audience: 'Athletes & Students',
      summary:
        'Build explosive power, core stability, and work capacity through battle ropes, kettlebell complexes, sled work, and metabolic intervals.',
      focusPoints: [
        'Functional Training Turf',
        'Speed & Agility Conditioning',
        'Sport-Specific Mobility',
      ],
      image: './assets/images/ofitzone_1.jpg',
    },
    {
      id: 'body-recomp',
      number: '03',
      title: 'Fat Loss & Body Recomposition',
      category: 'Conditioning',
      duration: '50 min',
      intensity: 'Sustainable Pace',
      audience: '18–35 Young Professionals',
      summary:
        'Structured resistance training paired with commercial cardio decks and sustainable Indian nutrition guidance so fat stays off without burnout.',
      focusPoints: [
        'Dedicated Treadmill & Spin Zones',
        'Weekly Progress Check-ins',
        'Practical Nutrition Habit Plans',
      ],
      image: './assets/images/branches/madiyaon-0.jpg',
    },
    {
      id: 'personal-coaching',
      number: '04',
      title: '1-on-1 Personal Coaching',
      category: 'Wellness',
      duration: 'Custom Schedule',
      intensity: 'Tailored to You',
      audience: 'Beginners & Competitors',
      summary:
        'Work directly with certified Olympia coaches for posture correction, beginner onboarding, contest prep, or injury-safe return to lifting.',
      focusPoints: [
        'Dedicated Floor Coach',
        'Custom Split & Recovery Tracking',
        'All-Center Access Options',
      ],
      image: './assets/images/branches/tedhipuliya-0.jpg',
    },
  ];

  var GALLERY_ITEMS = [
    {
      id: 'g-1',
      title: 'Warm Wood Strength Arena',
      branch: 'Tedhipuliya Center',
      category: 'Training Floors',
      caption:
        'Spacious Pro Bodyline strength machines framed by natural wood columns and calm lighting.',
      image: './assets/images/branches/tedhipuliya-0.jpg',
    },
    {
      id: 'g-2',
      title: 'Olympic Lifting & Free Weights',
      branch: 'Indira Nagar Center',
      category: 'Strength & Iron',
      caption:
        'Calibrated bumper plates, deadlift platform, and heavy dumbbell racks built for serious lifters.',
      image: './assets/images/branches/indira-nagar-0.png',
    },
    {
      id: 'g-3',
      title: 'Ram Ram Bank Flagship Floor',
      branch: 'Ram Ram Bank HO',
      category: 'Training Floors',
      caption:
        'Our Aliganj Head Office floor with natural wood-finish flooring, mirrors, and guided strength bays.',
      image: './assets/images/branches/ram-ram-bank-0.jpg',
    },
    {
      id: 'g-4',
      title: 'Signature Welcome Reception',
      branch: 'Olympia Club Lounge',
      category: 'Club Receptions',
      caption:
        'Warm fluted wood interiors and welcoming front-desk onboarding across our Lucknow centers.',
      image: './assets/images/ofitzone_8.png',
    },
    {
      id: 'g-5',
      title: 'Campus Strength & Machine Bay',
      branch: 'BBD University Road',
      category: 'Strength & Iron',
      caption:
        'Full-scale plate-loaded machines serving students and athletes along Faizabad Road.',
      image: './assets/images/branches/bbd-0.jpg',
    },
    {
      id: 'g-6',
      title: 'Functional & Turf Studio',
      branch: 'Olympia Conditioning Hall',
      category: 'Cardio & Turf',
      caption:
        'Open turf zone for battle ropes, mobility flows, core conditioning, and athletic drills.',
      image: './assets/images/ofitzone_1.jpg',
    },
    {
      id: 'g-7',
      title: 'Jankipuram Power & Squat Zone',
      branch: 'Tiwari Chouraha',
      category: 'Training Floors',
      caption:
        'Multi-station racks and free weights bustling with morning and evening lifters.',
      image: './assets/images/branches/tiwari-chouraha-0.jpg',
    },
    {
      id: 'g-8',
      title: 'Gomti Nagar Cable & Pulley Line',
      branch: 'Malhaur Center',
      category: 'Strength & Iron',
      caption:
        'Precision cable stacks and isolation stations at Sangraaj Tower, Malhaur.',
      image: './assets/images/branches/malhaur-1.jpg',
    },
  ];

  var MILESTONES = [
    {
      year: '2000',
      title: 'First Lucknow Health Club',
      detail:
        'Opened as a single neighborhood health and fitness centre built on community discipline and honest coaching.',
    },
    {
      year: '2012',
      title: 'City-Wide Expansion',
      detail:
        'Expanded across Aliganj, Indira Nagar, and Kapoorthala to bring reliable strength floors within reach of students and families.',
    },
    {
      year: '2020',
      title: 'City-Wide Club Presence',
      detail:
        'Became Lucknow’s largest homegrown gym and wellness network, mentoring generations of lifters and athletes.',
    },
    {
      year: 'Today',
      title: '25,000+ Members · 18 Centers',
      detail:
        'Serving over 25,000+ members across 18 centers in Lucknow with well-maintained equipment and certified coaches.',
    },
  ];

  var CORE_LEADERSHIP = [
    { name: 'Anupama Singh', role: 'Core Leadership' },
    { name: 'Ram Kumar Singh', role: 'Core Leadership' },
    { name: 'Rachel Singh', role: 'Core Leadership' },
    { name: 'Shivani Singh', role: 'Core Leadership' },
    { name: 'Ankit Singh', role: 'Core Leadership' },
    { name: 'Amit Singh', role: 'Core Leadership' },
    { name: 'Stuti Singh', role: 'Core Leadership' },
    { name: 'Vinay Diwakar', role: 'Core Leadership' },
  ];

  var MEMBER_REVIEWS = [
    {
      id: 'r1',
      name: 'Aarav Verma',
      handle: 'BBD University Student',
      role: 'Natural Lifter · 2 Years',
      branch: 'BBD Center',
      date: '14 Oct, 2025',
      quote:
        'Started right after college admissions with zero lifting experience. The coaches corrected my squat and deadlift form from week one, and the atmosphere feels calm and focused.',
      cardBg: '#DDE6D9',
      textColor: '#171411',
      mutedColor: '#485445',
    },
    {
      id: 'r2',
      name: 'Ritika Srivastava',
      handle: 'Software Engineer · 26',
      role: 'Strength & Conditioning',
      branch: 'Indira Nagar',
      date: '03 Jan, 2026',
      quote:
        'Clean floors, respectful crowd, and zero gym-bro intimidation. Having a branch ten minutes from home made my 6:30 AM sessions the best part of my day.',
      cardBg: '#EADBC5',
      textColor: '#171411',
      mutedColor: '#5B4C3A',
    },
    {
      id: 'r3',
      name: 'Karan Thakur',
      handle: 'District Powerlifter · 24',
      role: 'Competitive Strength Athlete',
      branch: 'Ram Ram Bank HO',
      date: '22 Feb, 2026',
      quote:
        'Finding real Olympic bars, calibrated plates, and trainers who actually understand progressive overload in Aliganj is rare. Olympia Ofitzone has been my home base since 2022.',
      cardBg: '#B84A39',
      textColor: '#F7F3EC',
      mutedColor: '#F3D6CE',
      isDark: true,
    },
    {
      id: 'r4',
      name: 'Prashant Mishra',
      handle: 'IIM Road Member · 29',
      role: 'Body Recomposition',
      branch: 'IIM Road',
      date: '11 May, 2026',
      quote:
        'Dropped 14 kg over eight months while keeping my strength up. The staff remembers your name, checks in when you miss a week, and keeps every machine maintained.',
      cardBg: '#C8B89E',
      textColor: '#171411',
      mutedColor: '#4B4134',
    },
    {
      id: 'r5',
      name: 'Neha Tiwari',
      handle: 'Postgrad Student · 22',
      role: 'Functional & Mobility',
      branch: 'Tedhipuliya',
      date: '19 Aug, 2026',
      quote:
        'Warm interiors, great ventilation, and genuinely supportive coaches. My energy levels and posture improved within the first month of joining.',
      cardBg: '#8EA38B',
      textColor: '#141713',
      mutedColor: '#2B3629',
    },
  ];

  var dataExport = {
    BRAND_CONTACT: BRAND_CONTACT,
    ZONES: ZONES,
    GALLERY_CATEGORIES: GALLERY_CATEGORIES,
    INTEREST_OPTIONS: INTEREST_OPTIONS,
    TIME_SLOTS: TIME_SLOTS,
    LUCKNOW_CENTERS: LUCKNOW_CENTERS,
    TRAINING_PROGRAMS: TRAINING_PROGRAMS,
    GALLERY_ITEMS: GALLERY_ITEMS,
    MILESTONES: MILESTONES,
    CORE_LEADERSHIP: CORE_LEADERSHIP,
    MEMBER_REVIEWS: MEMBER_REVIEWS,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = dataExport;
  }
  if (root) {
    root.OfitzoneData = dataExport;
  }
})(typeof window !== 'undefined' ? window : null);
