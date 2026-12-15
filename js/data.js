/**
 * HA Property — Sample Inventory, Bengaluru Locations, Sample Testimonials & Unified Data Store
 * --------------------------------------------------------------------------------------------
 * Note: All listings and testimonials below are clearly labelled SAMPLE PREVIEW DATA.
 * Replace with verified live inventory, RERA numbers, and real client reviews before launch.
 */
(function () {
  const SEED_PROPERTIES = [
    {
      id: 'courtyard-villa',
      k: 'villa',
      listingType: 'sale',
      n: 'The Courtyard Villa',
      loc: 'Whitefield',
      area: 'Off Varthur Road, Whitefield',
      bhk: '4 BHK',
      beds: 4,
      baths: 4,
      sq: 4650,
      cr: 7.6,
      por: false,
      st: 'Ready to move',
      featured: true,
      createdAt: '2026-12-01T10:00:00Z',
      rera: 'OC received · Sample Ref',
      verifiedMapQuery: 'Varthur Road, Whitefield, Bengaluru, Karnataka',
      img: ['villa-dusk', 'living', 'bedroom-sky', 'villa-garden'],
      story: 'Built around an old eucalyptus that was there long before the house, this villa turns its back on the road and opens every room to the garden. Double-height living, a timber-lined pavilion for evening dinners, and a separate guest suite with its own entrance.',
      feat: [
        'Plot of 5,400 sq ft, east facing',
        'Double-height living with clerestory light',
        'Private lap pool and pavilion deck',
        'Home office on the first floor',
        'Two covered car parks plus EV point',
        'Solar and rainwater harvesting'
      ],
      amenities: [
        'Private Lap Pool',
        'Landscaped Courtyard',
        'EV Charging Point',
        'Solar Water Heating',
        'Rainwater Harvesting',
        '24/7 Gated Security',
        'Home Office Suite',
        'Full Power Backup'
      ],
      near: [
        ['International schools in Whitefield', '10 to 15 min'],
        ['ITPL and Whitefield tech parks', '15 min'],
        ['Kempegowda International Airport', 'about 70 min'],
        ['Phoenix Marketcity', '20 min']
      ]
    },
    {
      id: 'lakeview-villa',
      k: 'villa',
      listingType: 'sale',
      n: 'Lakeview Garden Villa',
      loc: 'Hebbal',
      area: 'Off Bellary Road, Hebbal',
      bhk: '5 BHK',
      beds: 5,
      baths: 6,
      sq: 6200,
      cr: 11.4,
      por: false,
      st: 'Ready to move',
      featured: true,
      createdAt: '2026-12-02T10:00:00Z',
      rera: 'OC received · Sample Ref',
      verifiedMapQuery: 'Hebbal, Bellary Road, Bengaluru, Karnataka',
      img: ['villa-pool', 'living-sky', 'villa-white', 'bedroom-sky'],
      story: 'A corner villa in a low-density gated enclave on the airport side of the city. Long sliding walls fold the living room into the pool terrace, and the upper level holds four suites, each with a private balcony.',
      feat: [
        'Corner plot inside a 40-villa enclave',
        'Pool terrace with outdoor kitchen',
        'Five en-suite bedrooms',
        'Staff quarters with separate access',
        'Home theatre in the lower level',
        'Clubhouse and 24-hour security'
      ],
      amenities: [
        'Swimming Pool & Terrace',
        'Outdoor Kitchen',
        'Home Theatre',
        'Private Clubhouse',
        'Staff Quarters',
        '24/7 Security & CCTV',
        'Landscaped Park',
        'Visitor Parking'
      ],
      near: [
        ['Hebbal flyover and ORR', '10 min'],
        ['Kempegowda International Airport', 'about 35 min'],
        ['Manyata Tech Park', '15 min'],
        ['Mall of Asia, Yelahanka', '20 min']
      ]
    },
    {
      id: 'timber-house',
      k: 'villa',
      listingType: 'sale',
      n: 'The Timber House',
      loc: 'Sarjapur Road',
      area: 'Dommasandra, Sarjapur Road',
      bhk: '4 BHK',
      beds: 4,
      baths: 4,
      sq: 4200,
      cr: 5.4,
      por: false,
      st: 'Possession 2027',
      featured: true,
      createdAt: '2026-12-03T10:00:00Z',
      rera: 'PRM/KA/RERA/1251/XXX (sample)',
      verifiedMapQuery: 'Dommasandra, Sarjapur Road, Bengaluru, Karnataka',
      img: ['house-timber', 'house-facade', 'living', 'villa-garden'],
      story: 'An architect-led villa wrapped in vertical timber, set on a quiet internal road of a plotted community. The ground floor is one long room from kitchen to deck; the bedrooms sit above, sheltered from the afternoon sun.',
      feat: [
        'Architect-designed, single owner',
        'Deck and lawn facing west',
        'Open kitchen with scullery',
        'Three bedrooms plus study',
        'Rooftop terrace with garden',
        'Under construction, staged payment plan'
      ],
      amenities: [
        'Rooftop Terrace Garden',
        'Private Lawn & Deck',
        'Modular Kitchen & Scullery',
        'Dedicated Study Room',
        'Gated Community',
        'Underground Utilities'
      ],
      near: [
        ['Wipro Sarjapur campus', '10 min'],
        ['Schools on Sarjapur Road', '5 to 15 min'],
        ['Outer Ring Road, Bellandur', '25 min'],
        ['Kempegowda International Airport', 'about 90 min']
      ]
    },
    {
      id: 'white-villa',
      k: 'villa',
      listingType: 'sale',
      n: 'The White Villa',
      loc: 'Whitefield',
      area: 'Siddapura, Whitefield',
      bhk: '4 BHK',
      beds: 4,
      baths: 4,
      sq: 3900,
      cr: 6.2,
      por: false,
      st: 'Ready to move',
      featured: false,
      createdAt: '2026-11-28T10:00:00Z',
      rera: 'OC received · Sample Ref',
      verifiedMapQuery: 'Siddapura, Whitefield, Bengaluru, Karnataka',
      img: ['villa-white', 'villa-sunlit', 'living-sky', 'bedroom-sky'],
      story: 'Clean lines, a plunge pool and a planted boundary that gives the house real privacy. Bought for the plan: every bedroom gets cross ventilation, which matters in a Bengaluru summer more than any air-conditioning brochure.',
      feat: [
        'Plunge pool with sun deck',
        'Cross-ventilated bedrooms',
        'Covered terrace off the master suite',
        'Landscaped front court',
        'Gated community of 60 villas',
        'Ready to move, OC received'
      ],
      amenities: [
        'Private Plunge Pool',
        'Covered Master Terrace',
        'Clubhouse Access',
        'Children Play Area',
        'Walking Track',
        '100% Power Backup'
      ],
      near: [
        ['Whitefield metro station', '10 min'],
        ['International schools', '10 min'],
        ['ITPL', '15 min'],
        ['Kempegowda International Airport', 'about 75 min']
      ]
    },
    {
      id: 'pool-villa',
      k: 'villa',
      listingType: 'sale',
      n: 'The Pool Villa',
      loc: 'Yelahanka',
      area: 'Bagalur Road, near Yelahanka',
      bhk: '5 BHK',
      beds: 5,
      baths: 5,
      sq: 5600,
      cr: 9.2,
      por: false,
      st: 'Ready to move',
      featured: false,
      createdAt: '2026-11-25T10:00:00Z',
      rera: 'OC received · Sample Ref',
      verifiedMapQuery: 'Bagalur Road, Yelahanka, Bengaluru, Karnataka',
      img: ['villa-wood', 'villa-sunlit', 'living', 'bedroom-sky'],
      story: 'Teak soffits, an infinity-edge pool and a ground floor that can be opened completely. Fifteen minutes from the airport, it suits families who travel often and want a house that looks after itself.',
      feat: [
        'Infinity-edge pool',
        'Teak soffits and stone flooring',
        'Five suites, two with walk-in wardrobes',
        'Outdoor barbecue counter',
        'Elevator shaft provisioned',
        'Gated layout with clubhouse'
      ],
      amenities: [
        'Infinity-Edge Pool',
        'Outdoor Barbecue Deck',
        'Private Lift Provision',
        'Walk-in Wardrobes',
        'Clubhouse & Gym',
        '24/7 Manned Security'
      ],
      near: [
        ['Kempegowda International Airport', 'about 20 min'],
        ['Aerospace Park', '15 min'],
        ['Schools on Bagalur Road', '10 min'],
        ['Hebbal', '35 min']
      ]
    },
    {
      id: 'sky-residence',
      k: 'residence',
      listingType: 'sale',
      n: 'Sky Residence, 32nd Floor',
      loc: 'Hebbal',
      area: 'Hebbal Lakefront, North Bengaluru',
      bhk: '4 BHK',
      beds: 4,
      baths: 4,
      sq: 4100,
      cr: 8.8,
      por: false,
      st: 'Possession 2027',
      featured: true,
      createdAt: '2026-12-05T10:00:00Z',
      rera: 'PRM/KA/RERA/1251/XXX (sample)',
      verifiedMapQuery: 'Hebbal Lake, Bengaluru, Karnataka',
      img: ['living-sky', 'bedroom-sky', 'blr-tower', 'living'],
      story: 'Two apartments to a floor, with a private lift lobby and a wraparound deck facing the lake. On a clear evening you can see the airport flight path lights from the living room.',
      feat: [
        'Two units per floor, private lift lobby',
        'Wraparound sun deck',
        'Four bedrooms with en-suite baths',
        'Three covered car parks',
        'Clubhouse with lap pool and spa',
        'Karnataka RERA registered project'
      ],
      amenities: [
        'Private Lift Lobby',
        'Wraparound Lakeview Deck',
        'Temperature-Controlled Pool',
        'Spa & Wellness Center',
        'Concierge Services',
        '3 Covered Car Parks'
      ],
      near: [
        ['Hebbal flyover', '5 min'],
        ['Manyata Tech Park', '15 min'],
        ['Kempegowda International Airport', 'about 35 min'],
        ['Cubbon Park', '30 min']
      ]
    },
    {
      id: 'garden-penthouse',
      k: 'residence',
      listingType: 'sale',
      n: 'The Garden Penthouse',
      loc: 'Central Bengaluru',
      area: 'Off Lavelle Road, Central Bengaluru',
      bhk: '5 BHK Duplex',
      beds: 5,
      baths: 6,
      sq: 5800,
      cr: 19.5,
      por: true,
      st: 'Ready to move',
      featured: true,
      createdAt: '2026-12-08T10:00:00Z',
      rera: 'OC received · Sample Ref',
      verifiedMapQuery: 'Lavelle Road, Bengaluru, Karnataka',
      img: ['bedroom-sky', 'living', 'blr-skyline', 'living-sky'],
      story: 'A duplex penthouse with a planted roof garden, five minutes from UB City and Cubbon Park. Supply this central is almost non-existent; most homes like this change hands privately, which is how this one came to us.',
      feat: [
        'Duplex with internal stair',
        'Private roof garden of 1,200 sq ft',
        'Five bedrooms, staff room',
        'Four reserved car parks',
        'Walk to Cubbon Park and UB City',
        'Offered privately, not advertised'
      ],
      amenities: [
        'Private Roof Garden',
        'Internal Duplex Staircase',
        '4 Reserved Car Parks',
        'Private Terrace Lounge',
        'Concierge & Valet',
        'Full Backup & Security'
      ],
      near: [
        ['UB City', '5 min'],
        ['Cubbon Park', '5 min'],
        ['MG Road metro', '10 min'],
        ['Kempegowda International Airport', 'about 60 min']
      ]
    },
    {
      id: 'avenue-plot',
      k: 'plot',
      listingType: 'sale',
      n: 'Avenue Plot, Phase II',
      loc: 'Devanahalli',
      area: 'Devanahalli, Airport Corridor',
      bhk: '40 × 60 Plot',
      beds: 0,
      baths: 0,
      sq: 2400,
      cr: 1.45,
      por: false,
      st: 'Approved layout',
      featured: true,
      createdAt: '2026-12-06T10:00:00Z',
      rera: 'PRM/KA/RERA/1251/XXX (sample)',
      verifiedMapQuery: 'Devanahalli, Bengaluru, Karnataka',
      img: ['land-aerial', 'land-sunset', 'blr-night'],
      story: 'A clear-title plot on a tree-lined avenue inside an approved gated layout, ten minutes from the airport. Roads, underground cabling and the clubhouse are complete, so you can start construction straight away.',
      feat: [
        'Approved residential layout',
        'DC-converted land, clear title',
        'Underground power and water lines',
        'Clubhouse and 24-hour security',
        'Avenue trees already mature',
        'Ready for construction'
      ],
      amenities: [
        'Ready Clubhouse',
        'Underground Power & Water',
        'Concrete Internal Roads',
        '24/7 Gated Security',
        'Landscaped Avenue Parks',
        'Rainwater Drainage'
      ],
      near: [
        ['Kempegowda International Airport', 'about 10 min'],
        ['Devanahalli town', '10 min'],
        ['Aerospace Park', '15 min'],
        ['Hebbal', '45 min']
      ]
    },
    {
      id: 'corner-plot',
      k: 'plot',
      listingType: 'sale',
      n: 'Corner Plot, Clubhouse Facing',
      loc: 'Sarjapur Road',
      area: 'Off Sarjapur Main Road',
      bhk: '50 × 80 Plot',
      beds: 0,
      baths: 0,
      sq: 4000,
      cr: 3.6,
      por: false,
      st: 'Approved layout',
      featured: false,
      createdAt: '2026-11-20T10:00:00Z',
      rera: 'PRM/KA/RERA/1251/XXX (sample)',
      verifiedMapQuery: 'Sarjapur Main Road, Bengaluru, Karnataka',
      img: ['land-sunset', 'land-aerial', 'house-timber'],
      story: 'A rare 4,000 sq ft corner plot facing the clubhouse park in an established gated community. Large enough for a proper courtyard villa, with neighbours already built on both sides.',
      feat: [
        'Corner plot, two road frontages',
        'Faces the central park',
        'Approved layout with A-khata',
        'Neighbouring villas complete',
        'Walking track and clubhouse',
        'Builder references available'
      ],
      amenities: [
        'Dual Road Frontage',
        'Central Park Facing',
        'A-Khata Approved',
        'Clubhouse & Pool',
        'Jogging Track',
        '24/7 Security'
      ],
      near: [
        ['Wipro Sarjapur campus', '10 min'],
        ['Schools on Sarjapur Road', '10 min'],
        ['Outer Ring Road', '25 min'],
        ['Electronic City', '35 min']
      ]
    },
    {
      id: 'hsr-garden-residence',
      k: 'residence',
      listingType: 'rent',
      n: 'HSR Sector 2 Garden Residence',
      loc: 'HSR Layout',
      area: 'Sector 2, HSR Layout',
      bhk: '3 BHK',
      beds: 3,
      baths: 3,
      sq: 2450,
      cr: 0.0185,
      rentMonthly: 185000,
      por: false,
      st: 'Ready to move',
      featured: false,
      createdAt: '2026-12-10T10:00:00Z',
      rera: 'OC received · Sample Rental',
      verifiedMapQuery: 'Sector 2, HSR Layout, Bengaluru, Karnataka',
      img: ['living', 'bedroom-sky', 'house-facade', 'villa-garden'],
      story: 'A quiet, sunlit full-floor 3 BHK residence on a tree-lined street in HSR Sector 2. Designed for senior executives or families seeking walkability to parks, cafes, and quick access to Outer Ring Road.',
      feat: [
        'Full-floor privacy, 1 apartment per level',
        'Private landscaped balcony',
        'Three bedrooms with Italian marble flooring',
        'Two covered car parks',
        '100% DG power backup',
        'Available for corporate or family lease'
      ],
      amenities: [
        'Private Elevator Access',
        '2 Covered Car Parks',
        'Full Power Backup',
        'Modular Kitchen',
        '24/7 Security',
        'Pet Friendly'
      ],
      near: [
        ['Agara Lake Park', '5 min'],
        ['Outer Ring Road (Bellandur)', '12 min'],
        ['Koramangala 100ft Road', '15 min'],
        ['Electronic City', '25 min']
      ]
    },
    {
      id: 'ecity-executive-villa',
      k: 'villa',
      listingType: 'rent',
      n: 'Electronic City Executive Villa',
      loc: 'Electronic City',
      area: 'Phase 1, Electronic City',
      bhk: '4 BHK',
      beds: 4,
      baths: 4,
      sq: 3600,
      cr: 0.022,
      rentMonthly: 220000,
      por: false,
      st: 'Ready to move',
      featured: false,
      createdAt: '2026-12-09T10:00:00Z',
      rera: 'OC received · Sample Rental',
      verifiedMapQuery: 'Electronic City Phase 1, Bengaluru, Karnataka',
      img: ['house-facade', 'villa-sunlit', 'living', 'bedroom-sky'],
      story: 'A semi-furnished 4 BHK gated villa in Electronic City Phase 1, minutes from major tech campuses and the elevated expressway. Features a private backyard lawn and dedicated home office.',
      feat: [
        'Semi-furnished with wardrobes and ACs',
        'Private backyard lawn',
        'Dedicated ground-floor study',
        'Two covered car parks',
        'Clubhouse with tennis & pool',
        'Immediate occupancy'
      ],
      amenities: [
        'Private Lawn',
        'Clubhouse & Gym',
        'Tennis Court',
        'Swimming Pool',
        '24/7 Security',
        'Power Backup'
      ],
      near: [
        ['Electronic City Phase 1 Tech Parks', '5 to 10 min'],
        ['NICE Ring Road', '8 min'],
        ['HSR Layout via Elevated Expressway', '18 min'],
        ['International Schools', '10 min']
      ]
    }
  ];

  const SEED_LOCATIONS = [
    {
      id: 'whitefield',
      name: 'Whitefield',
      corridor: 'East Bengaluru',
      img: 'blr-tower',
      imgAlt: 'Residential towers and landscaped grounds in Whitefield, East Bengaluru',
      summary: 'Mature gated villa communities beside major technology parks, established international schools, and Purple Line Metro connectivity.',
      highlights: ['Villas', 'Luxury Apartments'],
      verifiedMetricLabel: 'Whitefield villas (avg. asking)',
      verifiedMetricValue: '₹17,286 / sq ft',
      verifiedMetricSource: 'Square Yards, Dec 2026'
    },
    {
      id: 'sarjapur-road',
      name: 'Sarjapur Road',
      corridor: 'South-East Corridor',
      img: 'house-timber-s',
      imgAlt: 'Contemporary timber-clad villa along Sarjapur Road',
      summary: 'Plotted gated developments and architect-designed villas along a fast-evolving residential corridor with strong school ecosystems.',
      highlights: ['Gated Plots', 'Villas'],
      verifiedMetricLabel: 'Sarjapur Road (avg. quoted)',
      verifiedMetricValue: '₹11,560 / sq ft',
      verifiedMetricSource: 'Address Advisors Q2 2026'
    },
    {
      id: 'electronic-city',
      name: 'Electronic City',
      corridor: 'South Bengaluru',
      img: 'house-facade-s',
      imgAlt: 'Gated residential villa facade in South Bengaluru',
      summary: 'One of Bengaluru’s primary IT hubs with direct elevated expressway access, NICE Road connectivity, and spacious gated villa enclaves.',
      highlights: ['Villas', 'Apartments'],
      verifiedMetricLabel: 'Connectivity',
      verifiedMetricValue: 'Elevated Expressway & NICE Rd',
      verifiedMetricSource: 'Verified corridor profile'
    },
    {
      id: 'marathahalli',
      name: 'Marathahalli',
      corridor: 'Outer Ring Road Belt',
      img: 'living-sky-s',
      imgAlt: 'High-floor apartment living space in East Bengaluru',
      summary: 'Strategic Outer Ring Road junction linking Whitefield, Bellandur, and Indiranagar—favored by professionals seeking short commutes.',
      highlights: ['Luxury Apartments', 'Residences'],
      verifiedMetricLabel: 'Key Advantage',
      verifiedMetricValue: 'ORR Tech Corridor Access',
      verifiedMetricSource: 'Verified corridor profile'
    },
    {
      id: 'hebbal',
      name: 'Hebbal',
      corridor: 'North Bengaluru',
      img: 'blr-lake-s',
      imgAlt: 'Lakefront skyline view in Hebbal, North Bengaluru',
      summary: 'Lakefront luxury towers and established villa enclaves at the gateway to the airport corridor, offering quick access to Manyata Tech Park and CBD.',
      highlights: ['Luxury Apartments', 'Villas'],
      verifiedMetricLabel: 'North Bengaluru villas (avg.)',
      verifiedMetricValue: '₹17,110 / sq ft',
      verifiedMetricSource: 'Square Yards, Dec 2026'
    },
    {
      id: 'yelahanka',
      name: 'Yelahanka',
      corridor: 'North Bengaluru',
      img: 'villa-pool-s',
      imgAlt: 'Gated villa with pool in Yelahanka, North Bengaluru',
      summary: 'Green, low-density residential neighbourhood known for wide avenues, large gated villa communities, and proximity to Kempegowda International Airport.',
      highlights: ['Villas', 'Gated Plots'],
      verifiedMetricLabel: 'Airport Drive',
      verifiedMetricValue: 'Approx. 20–25 min',
      verifiedMetricSource: 'Off-peak estimate'
    },
    {
      id: 'hsr-layout',
      name: 'HSR Layout',
      corridor: 'South-East Bengaluru',
      img: 'living-s',
      imgAlt: 'Sunlit living room in HSR Layout, Bengaluru',
      summary: 'Tree-lined residential sectors with neighbourhood parks, boutique dining, and seamless access to Koramangala and the Outer Ring Road.',
      highlights: ['Luxury Apartments', 'Boutique Homes'],
      verifiedMetricLabel: 'Character',
      verifiedMetricValue: 'Walkable Sectors & Parks',
      verifiedMetricSource: 'Verified corridor profile'
    },
    {
      id: 'devanahalli',
      name: 'Devanahalli',
      corridor: 'Airport Growth Corridor',
      img: 'land-aerial-s',
      imgAlt: 'Aerial view of approved gated plotted layout in Devanahalli',
      summary: 'Approved residential plotted layouts and expansive villa estates near Kempegowda International Airport and the Aerospace Park.',
      highlights: ['Gated Plots', 'Villa Estates'],
      verifiedMetricLabel: 'Airport Drive',
      verifiedMetricValue: 'Approx. 10–15 min',
      verifiedMetricSource: 'Off-peak estimate'
    }
  ];

  // Clearly labelled SAMPLE testimonials — replace with verified client feedback before launch
  const SEED_TESTIMONIALS = [
    {
      id: 'sample-1',
      quote: 'Having the 30-year title note and Khata check ready before our first site visit saved us weeks of uncertainty. Every home we saw matched what was promised.',
      author: 'Sample Client Feedback (Preview)',
      meta: 'Villa Buyer · Whitefield (Placeholder)'
    },
    {
      id: 'sample-2',
      quote: 'Instead of flooding us with dozens of unverified listings, HA Property shortlisted four clear-title plots in Devanahalli and walked us through the DC conversion papers.',
      author: 'Sample Client Feedback (Preview)',
      meta: 'Plot Buyer · North Bengaluru (Placeholder)'
    },
    {
      id: 'sample-3',
      quote: 'As an NRI buyer, having one advisor coordinate the video walkthroughs, legal review, and registration timeline made the entire process transparent.',
      author: 'Sample Client Feedback (Preview)',
      meta: 'NRI Residence Buyer · Hebbal (Placeholder)'
    }
  ];

  const PROP_KEY = 'ha_property_inventory_v2';
  const ENQ_KEY = 'ha_property_enquiries_v2';

  function readLocal(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function writeLocal(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore quota errors in restricted browsers
    }
  }

  // Local-only fallbacks are for opening the files from disk. On a real host a failed
  // API call must surface as an error, never as a fake local success.
  const PREVIEW = location.protocol === 'file:' || ['localhost', '127.0.0.1'].includes(location.hostname);
  const FAIL = () => new Error('Service unavailable. Please try again or contact us on WhatsApp.');

  async function apiRequest(url, options) {
    const res = await fetch(url, {
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', ...(options && options.headers) },
      ...options
    });
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      throw new Error('NO_API');
    }
    const data = await res.json();
    if (!res.ok) {
      const err = new Error(data.error || 'Request failed');
      err.status = res.status;
      throw err;
    }
    return data;
  }

  function formatPrice(p) {
    if (p.por) return 'Price on request';
    if (p.listingType === 'rent') {
      const amt = Number(p.rentMonthly || Math.round((p.cr || 0) * 1e7));
      if (amt >= 100000) {
        return '₹' + (amt / 100000).toFixed(2).replace(/\.00$/, '') + ' L / mo';
      }
      return '₹' + amt.toLocaleString('en-IN') + ' / mo';
    }
    return '₹' + Number(p.cr).toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1') + ' Cr*';
  }

  window.HA_DATA = {
    SEED_PROPERTIES,
    SEED_LOCATIONS,
    SEED_TESTIMONIALS,
    formatPrice
  };

  window.HA_STORE = {
    async getProperties() {
      try {
        const res = await apiRequest('/api/properties', { method: 'GET' });
        if (Array.isArray(res.properties)) {
          writeLocal(PROP_KEY, res.properties);
          return res.properties;
        }
      } catch {
        // Fallback to localStorage / seed in static preview
      }
      const local = readLocal(PROP_KEY, null);
      if (Array.isArray(local) && local.length) return local;
      writeLocal(PROP_KEY, SEED_PROPERTIES);
      return SEED_PROPERTIES;
    },

    async saveProperty(prop, isEdit) {
      try {
        const res = await apiRequest('/api/properties', {
          method: isEdit ? 'PUT' : 'POST',
          body: JSON.stringify(prop)
        });
        if (res.property) {
          const all = await this.getProperties();
          return { mode: 'api', property: res.property, properties: all };
        }
      } catch (err) {
        if (err.status) throw err;
      }
      if (!PREVIEW) throw FAIL();
      // Local preview fallback
      const list = readLocal(PROP_KEY, SEED_PROPERTIES);
      const idx = list.findIndex(x => x.id === prop.id);
      if (idx >= 0) {
        list[idx] = { ...list[idx], ...prop };
      } else {
        list.unshift({ ...prop, createdAt: prop.createdAt || new Date().toISOString() });
      }
      writeLocal(PROP_KEY, list);
      return { mode: 'local', property: prop, properties: list };
    },

    async deleteProperty(id) {
      try {
        await apiRequest('/api/properties?id=' + encodeURIComponent(id), { method: 'DELETE' });
        const all = await this.getProperties();
        return { mode: 'api', properties: all };
      } catch (err) {
        if (err.status) throw err;
      }
      if (!PREVIEW) throw FAIL();
      const list = readLocal(PROP_KEY, SEED_PROPERTIES).filter(x => x.id !== id);
      writeLocal(PROP_KEY, list);
      return { mode: 'local', properties: list };
    },

    async submitEnquiry(payload) {
      const record = {
        id: 'enq_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        name: String(payload.name || '').trim(),
        phone: String(payload.phone || '').trim(),
        email: String(payload.email || '').trim(),
        property: String(payload.property || 'General Enquiry').trim(),
        budget: String(payload.budget || 'Not specified').trim(),
        visitDate: String(payload.visitDate || '').trim(),
        message: String(payload.message || '').trim(),
        source: String(payload.source || 'website').trim(),
        website: String(payload.website || ''),
        status: 'New',
        createdAt: new Date().toISOString()
      };

      try {
        const res = await apiRequest('/api/enquiries', {
          method: 'POST',
          body: JSON.stringify(record)
        });
        return { mode: 'api', enquiry: res.enquiry || record };
      } catch (err) {
        if (err.status || !PREVIEW) throw err.status ? err : FAIL();
      }

      const list = readLocal(ENQ_KEY, []);
      list.unshift(record);
      writeLocal(ENQ_KEY, list);
      return { mode: 'local', enquiry: record };
    },

    async getEnquiries() {
      try {
        const res = await apiRequest('/api/enquiries', { method: 'GET' });
        if (Array.isArray(res.enquiries)) {
          writeLocal(ENQ_KEY, res.enquiries);
          return res.enquiries;
        }
      } catch (err) {
        if (err.status) throw err;
      }
      return PREVIEW ? readLocal(ENQ_KEY, []) : [];
    },

    async updateEnquiryStatus(id, status) {
      try {
        const res = await apiRequest('/api/enquiries', {
          method: 'PATCH',
          body: JSON.stringify({ id, status })
        });
        return { mode: 'api', enquiry: res.enquiry };
      } catch (err) {
        if (err.status) throw err;
      }
      if (!PREVIEW) throw FAIL();
      const list = readLocal(ENQ_KEY, []);
      const idx = list.findIndex(x => x.id === id);
      if (idx >= 0) {
        list[idx].status = status;
        list[idx].updatedAt = new Date().toISOString();
        writeLocal(ENQ_KEY, list);
      }
      return { mode: 'local', enquiry: list[idx] };
    },

    async checkAdminSession() {
      try {
        const res = await apiRequest('/api/auth', { method: 'GET' });
        return { authenticated: !!res.authenticated, mode: 'api', email: res.email };
      } catch {
        return { authenticated: false, mode: 'none', email: null };
      }
    },

    async loginAdmin(email, password) {
      try {
        const res = await apiRequest('/api/auth', {
          method: 'POST',
          body: JSON.stringify({ email, password })
        });
        return { authenticated: !!res.authenticated, mode: 'api', email: res.email };
      } catch (err) {
        if (err.status) throw err;
      }
      throw new Error('Login is unavailable right now.');
    },

    async logoutAdmin() {
      try {
        await apiRequest('/api/auth', { method: 'DELETE' });
      } catch {
        // Ignore if offline
      }
    }
  };
})();
