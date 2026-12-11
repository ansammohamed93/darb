export const copy = {
  meta: {
    title: "Darb | Trips from Alexandria, in Egypt and abroad",
    desc: "Darb, a travel agency in Alexandria: itineraries in Egypt and abroad, written out with a final price before you book.",
  },

  common: {
    name: "Darb",
    suffix: "Travel and tours",
    langLabel: "العربية",
    menu: "Menu",
    themeDark: "Dark mode",
    themeLight: "Light mode",
    book: "Message on WhatsApp",
    currency: "EGP",
    night: "nights",
    nightOne: "night",
    perPerson: "per person",
    from: "from",
    back: "Back",
    skip: "Skip to content",
    demo: "Demo site. Trips and prices are examples and booking is not live.",
    allTrips: "All trips",
  },

  nav: { home: "Home", trips: "Trips", story: "About", reviews: "Reviews", visit: "Visit" },

  hero: {
    kicker: "A travel agency in Alexandria",
    title: "Pick the place",
    line: "We write the rest: flights, hotels, transfers and a guide, in one number.",
    cta: "See the trips",
    cta2: "Message on WhatsApp",
    scroll: "Scroll",
    shots: ["Giza", "Western Desert", "Aswan"],
    note: "Next departure: Siwa, 12 December",
  },

  ticker: ["Siwa", "Luxor and Aswan", "Dahab", "Marsa Matrouh", "Istanbul", "Cappadocia", "Saint Catherine", "El Gouna"],

  tripsSection: {
    eyebrow: "Trips",
    title: "Six trips, each with its own season",
    text: "Price per person in a double room, with flights, hotels and transfers included.",
    more: "All trips",
  },

  trips: [
    {
      id: "siwa",
      region: "Egypt",
      name: "Siwa",
      nights: 3,
      price: 6400,
      best: "October to April",
      photo: "desert",
      blurb: "Springs, a salt lake, and the sun going down on the dunes.",
      highlights: ["The salt lake", "Sunset on the dunes", "Cleopatra's spring"],
      days: [
        { title: "Day one", text: "Leave Alexandria in the morning, in Siwa before sunset." },
        { title: "Day two", text: "The springs and the lake, then sunset in the open desert." },
        { title: "Day three", text: "The temple of Amun and the mountain of the dead, then free time." },
        { title: "Day four", text: "Back by way of Matrouh, with a stop for lunch." },
      ],
    },
    {
      id: "luxor-aswan",
      region: "Egypt",
      name: "Luxor and Aswan",
      nights: 4,
      price: 9800,
      best: "November to February",
      photo: "karnak",
      blurb: "Four nights between the temples and the river.",
      highlights: ["Karnak", "Valley of the Kings", "A Nile sail"],
      days: [
        { title: "Day one", text: "Fly to Luxor, Karnak after sunset." },
        { title: "Day two", text: "The west bank: the Valley of the Kings and Deir el-Bahari." },
        { title: "Day three", text: "On to Aswan, a felucca at sunset." },
        { title: "Day four", text: "Philae and the High Dam." },
        { title: "Day five", text: "Fly home." },
      ],
    },
    {
      id: "dahab",
      region: "Egypt",
      name: "Dahab",
      nights: 4,
      price: 7200,
      best: "All year",
      photo: "diving",
      blurb: "Four nights on the water and a dive at the Blue Hole.",
      highlights: ["The Blue Hole", "The Three Pools", "Sunset at the point"],
      days: [
        { title: "Day one", text: "The bus down, in Dahab before dark." },
        { title: "Day two", text: "A first dive, then time on the water." },
        { title: "Day three", text: "The Blue Hole and the Three Pools." },
        { title: "Day four", text: "A free day, and a night on the front." },
        { title: "Day five", text: "Back in the morning." },
      ],
    },
    {
      id: "matrouh",
      region: "Egypt",
      name: "Marsa Matrouh",
      nights: 3,
      price: 5900,
      best: "June to September",
      photo: "beach",
      blurb: "Three nights on the clearest water in the country.",
      highlights: ["Agiba", "Snorkelling at Habis", "Cleopatra's beach"],
      days: [
        { title: "Day one", text: "Leave Alexandria, there before lunch." },
        { title: "Day two", text: "Agiba and the reef, lunch by the water." },
        { title: "Day three", text: "Habis and Cleopatra's beach, then free time." },
        { title: "Day four", text: "Back along the coast road." },
      ],
    },
    {
      id: "istanbul",
      region: "Turkey",
      name: "Istanbul",
      nights: 4,
      price: 21500,
      best: "March to May",
      photo: "istanbul",
      blurb: "Four nights between two mosques and a palace, the rest in the bazaar.",
      highlights: ["Hagia Sophia", "The Bosphorus", "The spice bazaar"],
      days: [
        { title: "Day one", text: "Fly and arrive, settle into the hotel." },
        { title: "Day two", text: "Sultanahmet, Hagia Sophia and the palace." },
        { title: "Day three", text: "A boat on the Bosphorus, then the spice bazaar." },
        { title: "Day four", text: "Galata tower and Beyoğlu, then free time." },
        { title: "Day five", text: "Fly home." },
      ],
    },
    {
      id: "cappadocia",
      region: "Turkey",
      name: "Cappadocia",
      nights: 5,
      price: 27900,
      best: "April to June",
      photo: "cappadocia",
      blurb: "Five nights, and a balloon at first light.",
      highlights: ["The balloon", "The underground city", "The red valley"],
      days: [
        { title: "Day one", text: "Fly to Istanbul, one night there." },
        { title: "Day two", text: "Internal flight to Göreme, and the hotel." },
        { title: "Day three", text: "The dawn balloon, then the red valley." },
        { title: "Day four", text: "Kaymakli underground city, then free time." },
        { title: "Day five", text: "Back to Istanbul, a last day for the bazaar." },
        { title: "Day six", text: "Fly home." },
      ],
    },
  ],

  tripPage: {
    highlightsTitle: "The three that matter",
    planTitle: "Day by day",
    includedTitle: "Included",
    included: ["Return flights", "Hotels with breakfast", "Transfers and an Arabic-speaking guide", "Visa where one is needed"],
    book: "Ask for a price on this trip",
    back: "All trips",
    next: "Next departure",
    best: "Best months",
    nights: "Length",
    price: "Price per person",
    others: "Other trips",
    note: "The price is confirmed on WhatsApp before booking, and moves with the departure date and the number of travellers.",
  },

  route: {
    eyebrow: "The route",
    title: "One line, door to door",
    text: "Every trip is drawn before it is booked: the distance, the nights, and the stop in the middle. Scroll down the line.",
    stops: [
      { name: "Alexandria", meta: "Departure", km: "0 km" },
      { name: "Matrouh", meta: "Lunch and a stop", km: "290 km" },
      { name: "Siwa", meta: "Two nights", km: "620 km" },
      { name: "The dunes", meta: "Sunset", km: "710 km" },
    ],
  },

  destinations: {
    eyebrow: "Places",
    title: "See them in their month",
    text: "Every place has a month it looks best in.",
    items: [
      { name: "Siwa", season: "October to April", photo: "desert" },
      { name: "Luxor and Aswan", season: "November to February", photo: "karnak" },
      { name: "Dahab", season: "All year", photo: "diving" },
      { name: "Marsa Matrouh", season: "June to September", photo: "beach" },
      { name: "Istanbul", season: "March to May", photo: "istanbul" },
      { name: "Cappadocia", season: "April to June", photo: "cappadocia" },
    ],
  },

  included: {
    eyebrow: "Before you book",
    title: "What the price covers, and what it does not",
    text: "Both go on the same page.",
    yes: ["Return flights", "Hotels with breakfast", "Transfers and an Arabic-speaking guide", "Entries to what is in the programme"],
    no: ["Lunch and dinner outside the programme", "Personal spending", "Travel insurance (we can add it)"],
    yesTitle: "In the price",
    noTitle: "Not in the price",
  },

  wall: {
    eyebrow: "On the way",
    title: "Photographs from past trips",
    text: "No filter, and nothing from a catalogue.",
  },

  reviews: {
    eyebrow: "Reviews",
    title: "People who went and came back",
    items: [
      { quote: "First time I travelled without worrying. The programme was written out, and every time on it was kept.", name: "Menna A.", trip: "Luxor and Aswan" },
      { quote: "The Turkey visa was done in a week, and the appointment was right.", name: "Ahmed S.", trip: "Istanbul" },
      { quote: "We were four families. The guide moved at the pace of the children and the grandparents.", name: "Heba R.", trip: "Dahab" },
    ],
  },

  visa: {
    eyebrow: "Paperwork",
    title: "The visa before the suitcase",
    text: "We put the file together, go with you to the appointment, and tell you what is missing before you apply.",
    steps: [
      { title: "The file", text: "A list of exactly what the visa asks for." },
      { title: "The appointment", text: "We book it, and come with you if you want." },
      { title: "The follow-up", text: "You hear the status as soon as it moves." },
    ],
  },

  custom: {
    eyebrow: "Made to measure",
    title: "Nothing here fits?",
    text: "Send the place, the number of days and how many of you, and we write an itinerary with a price.",
    cta: "Ask for a plan",
  },

  visit: {
    eyebrow: "Visit",
    title: "Raml Station, Alexandria",
    text: "The office is open from 10 to 8, and booking is by appointment.",
    hoursTitle: "Hours",
    addressTitle: "Where",
    mapLabel: "Open the map",
    cta: "Message on WhatsApp",
  },

  footer: { linksTitle: "Site", contactTitle: "Contact", hoursTitle: "Hours" },

  tripsPage: {
    eyebrow: "Trips",
    title: "Six ready trips",
    text: "Every programme is written out day by day, priced per person in a double room.",
  },

  storyPage: {
    eyebrow: "About",
    title: "An Alexandria agency that works from a written programme",
    text: "Darb runs trips in Egypt and abroad. Before you book, you read the whole programme: flights, hotels, transfers, and what the price covers and does not.",
    numbersTitle: "The office",
    teamTitle: "Who answers",
    team: [
      { name: "Manal Fouad", role: "Trips in Egypt" },
      { name: "Karim Sabry", role: "Visas" },
      { name: "Yasmin Rashad", role: "Trips abroad" },
    ],
  },

  reviewsPage: { eyebrow: "Reviews", title: "What travellers say", text: "Words from people who booked and went." },

  visitPage: {
    eyebrow: "Visit",
    title: "Come and talk before you book",
    text: "The consultation is free and booking is by appointment. Message on WhatsApp whenever suits you.",
    hoursTitle: "Hours",
    addressTitle: "Where",
    mapLabel: "Open the map",
  },
};
