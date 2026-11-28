// ✏️ EDIT SEMUA KONTEN AASTHA HOUSE DI SINI

export const villa = {
  name: "Aastha House",
  manager: "Bayu",
  wifi: { name: "Aastha_House", password: "87654321" },
  whatsapp: "6288994415234", // format internasional tanpa +
};

export const slides = [
  {
    image: "/images/hero-1.jpg",
    title: "Welcome to Aastha House",
    subtitle: "Your four-bedroom coastal sanctuary in the heart of Berawa, Canggu",
  },
  {
    image: "/images/hero-2.jpg",
    title: "Seamless indoor–outdoor living",
    subtitle: "Expansive sunlit dining, open-plan lounge, and tropical island breezes",
  },
  {
    image: "/images/hero-3.jpg",
    title: "Four serene ensuite bedrooms",
    subtitle: "Thoughtfully styled for families and groups just 800 m from Berawa Beach",
  },
];

export const about = {
  title: "About Aastha House",
  paragraphs: [
    "Welcome to Aastha House, a refined four-bedroom coastal sanctuary in the heart of Berawa, Canggu. Each of the four thoughtfully designed bedrooms includes its own private ensuite bathroom — with a relaxing bathtub in the master suite — giving families and groups plenty of privacy and comfort.",
    "At the heart of the villa, an expansive open-plan living and dining pavilion opens seamlessly onto the sun deck and large private swimming pool. A fully equipped modern kitchen, high-speed Wi-Fi, smart TV, filtered water system, personal laundry machine, on-site parking, and daily housekeeping (7:00 AM – 6:00 PM) ensure a carefree Bali stay.",
    "Less than 800 meters from Berawa Beach and around 700 meters from Finns Beach Club, Canggu's best cafés, restaurants, boutiques, and beach clubs are right at your doorstep. Whenever you need assistance — from motorbike rentals to private drivers — our villa contact, Bayu, is happy to help.",
  ],
  info: [
    { label: "Location", value: "Berawa, Canggu, Bali" },
    { label: "Check-in", value: "2:00 PM (GMT+8)" },
    { label: "Check-out", value: "11:00 AM (GMT+8)" },
    { label: "Housekeeping", value: "Daily, 7:00 AM – 6:00 PM" },
    { label: "Villa Contact", value: "Bayu (+62 889-9441-5234)" },
  ],
  rules: [
    "No smoking inside the bedrooms and enclosed areas",
    "Please switch off the AC when leaving the villa",
    "All villa tap water is filtered for showering and washing, but is not suitable for drinking — please refill from the dispenser",
    "Towels left on the floor will be refreshed; towels hung on the rack will be reused to help care for Bali",
    "Children must be supervised around the swimming pool",
  ],
};

export const nearby = {
  title: "Food, Nightlife & Gym Nearby",
  tabs: [
    {
      id: "cafe",
      label: "Coffee, Bakery & Brunch",
      categories: ["Coffee", "Brunch & Bakery", "Western", "Italian"],
    },
    {
      id: "restaurant",
      label: "Restaurants",
      categories: [
        "Indonesian",
        "Japanese",
        "Asian",
        "Western",
        "Italian",
        "Mexican",
        "Middle Eastern",
        "Grill & Steak",
        "Healthy",
      ],
    },
    {
      id: "nightlife",
      label: "Beach Clubs & Nightlife",
      categories: [
        "Beach Club",
        "Bar & Wine",
        "Club & Party",
        "Dining & Sunset",
      ],
    },
    {
      id: "gym",
      label: "Gym & Fitness",
      categories: ["CrossFit", "Fitness Gym"],
    },
  ],
  places: {
    cafe: [
      {
        name: "Baked",
        category: ["Brunch & Bakery", "Coffee"],
        note: "Cozy neighborhood bakery famous for freshly baked pastries, sourdough, and comforting breakfast plates.",
        query: "Baked Berawa Tibubeneng Canggu",
      },
      {
        name: "Hungry Bird Coffee Roaster",
        category: ["Coffee", "Brunch & Bakery"],
        note: "Beloved Canggu specialty coffee roastery serving rich espresso brews and hearty brunch.",
        query: "Hungry Bird Coffee Roaster Jl Raya Semat Canggu",
      },
      {
        name: "Dulu Coffee",
        category: "Coffee",
        note: "Minimalist coffee hideaway tucked down a quiet Tibubeneng lane for slow morning brews.",
        query: "Dulu Coffee Tibubeneng Canggu",
      },
      {
        name: "Butterman",
        category: ["Brunch & Bakery", "Coffee"],
        note: "Berawa pastry favorite known for buttery French-style croissants, flaky viennoiserie, and espresso.",
        query: "Butterman Jl Pantai Berawa Canggu",
      },
      {
        name: "Satu Satu Coffee",
        category: ["Coffee", "Brunch & Bakery"],
        note: "Chic Berawa café brewing family-sourced beans alongside light bites and casual brunch.",
        query: "Satu Satu Coffee Company Berawa",
      },
      {
        name: "Margaret Bistro",
        category: ["Brunch & Bakery", "Italian", "Western"],
        note: "Warm Berawa bistro offering morning breakfast alongside handmade Italian pasta and wood-fired pizzas.",
        query: "Margaret Bistro Jl Pantai Berawa",
      },
      {
        name: "Lusa By Suka",
        category: ["Coffee", "Brunch & Bakery", "Western"],
        note: "All-day café and bistro serving Australian brunch, specialty coffee, house-made pasta, steaks, and cocktails.",
        query: "Lusa By Suka Berawa Canggu",
      },
      {
        name: "7AM Bakehouse",
        category: ["Brunch & Bakery", "Coffee"],
        note: "Artisan neighborhood bakery serving freshly baked sourdough, flaky croissants, and quality coffee.",
        query: "7AM Bakers Club Bumbak Umalas",
      },
      {
        name: "Copenhagen",
        category: ["Brunch & Bakery", "Coffee"],
        note: "Scandinavian-inspired café and bakery in Berawa famous for build-your-own breakfast boards and pastries.",
        query: "Copenhagen Berawa Canggu",
      },
      {
        name: "Nude Café",
        category: ["Brunch & Bakery", "Coffee", "Western"],
        note: "Bright, modern Berawa all-day café offering wholesome bowls, specialty coffee, and comfort mains.",
        query: "Nude Cafe Berawa Canggu",
      },
      {
        name: "Ruko Café",
        category: ["Coffee", "Brunch & Bakery"],
        note: "Laid-back Berawa staple known for reliable espresso, simple comfort breakfasts, and friendly vibes.",
        query: "Ruko Cafe Berawa Canggu",
      },
      {
        name: "Gigi Susu",
        category: ["Coffee", "Brunch & Bakery"],
        note: "Iconic Canggu coffee shack and bakery celebrated for loaded sourdough breakfast plates, pastries, and smoothies.",
        query: "Gigi Susu Batu Bolong Canggu",
      },
      {
        name: "Monsieur Spoon The Luc Bali",
        category: ["Brunch & Bakery", "Coffee"],
        note: "Classic French bakery and café in Berawa offering croissants, artisan breads, and relaxed European brunch.",
        query: "Monsieur Spoon The Luc Berawa",
      },
      {
        name: "Milk & Madu",
        category: ["Brunch & Bakery", "Coffee", "Italian", "Western"],
        note: "Lively, family-friendly Berawa favorite for hearty all-day breakfasts, great coffee, and wood-fired pizzas.",
        query: "Milk and Madu Berawa Canggu",
      },
    ],

    restaurant: [
      {
        name: "Ulekan",
        category: "Indonesian",
        note: "Modern Nusantara restaurant in Berawa celebrating rich traditional Indonesian spices in a stylish setting.",
        query: "Ulekan Bali Berawa Canggu",
      },
      {
        name: "Warung Made",
        category: "Indonesian",
        note: "Well-known local favorite on Jalan Subak Sari serving authentic Indonesian and Balinese comfort dishes.",
        query: "Warung Made Berawa Subak Sari",
      },
      {
        name: "Indigo",
        category: ["Japanese", "Western"],
        note: "Contemporary Japanese-European dining spot in Berawa offering fresh sashimi, creative rolls, and charcoal yakimono.",
        query: "Indigo Canggu Jl Pantai Berawa",
      },
      {
        name: "Sama Sama Prime",
        category: ["Japanese", "Grill & Steak"],
        note: "Upscale Japanese yakiniku and steakhouse specializing in premium Wagyu cuts, flame-grilled meats, and sushi.",
        query: "Sama Sama Prime Jl Raya Semat Canggu",
      },
      {
        name: "Kenji",
        category: ["Japanese", "Asian"],
        note: "Cozy Berawa Japanese spot serving fresh sushi, ramen, and comforting classics for casual dinners.",
        query: "Kenji Japanese Berawa Canggu",
      },
      {
        name: "Chicken Ramen Company",
        category: ["Japanese", "Asian"],
        note: "Casual noodle bar on Jalan Raya Semat dedicated to rich chicken-broth ramen bowls.",
        query: "Chicken Ramen Company Raya Semat Canggu",
      },
      {
        name: "Anaga Restaurant",
        category: "Asian",
        note: "Popular Berawa spot serving bold, authentic Thai cuisine from Tom Yum and Pad Thai to rich curries.",
        query: "Anaga Authentic Thai Cuisine Berawa Canggu",
      },
      {
        name: "Papa Lee's Taiwan Noodle",
        category: "Asian",
        note: "Cozy spot on Jalan Raya Semat specializing in authentic Taiwanese noodle bowls and savory broths.",
        query: "Papa Lees Taiwan Noodle Semat Canggu",
      },
      {
        name: "Bokashi",
        category: ["Healthy", "Japanese"],
        note: "Organic grocery and Japanese-inspired teahouse café serving clean soba, aburi rolls, matcha, and artisan teas.",
        query: "Bokashi Bali Subak Sari Berawa",
      },
      {
        name: "Sababa",
        category: "Middle Eastern",
        note: "Vibrant Berawa Middle Eastern kitchen serving flavorful kebabs, shawarma, falafel, and mezze.",
        query: "Sababa Bali Berawa Canggu",
      },
      {
        name: "Racine",
        category: ["Western", "Indonesian", "Grill & Steak"],
        note: "Warm French-Indonesian bistro and bakery in Berawa offering artisanal plates, pastries, and grilled mains.",
        query: "Racine Berawa Canggu",
      },
      {
        name: "L'Osteria Pizza e Cucina",
        category: ["Italian", "Western"],
        note: "Beloved neighborhood Italian restaurant serving authentic sourdough pizzas and handmade pasta.",
        query: "LOsteria Pizza e Cucina Canggu",
      },
      {
        name: "Cantina Bali Canggu",
        category: ["Italian", "Western"],
        note: "Atmospheric Italian cellar restaurant known for handmade pastas, artisanal pizzas, and curated wines.",
        query: "Cantina Classe Canggu",
      },
      {
        name: "Lola's Cantina Mexicana",
        category: "Mexican",
        note: "Festive Mexican cantina near the Canggu Shortcut famous for bold tacos, burritos, and creative margaritas.",
        query: "Lolas Cantina Mexicana Canggu",
      },
    ],

    nightlife: [
      {
        name: "Finns Beach Club",
        category: ["Beach Club", "Dining & Sunset", "Club & Party"],
        note: "Iconic Berawa beachfront club (~700 m away) with oceanfront pools, international dining, and daily DJs.",
        query: "Finns Beach Club Berawa Canggu",
      },
      {
        name: "Atlas Beach Club",
        category: ["Beach Club", "Club & Party", "Dining & Sunset"],
        note: "Massive beachfront entertainment destination in Berawa combining pools, restaurants, bars, and live events.",
        query: "Atlas Beach Club Berawa Canggu",
      },
      {
        name: "La Brisa",
        category: ["Beach Club", "Dining & Sunset"],
        note: "Bohemian reclaimed-wood beachfront venue at Echo Beach serving craft cocktails and fresh seafood at sunset.",
        query: "La Brisa Bali Echo Beach Canggu",
      },
      {
        name: "Café del Mar",
        category: ["Beach Club", "Dining & Sunset"],
        note: "Refined Mediterranean-inspired beachfront club featuring a huge infinity pool and chilled sunset sessions.",
        query: "Cafe del Mar Bali Canggu",
      },
      {
        name: "The Lawn",
        category: ["Beach Club", "Dining & Sunset"],
        note: "Laid-back Batu Bolong beachfront lounge for daytime sun, ocean views, sunset drinks, and casual dining.",
        query: "The Lawn Canggu",
      },
      {
        name: "Old Man's",
        category: ["Beach Club", "Bar & Wine", "Club & Party"],
        note: "Legendary beachfront beer garden and bar at Batu Bolong known for live music and lively late nights.",
        query: "Old Mans Canggu",
      },
      {
        name: "Sand Bar",
        category: ["Beach Club", "Bar & Wine"],
        note: "Casual barefoot beach bar right on Batu Bolong sand for sunset beers and late-night oceanfront vibes.",
        query: "Sand Bar Batu Bolong Canggu",
      },
      {
        name: "Times Beach Warung",
        category: ["Beach Club", "Dining & Sunset"],
        note: "Easygoing beachfront hangout for cold drinks, simple bites, and front-row ocean sunsets.",
        query: "Times Beach Warung Canggu",
      },
      {
        name: "The Mesa Bali",
        category: ["Club & Party", "Bar & Wine"],
        note: "Multi-level Berawa nightlife hub with rooftop lounge seating, craft cocktails, and high-energy DJs.",
        query: "The Mesa Bali Berawa",
      },
      {
        name: "The Mail Room",
        category: ["Bar & Wine", "Dining & Sunset"],
        note: "Intimate Berawa wine bar and bistro offering curated pours, refined small plates, and cozy evening vibes.",
        query: "The Mail Room Berawa Canggu",
      },
      {
        name: "The Shady Pig",
        category: ["Bar & Wine", "Club & Party"],
        note: "Hidden speakeasy cocktail bar in Berawa known for creative mixes, live DJs, and energetic nights.",
        query: "The Shady Pig Berawa Canggu",
      },
    ],

    gym: [
      {
        name: "CrossFit Canggu",
        category: "CrossFit",
        note: "High-energy Berawa box offering structured CrossFit classes, functional training, and coaching for all levels.",
        query: "CrossFit Canggu Berawa",
      },
      {
        name: "Level Up Gym",
        category: "Fitness Gym",
        note: "Modern Berawa fitness center well-equipped with strength machines, free weights, and cardio gear.",
        query: "Level Up Gym Berawa Canggu",
      },
      {
        name: "Alpha Gym",
        category: "Fitness Gym",
        note: "Straightforward neighborhood gym in Tibubeneng for relaxed strength and cardio sessions nearby.",
        query: "Alpha Gym Tibubeneng Canggu",
      },
    ],
  } as Record<
    string,
    {
      name: string;
      note: string;
      query: string;
      category?: string | string[];
      link?: string;
    }[]
  >,
};
