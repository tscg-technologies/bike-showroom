/**
 * Fictional Demo Vehicle Catalog for Bike Showroom
 * All models, prices, and specifications are illustrative demo data only.
 */
window.SHOWROOM_VEHICLES = [
  {
    id: 'veloce-r300',
    name: 'Veloce R300 Sport',
    tagline: 'Track-inspired aerodynamic fairing with sharp street agility',
    type: 'Motorcycle',
    category: 'Sport Bikes',
    categorySlug: 'sport',
    ridingStyle: 'Performance Riding',
    engineCc: 298,
    engineDisplay: '298 cc',
    power: '34.5 PS @ 9,500 rpm',
    torque: '27.8 Nm @ 7,500 rpm',
    fuelType: 'Petrol',
    transmission: '6-Speed Manual',
    mileage: '32 km/l (Illustrative)',
    mileageNum: 32,
    price: 248000,
    topSpeed: '154 km/h (Demo)',
    kerbWeight: '164 kg',
    seatHeight: '795 mm',
    fuelCapacity: '14 Litres',
    brakes: 'Dual-Channel ABS Disc',
    suspension: 'USD Front Forks / Monoshock',
    displayCluster: 'Full-Colour 5" TFT Telemetry',
    featured: true,
    popularScooter: false,
    image: 'assets/images/sport-bike.webp',
    gallery: [
      'assets/images/sport-bike.webp',
      'assets/images/bike-side-view.webp',
      'assets/images/bike-front-view.webp',
      'assets/images/bike-dashboard.webp',
      'assets/images/bike-engine-detail.webp'
    ],
    colors: [
      { name: 'Graphite Cyan', hex: '#00B8D9' },
      { name: 'Stealth Matte', hex: '#20252B' },
      { name: 'Ice Silver', hex: '#C7D3DF' }
    ],
    highlights: [
      'Assist & slipper clutch for smooth downshifts',
      'LED projector twin-beam headlamp with DRLs',
      'Three illustrative ride modes: Rain, Street, Track'
    ]
  },
  {
    id: 'strada-nx-250',
    name: 'Strada NX 250',
    tagline: 'Nimble streetfighter built for crisp city acceleration',
    type: 'Motorcycle',
    category: 'Street Bikes',
    categorySlug: 'street',
    ridingStyle: 'City Riding',
    engineCc: 249,
    engineDisplay: '249 cc',
    power: '26.2 PS @ 8,750 rpm',
    torque: '22.4 Nm @ 7,000 rpm',
    fuelType: 'Petrol',
    transmission: '6-Speed Manual',
    mileage: '38 km/l (Illustrative)',
    mileageNum: 38,
    price: 184000,
    topSpeed: '138 km/h (Demo)',
    kerbWeight: '154 kg',
    seatHeight: '790 mm',
    fuelCapacity: '13.5 Litres',
    brakes: 'Dual-Channel ABS Disc',
    suspension: 'Telescopic Forks / Preload Monoshock',
    displayCluster: 'Inverted LCD Digital Console',
    featured: true,
    popularScooter: false,
    image: 'assets/images/street-bike.webp',
    gallery: [
      'assets/images/street-bike.webp',
      'assets/images/bike-side-view.webp',
      'assets/images/bike-front-view.webp',
      'assets/images/bike-dashboard.webp',
      'assets/images/bike-engine-detail.webp'
    ],
    colors: [
      { name: 'Electric Cyan', hex: '#00B8D9' },
      { name: 'Obsidian Grey', hex: '#374151' },
      { name: 'Arctic White', hex: '#E5E7EB' }
    ],
    highlights: [
      'Upright wide handlebar for effortless urban filtering',
      'Liquid-cooled single-cylinder architecture',
      'USB-C fast charging cockpit port'
    ]
  },
  {
    id: 'horizon-c400',
    name: 'Horizon C400 Cruiser',
    tagline: 'Low-slung highway stance with relaxed torque delivery',
    type: 'Motorcycle',
    category: 'Cruiser Bikes',
    categorySlug: 'cruiser',
    ridingStyle: 'Long-Distance Touring',
    engineCc: 398,
    engineDisplay: '398 cc',
    power: '31.0 PS @ 6,500 rpm',
    torque: '36.5 Nm @ 4,200 rpm',
    fuelType: 'Petrol',
    transmission: '6-Speed Assist & Slipper',
    mileage: '29 km/l (Illustrative)',
    mileageNum: 29,
    price: 275000,
    topSpeed: '142 km/h (Demo)',
    kerbWeight: '189 kg',
    seatHeight: '745 mm',
    fuelCapacity: '16 Litres',
    brakes: 'Dual-Channel ABS Disc',
    suspension: '41mm Telescopic / Twin Gas Shocks',
    displayCluster: 'Twin-Pod Semi-Digital Cluster',
    featured: true,
    popularScooter: false,
    image: 'assets/images/cruiser-bike.webp',
    gallery: [
      'assets/images/cruiser-bike.webp',
      'assets/images/bike-side-view.webp',
      'assets/images/bike-front-view.webp',
      'assets/images/bike-dashboard.webp',
      'assets/images/bike-engine-detail.webp'
    ],
    colors: [
      { name: 'Midnight Graphite', hex: '#20252B' },
      { name: 'Coastal Cyan', hex: '#00B8D9' },
      { name: 'Slate Bronze', hex: '#78716C' }
    ],
    highlights: [
      'Low 745 mm saddle height for confident footing',
      'Forward-set footpegs and sculpted touring seat',
      'High low-end torque tuned for highway cruising'
    ]
  },
  {
    id: 'metroline-125',
    name: 'Metroline 125',
    tagline: 'Dependable daily commuter tuned for Indian city efficiency',
    type: 'Motorcycle',
    category: 'Commuter Bikes',
    categorySlug: 'commuter',
    ridingStyle: 'Daily Commuting',
    engineCc: 125,
    engineDisplay: '124.7 cc',
    power: '10.8 PS @ 7,500 rpm',
    torque: '10.9 Nm @ 6,000 rpm',
    fuelType: 'Petrol',
    transmission: '5-Speed Manual',
    mileage: '64 km/l (Illustrative)',
    mileageNum: 64,
    price: 92500,
    topSpeed: '98 km/h (Demo)',
    kerbWeight: '117 kg',
    seatHeight: '785 mm',
    fuelCapacity: '11 Litres',
    brakes: 'Front Disc / Rear Drum CBS',
    suspension: 'Telescopic / 5-Step Adjustable Twin Shock',
    displayCluster: 'Eco-Assist Digital Meter',
    featured: true,
    popularScooter: false,
    image: 'assets/images/commuter-bike.webp',
    gallery: [
      'assets/images/commuter-bike.webp',
      'assets/images/bike-side-view.webp',
      'assets/images/bike-front-view.webp',
      'assets/images/bike-dashboard.webp',
      'assets/images/bike-engine-detail.webp'
    ],
    colors: [
      { name: 'Graphite Black', hex: '#20252B' },
      { name: 'Cyan Streak', hex: '#00B8D9' },
      { name: 'Cool Silver', hex: '#94A3B8' }
    ],
    highlights: [
      'Silent-start AC generator with idle stop-go tech',
      'Long flat seat tailored for daily pillion comfort',
      'Tubeless tyres and reinforced alloy wheels'
    ]
  },
  {
    id: 'terrax-450',
    name: 'TerraX 450 Adventure',
    tagline: 'Flagship all-road tourer built for ghats, highways, and trails',
    type: 'Motorcycle',
    category: 'Cruiser Bikes',
    categorySlug: 'cruiser',
    ridingStyle: 'Long-Distance Touring',
    engineCc: 448,
    engineDisplay: '448 cc',
    power: '41.0 PS @ 8,000 rpm',
    torque: '40.0 Nm @ 5,800 rpm',
    fuelType: 'Petrol',
    transmission: '6-Speed Manual',
    mileage: '28 km/l (Illustrative)',
    mileageNum: 28,
    price: 318000,
    topSpeed: '158 km/h (Demo)',
    kerbWeight: '194 kg',
    seatHeight: '825 mm',
    fuelCapacity: '17.5 Litres',
    brakes: 'Switchable Dual-Channel ABS',
    suspension: 'Long-Travel USD Forks / Linkage Monoshock',
    displayCluster: '6" Navigation-Ready TFT Screen',
    featured: true,
    popularScooter: false,
    image: 'assets/images/featured-motorcycle.webp',
    gallery: [
      'assets/images/featured-motorcycle.webp',
      'assets/images/bike-side-view.webp',
      'assets/images/bike-front-view.webp',
      'assets/images/bike-dashboard.webp',
      'assets/images/bike-engine-detail.webp'
    ],
    colors: [
      { name: 'Cyan Expedition', hex: '#00B8D9' },
      { name: 'Graphite Slate', hex: '#20252B' }
    ],
    highlights: [
      'Tall touring windscreen and luggage rack mounts',
      '210 mm ground clearance for rough tarmac and trails',
      'Switchable rear ABS for controlled gravel riding'
    ]
  },
  {
    id: 'voyager-gt-350',
    name: 'Voyager GT 350',
    tagline: 'Balanced sport-touring ergonomics with generous wind protection',
    type: 'Motorcycle',
    category: 'Cruiser Bikes',
    categorySlug: 'cruiser',
    ridingStyle: 'Long-Distance Touring',
    engineCc: 349,
    engineDisplay: '349 cc',
    power: '24.5 PS @ 6,250 rpm',
    torque: '29.5 Nm @ 4,000 rpm',
    fuelType: 'Petrol',
    transmission: '5-Speed Manual',
    mileage: '34 km/l (Illustrative)',
    mileageNum: 34,
    price: 229000,
    topSpeed: '128 km/h (Demo)',
    kerbWeight: '181 kg',
    seatHeight: '780 mm',
    fuelCapacity: '15 Litres',
    brakes: 'Dual-Channel ABS Disc',
    suspension: 'Telescopic Forks / Twin Shocks',
    displayCluster: 'Analog-Digital Touring Pod',
    featured: false,
    popularScooter: false,
    image: 'assets/images/touring-bike.webp',
    gallery: [
      'assets/images/touring-bike.webp',
      'assets/images/bike-side-view.webp',
      'assets/images/bike-front-view.webp',
      'assets/images/bike-dashboard.webp',
      'assets/images/bike-engine-detail.webp'
    ],
    colors: [
      { name: 'Deep Graphite', hex: '#20252B' },
      { name: 'Aqua Touring', hex: '#00B8D9' }
    ],
    highlights: [
      'Plush dual-density touring seat for weekend escapes',
      'Integrated pillion backrest and USB socket',
      'Balanced mid-range pull for effortless overtakes'
    ]
  },
  {
    id: 'kinetix-rr-380',
    name: 'Kinetix RR 380',
    tagline: 'Sharp track geometry with quickshifter precision',
    type: 'Motorcycle',
    category: 'Sport Bikes',
    categorySlug: 'sport',
    ridingStyle: 'Performance Riding',
    engineCc: 379,
    engineDisplay: '379 cc',
    power: '43.5 PS @ 9,800 rpm',
    torque: '35.2 Nm @ 7,800 rpm',
    fuelType: 'Petrol',
    transmission: '6-Speed Quickshifter',
    mileage: '27 km/l (Illustrative)',
    mileageNum: 27,
    price: 342000,
    topSpeed: '169 km/h (Demo)',
    kerbWeight: '168 kg',
    seatHeight: '810 mm',
    fuelCapacity: '14.5 Litres',
    brakes: 'Cornering ABS Radial Disc',
    suspension: 'Adjustable USD Forks / Gas Monoshock',
    displayCluster: 'Track Lap-Timer TFT Display',
    featured: true,
    popularScooter: false,
    image: 'assets/images/performance-bike.webp',
    gallery: [
      'assets/images/performance-bike.webp',
      'assets/images/bike-side-view.webp',
      'assets/images/bike-front-view.webp',
      'assets/images/bike-dashboard.webp',
      'assets/images/bike-engine-detail.webp'
    ],
    colors: [
      { name: 'Cyan Apex', hex: '#00B8D9' },
      { name: 'Carbon Graphite', hex: '#15191E' }
    ],
    highlights: [
      'Bi-directional quickshifter for clutchless shifts',
      'Lightweight trellis chassis with radial front calliper',
      'Aero winglets and split clip-on handlebars'
    ]
  },
  {
    id: 'aeris-125',
    name: 'Aeris 125 Scooter',
    tagline: 'Refined urban scooter with generous under-seat storage',
    type: 'Scooter',
    category: 'Scooters',
    categorySlug: 'scooters',
    ridingStyle: 'City Riding',
    engineCc: 125,
    engineDisplay: '124.8 cc',
    power: '9.4 PS @ 7,000 rpm',
    torque: '10.6 Nm @ 5,500 rpm',
    fuelType: 'Petrol',
    transmission: 'CVT Automatic',
    mileage: '54 km/l (Illustrative)',
    mileageNum: 54,
    price: 96000,
    topSpeed: '92 km/h (Demo)',
    kerbWeight: '108 kg',
    seatHeight: '770 mm',
    fuelCapacity: '5.5 Litres',
    brakes: 'Front Disc / Rear Drum CBS',
    suspension: 'Telescopic Front / Hydraulic Rear',
    displayCluster: 'Bluetooth-Ready Digital Pod',
    featured: false,
    popularScooter: true,
    image: 'assets/images/scooter-model.webp',
    gallery: [
      'assets/images/scooter-model.webp',
      'assets/images/bike-front-view.webp',
      'assets/images/bike-dashboard.webp',
      'assets/images/bike-accessories.webp',
      'assets/images/bike-side-view.webp'
    ],
    colors: [
      { name: 'Ice Cyan', hex: '#A8EAF3' },
      { name: 'Graphite Matte', hex: '#20252B' },
      { name: 'Pearl White', hex: '#F8FAFC' }
    ],
    highlights: [
      '22-litre under-seat bay with LED boot light',
      'External front fuel filler cap for quick stops',
      '12-inch alloy wheels for pothole stability'
    ]
  },
  {
    id: 'cityzip-110',
    name: 'CityZip 110',
    tagline: 'Featherlight everyday scooter designed for effortless parking',
    type: 'Scooter',
    category: 'Scooters',
    categorySlug: 'scooters',
    ridingStyle: 'Daily Commuting',
    engineCc: 110,
    engineDisplay: '109.5 cc',
    power: '8.1 PS @ 7,250 rpm',
    torque: '9.0 Nm @ 5,500 rpm',
    fuelType: 'Petrol',
    transmission: 'CVT Automatic',
    mileage: '59 km/l (Illustrative)',
    mileageNum: 59,
    price: 81500,
    topSpeed: '85 km/h (Demo)',
    kerbWeight: '101 kg',
    seatHeight: '760 mm',
    fuelCapacity: '5.2 Litres',
    brakes: 'Combined Braking System (CBS)',
    suspension: 'Telescopic Front / Coil Spring Rear',
    displayCluster: 'Clear Analog-Eco Console',
    featured: false,
    popularScooter: true,
    image: 'assets/images/urban-scooter.webp',
    gallery: [
      'assets/images/urban-scooter.webp',
      'assets/images/bike-front-view.webp',
      'assets/images/bike-dashboard.webp',
      'assets/images/bike-accessories.webp',
      'assets/images/bike-side-view.webp'
    ],
    colors: [
      { name: 'Electric Cyan', hex: '#00B8D9' },
      { name: 'Urban Slate', hex: '#334155' }
    ],
    highlights: [
      'Ultra-light 101 kg kerb weight for all riders',
      'Wide flat floorboard for grocery & laptop bags',
      'Low-maintenance silent starter system'
    ]
  },
  {
    id: 'voltglide-evx',
    name: 'VoltGlide EV-X',
    tagline: 'Zero-tailpipe electric scooter with smart fast-charge battery',
    type: 'Electric',
    category: 'Electric Two-Wheelers',
    categorySlug: 'electric',
    ridingStyle: 'Electric Mobility',
    engineCc: 0,
    engineDisplay: '4.2 kW Hub Motor',
    power: '4.2 kW Peak (3.4 kWh Li-Ion)',
    torque: '24 Nm Instant Wheel Torque',
    fuelType: 'Electric',
    transmission: 'Single-Speed Direct Drive',
    mileage: '135 km / charge (Illustrative)',
    mileageNum: 135,
    price: 134000,
    topSpeed: '90 km/h (Demo)',
    kerbWeight: '112 kg',
    seatHeight: '775 mm',
    fuelCapacity: '3.4 kWh Battery (0–80% in 2.8 hrs)',
    brakes: 'Dual Disc with Regenerative Braking',
    suspension: 'Telescopic Front / Dual Rear Shock',
    displayCluster: '7" Touch Connected Smart Display',
    featured: false,
    popularScooter: true,
    image: 'assets/images/electric-scooter.webp',
    gallery: [
      'assets/images/electric-scooter.webp',
      'assets/images/bike-dashboard.webp',
      'assets/images/bike-front-view.webp',
      'assets/images/bike-accessories.webp',
      'assets/images/bike-side-view.webp'
    ],
    colors: [
      { name: 'Cyan Pulse', hex: '#00B8D9' },
      { name: 'Graphite Core', hex: '#20252B' },
      { name: 'Frost White', hex: '#F1F5F9' }
    ],
    highlights: [
      'IP67 weather-sealed battery pack for Indian monsoons',
      'Reverse park-assist and hill-hold control',
      'Eco, City, and Warp illustrative riding modes'
    ]
  },
  {
    id: 'voltspark-r-ev',
    name: 'VoltSpark R-EV',
    tagline: 'Sporty electric commuter scooter with dual-battery range',
    type: 'Electric',
    category: 'Electric Two-Wheelers',
    categorySlug: 'electric',
    ridingStyle: 'Electric Mobility',
    engineCc: 0,
    engineDisplay: '5.5 kW Mid-Drive',
    power: '5.5 kW Peak (4.0 kWh Pack)',
    torque: '28 Nm Instant Torque',
    fuelType: 'Electric',
    transmission: 'Belt Direct Drive',
    mileage: '160 km / charge (Illustrative)',
    mileageNum: 160,
    price: 158000,
    topSpeed: '102 km/h (Demo)',
    kerbWeight: '118 kg',
    seatHeight: '780 mm',
    fuelCapacity: '4.0 kWh Battery (0–80% in 3.0 hrs)',
    brakes: 'Dual-Channel ABS Disc + Regen',
    suspension: 'Front Telescopic / Monoshock Rear',
    displayCluster: 'Connected TFT + OTA Telemetry',
    featured: false,
    popularScooter: true,
    image: 'assets/images/electric-scooter.webp',
    gallery: [
      'assets/images/electric-scooter.webp',
      'assets/images/bike-dashboard.webp',
      'assets/images/bike-front-view.webp',
      'assets/images/bike-side-view.webp',
      'assets/images/bike-accessories.webp'
    ],
    colors: [
      { name: 'Electric Cyan', hex: '#00B8D9' },
      { name: 'Stealth Graphite', hex: '#15191E' }
    ],
    highlights: [
      'Removable portable dual-cell battery architecture',
      '160 km illustrative certified range per charge',
      'Keyless NFC tap-to-unlock convenience'
    ]
  }
];

window.SHOWROOM_CATEGORIES = [
  {
    name: 'Sport Bikes',
    slug: 'sport',
    description: 'Full-faired aerodynamics and crisp track-tuned dynamics.',
    icon: 'zap'
  },
  {
    name: 'Street Bikes',
    slug: 'street',
    description: 'Agile upright nakeds built for vibrant city streets.',
    icon: 'compass'
  },
  {
    name: 'Cruiser Bikes',
    slug: 'cruiser',
    description: 'Relaxed ergonomics and torquey highway tourers.',
    icon: 'navigation'
  },
  {
    name: 'Commuter Bikes',
    slug: 'commuter',
    description: 'High-mileage daily companions with low upkeep.',
    icon: 'shield'
  },
  {
    name: 'Scooters',
    slug: 'scooters',
    description: 'Twist-and-go automatic convenience for every rider.',
    icon: 'wind'
  },
  {
    name: 'Electric Two-Wheelers',
    slug: 'electric',
    description: 'Silent, connected, zero-tailpipe urban mobility.',
    icon: 'battery'
  }
];

window.SHOWROOM_STYLES = [
  {
    num: '01',
    name: 'Daily Commuting',
    summary: 'Light handling and high illustrative fuel efficiency for everyday office & campus runs.'
  },
  {
    num: '02',
    name: 'City Riding',
    summary: 'Punchy mid-range torque and upright posture tailored for urban traffic.'
  },
  {
    num: '03',
    name: 'Long-Distance Touring',
    summary: 'Plush seating, bigger tanks, and relaxed cruising stability for weekend highways.'
  },
  {
    num: '04',
    name: 'Performance Riding',
    summary: 'Sharp chassis geometry, USD suspension, and high-revving precision.'
  },
  {
    num: '05',
    name: 'Electric Mobility',
    summary: 'Instant torque, smart displays, and whisper-quiet charging at home.'
  }
];

window.SHOWROOM_FAQS = [
  {
    category: 'Demo Showroom',
    question: 'Are the motorcycles, scooters, and prices on this website real?',
    answer: 'No. Bike Showroom is a fictional demo website created for showcase purposes. All vehicle names, specifications, prices, addresses, and contact details are illustrative demo placeholders.'
  },
  {
    category: 'Test Ride',
    question: 'How does the Demo Test Ride Booking form work?',
    answer: 'Select your preferred demo two-wheeler, choose a future date and time slot, and submit your details. The booking request is validated client-side and stored locally in your browser via LocalStorage so you can preview your demo schedule.'
  },
  {
    category: 'Compare',
    question: 'How many vehicles can I compare side by side?',
    answer: 'You can add up to 3 demo vehicles to your comparison tray from any catalog or vehicle detail page. Open the Compare Bikes page to inspect price, engine capacity, illustrative mileage, fuel type, transmission, and more.'
  },
  {
    category: 'Electric',
    question: 'Do you showcase electric two-wheelers alongside petrol models?',
    answer: 'Yes! Visit our Electric Two-Wheelers page or filter by Electric in All Bikes to explore fictional EV models such as VoltGlide EV-X and VoltSpark R-EV with illustrative battery range and charging figures.'
  },
  {
    category: 'Pricing',
    question: 'What does "Demo Ex-Showroom Price" mean?',
    answer: 'It indicates an illustrative starting figure in Indian Rupees (₹) used strictly to demonstrate showroom pricing layouts, filtering, and side-by-side comparison. It does not represent an actual dealership quote.'
  },
  {
    category: 'Showroom',
    question: 'Is Bike Showroom affiliated with any motorcycle manufacturer?',
    answer: 'No. All designs, names, and specifications are completely original fictional demo data with no affiliation to any real motorcycle or scooter brand.'
  }
];

window.formatINR = function formatINR(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
};
