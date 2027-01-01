// One entry per available home. Prices by type, raised by $100 by the
// owner on 2027-01-01: 2/1=$1,100, 2/2=$1,200, 3/2=$1,300, lot rent
// included. Homes listed before that day keep the price shown on them
// until the owner says otherwise (108 Lutz Dr, renovated: $1,400).
// Photos: static/photos/<home>/NAME.jpg (large) and NAME-sm.jpg (small),
// listed per home as { f: '<home>/NAME', en: '...', es: '...' }; the
// first photo is the cover.
export const listings = [
	{
		id: 'FH108',
		park: 'forest-hills',
		lot: '108',
		address: '108 Lutz Dr, Dallas, NC 28034',
		beds: 3, baths: 2, sqft: null,
		price: '$1,400/mo',
		terms: { en: 'For rent', es: 'En renta' },
		title: {
			en: 'Renovated 3 bed / 2 bath home — 108 Lutz Dr',
			es: 'Casa renovada de 3 hab / 2 baños — 108 Lutz Dr'
		},
		photos: [
			{ f: 'fh108/01-front', en: 'Front of the home with new deck and steps', es: 'Frente de la casa con terraza y escalones nuevos' },
			{ f: 'fh108/02-front-deck', en: 'Front deck and landscaping', es: 'Terraza del frente y jardín' },
			{ f: 'fh108/03-living-kitchen', en: 'Open living room and kitchen', es: 'Sala y cocina de concepto abierto' },
			{ f: 'fh108/04-living-kitchen-2', en: 'Living room looking toward the kitchen', es: 'Sala con vista a la cocina' },
			{ f: 'fh108/05-kitchen', en: 'Kitchen with island and new cabinets', es: 'Cocina con isla y gabinetes nuevos' },
			{ f: 'fh108/06-bedroom-1', en: 'Bedroom', es: 'Habitación' },
			{ f: 'fh108/07-bedroom-2', en: 'Bedroom', es: 'Habitación' },
			{ f: 'fh108/08-bedroom-3', en: 'Bedroom', es: 'Habitación' },
			{ f: 'fh108/09-bath-1-vanity', en: 'Bathroom vanity', es: 'Tocador del baño' },
			{ f: 'fh108/10-bath-1-tub', en: 'Bathroom with tub and shower', es: 'Baño con tina y regadera' },
			{ f: 'fh108/11-bath-2', en: 'Second bathroom with walk-in shower', es: 'Segundo baño con regadera' },
			{ f: 'fh108/12-hall', en: 'Hallway', es: 'Pasillo' }
		]
	},
	{
		id: 'H211',
		park: 'haven',
		lot: '211',
		beds: 2, baths: 1, sqft: null,
		price: '$1,000/mo',
		terms: { en: 'For rent', es: 'En renta' },
		address: '211 Hogan Rd, Dallas, NC 28034',
		title: {
			en: '2 bed / 1 bath home — 211 Hogan Rd',
			es: 'Casa de 2 hab / 1 baño — 211 Hogan Rd'
		},
		photos: [
			{ f: 'h211/01-front', en: 'Front of the home with deck', es: 'Frente de la casa con terraza' },
			{ f: 'h211/02-living-room', en: 'Living room, open to the kitchen', es: 'Sala abierta a la cocina' },
			{ f: 'h211/03-living-from-kitchen', en: 'Living room seen from the kitchen', es: 'Sala vista desde la cocina' },
			{ f: 'h211/04-kitchen', en: 'Kitchen with stove and refrigerator', es: 'Cocina con estufa y refrigerador' },
			{ f: 'h211/05-bedroom-1', en: 'Bedroom with ceiling fan', es: 'Habitación con ventilador de techo' },
			{ f: 'h211/06-bedroom-2', en: 'Second bedroom with ceiling fan', es: 'Segunda habitación con ventilador de techo' },
			{ f: 'h211/07-closet', en: 'Bedroom closet', es: 'Clóset de la habitación' },
			{ f: 'h211/08-bath', en: 'Bathroom with tub and shower', es: 'Baño con tina y regadera' },
			{ f: 'h211/09-hall', en: 'Hallway with storage cabinets', es: 'Pasillo con gabinetes' }
		]
	},
	{
		id: 'H123',
		park: 'haven',
		lot: '123',
		beds: 2, baths: 2, sqft: null,
		price: '$1,200/mo',
		terms: { en: 'For rent', es: 'En renta' },
		address: '123 Pistol Rd, Dallas, NC 28034',
		title: {
			en: '2 bed / 2 bath home — 123 Pistol Rd',
			es: 'Casa de 2 hab / 2 baños — 123 Pistol Rd'
		},
		photos: []
	},
	{
		id: 'FH135',
		park: 'forest-hills',
		lot: '135',
		beds: null, baths: null, sqft: null,
		price: '',
		terms: { en: 'Coming soon', es: 'Próximamente' },
		title: {
			en: 'Home under construction — 135 Lutz Dr',
			es: 'Casa en construcción — 135 Lutz Dr'
		},
		photos: []
	},
	{
		id: 'FH133',
		park: 'forest-hills',
		lot: '133',
		beds: 3, baths: 2, sqft: null,
		price: '$1,200/mo',
		address: '133 Lutz Dr, Dallas, NC 28034',
		// Spoken for 2026-12-21 (owner). rented: true keeps a home on
		// the list marked as rented and takes away its Apply buttons;
		// it leaves the front page, its park's page and the form.
		rented: true,
		terms: { en: 'Rented', es: 'Rentada' },
		title: {
			en: '3 bed / 2 bath home — 133 Lutz Dr',
			es: 'Casa de 3 hab / 2 baños — 133 Lutz Dr'
		},
		photos: [
			{ f: 'fh133/01-front', en: 'Front of the home', es: 'Frente de la casa' },
			{ f: 'fh133/02-living-room', en: 'Living room, open to the kitchen', es: 'Sala abierta a la cocina' },
			{ f: 'fh133/03-living-hall', en: 'Living room and hallway', es: 'Sala y pasillo' },
			{ f: 'fh133/04-kitchen', en: 'Kitchen with island, stove and refrigerator', es: 'Cocina con isla, estufa y refrigerador' },
			{ f: 'fh133/05-kitchen-living', en: 'Kitchen looking toward the living room', es: 'Cocina con vista a la sala' },
			{ f: 'fh133/06-bedroom-1', en: 'Main bedroom with ceiling fan', es: 'Habitación principal con ventilador de techo' },
			{ f: 'fh133/07-bath-1-vanity', en: 'Main bathroom vanity', es: 'Tocador del baño principal' },
			{ f: 'fh133/08-walk-in-closet', en: 'Walk-in closet', es: 'Vestidor' },
			{ f: 'fh133/09-bedroom-2', en: 'Bedroom', es: 'Habitación' },
			{ f: 'fh133/10-bedroom-3', en: 'Bedroom', es: 'Habitación' },
			{ f: 'fh133/11-bath-2', en: 'Bathroom with tub and shower', es: 'Baño con tina y regadera' }
		]
	},
	{
		id: 'FH208',
		park: 'forest-hills',
		lot: '208',
		beds: null, baths: null, sqft: null,
		price: '',
		terms: { en: 'Coming soon', es: 'Próximamente' },
		title: {
			en: 'Home under construction — 208 Lutz Dr',
			es: 'Casa en construcción — 208 Lutz Dr'
		},
		photos: []
	},
	{
		id: 'H107',
		park: 'haven',
		lot: '107',
		beds: null, baths: null, sqft: null,
		price: '',
		address: '107 Pistol Rd, Dallas, NC 28034',
		terms: { en: 'Coming soon', es: 'Próximamente' },
		title: {
			en: 'Home coming soon — 107 Pistol Rd',
			es: 'Casa próximamente — 107 Pistol Rd'
		},
		photos: []
	},
	{
		id: 'H109',
		park: 'haven',
		lot: '109',
		beds: null, baths: null, sqft: null,
		price: '',
		address: '109 Pistol Rd, Dallas, NC 28034',
		terms: { en: 'Coming soon', es: 'Próximamente' },
		title: {
			en: 'Home coming soon — 109 Pistol Rd',
			es: 'Casa próximamente — 109 Pistol Rd'
		},
		photos: []
	},
	{
		id: 'H111',
		park: 'haven',
		lot: '111',
		beds: null, baths: null, sqft: null,
		price: '',
		address: '111 Pistol Rd, Dallas, NC 28034',
		terms: { en: 'Coming soon', es: 'Próximamente' },
		title: {
			en: 'Home coming soon — 111 Pistol Rd',
			es: 'Casa próximamente — 111 Pistol Rd'
		},
		photos: []
	},
	{
		id: 'H550',
		park: 'haven',
		lot: '550',
		beds: null, baths: null, sqft: null,
		price: '',
		address: '550 Old Willis School Rd, Dallas, NC 28034',
		terms: { en: 'Coming soon', es: 'Próximamente' },
		title: {
			en: 'Home coming soon — 550 Old Willis School Rd',
			es: 'Casa próximamente — 550 Old Willis School Rd'
		},
		photos: []
	},
	{
		id: 'H570',
		park: 'haven',
		lot: '570',
		beds: null, baths: null, sqft: null,
		price: '',
		address: '570 Old Willis School Rd, Dallas, NC 28034',
		terms: { en: 'Coming soon', es: 'Próximamente' },
		title: {
			en: 'Home coming soon — 570 Old Willis School Rd',
			es: 'Casa próximamente — 570 Old Willis School Rd'
		},
		photos: []
	},
	{
		id: 'S111',
		park: 'sherrill',
		lot: '111',
		beds: null, baths: null, sqft: null,
		price: '',
		terms: { en: 'Coming soon', es: 'Próximamente' },
		title: {
			en: 'Home coming soon — 111 Sherrill',
			es: 'Casa próximamente — 111 Sherrill'
		},
		photos: []
	}
	// Removed 2026-11-17 at the owner's direction (no longer listed):
	// H109, FH205, B9, B25.
];

export const listingById = (id) => listings.find((h) => h.id === id);
export const photoLarge = (p) => `/photos/${p.f}.jpg`;
export const photoSmall = (p) => `/photos/${p.f}-sm.jpg`;
