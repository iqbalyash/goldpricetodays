export interface SeedCity {
  slug: string;
  name: string;
  localPremiumPercent: number;
  marketTimings: string;
  localDescription: string;
}

export interface SeedCountry {
  slug: string;
  name: string;
  currencyCode: string;
  currencySymbol: string;
  /** Bullion-quote tax. Editable starting value, not a live statutory feed. */
  defaultTaxPercent: number;
  /** Bullion-quote duty. Editable starting value, not a live statutory feed. */
  defaultDutyPercent: number;
  /** Jewellery GST/VAT default for the bill calculator. Not a second copy of the bullion tax. */
  jewelleryTaxPercent: number;
  usesTola: boolean;
  cities: SeedCity[];
}

export const seedMarkets: SeedCountry[] = [
  {
    slug: "pakistan",
    name: "Pakistan",
    currencyCode: "PKR",
    currencySymbol: "Rs",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: true,
    cities: [
      {
        slug: "karachi",
        name: "Karachi",
        localPremiumPercent: 0.35,
        marketTimings: "Sat–Thu, 11:00 AM – 8:00 PM PKT",
        localDescription:
          "Karachi Sarafa Bazaar is the main wholesale bullion screen for Pakistan. Dealers quote 24K and 22K by tola and gram, and the city premium sits on the country average.",
      },
      {
        slug: "lahore",
        name: "Lahore",
        localPremiumPercent: 0.4,
        marketTimings: "Sat–Thu, 11:00 AM – 7:30 PM PKT",
        localDescription:
          "Lahore Rang Mahal & Mall Road Bullion Market is the Punjab wholesale counter. Quotes follow the Pakistan benchmark with a small Lahore premium over the country average.",
      },
      {
        slug: "rawalpindi",
        name: "Rawalpindi",
        localPremiumPercent: 0.55,
        marketTimings: "Sat–Thu, 10:00 AM – 6:30 PM PKT",
        localDescription:
          "Rawalpindi Sarafa Bazaar, Raja Bazaar, is the twin-cities retail screen. Quotes follow the Pakistan benchmark with a wider local premium than Karachi.",
      },
      {
        slug: "islamabad",
        name: "Islamabad",
        localPremiumPercent: 0.5,
        marketTimings: "Sat–Thu, 11:00 AM – 8:00 PM PKT",
        localDescription:
          "Islamabad Jinnah Super & F-10 Gold Markets serve the capital's retail buyers. The premium is narrower than Rawalpindi and still above the country average.",
      },
      {
        slug: "peshawar",
        name: "Peshawar",
        localPremiumPercent: 0.6,
        marketTimings: "Sat–Thu, 10:00 AM – 7:00 PM PKT",
        localDescription:
          "Peshawar Namak Mandi & Saddar Sarafa is the Khyber Pakhtunkhwa bullion cluster. Local demand keeps the premium above the other Punjab counters.",
      },
      {
        slug: "faisalabad",
        name: "Faisalabad",
        localPremiumPercent: 0.45,
        marketTimings: "Sat–Thu, 10:30 AM – 7:30 PM PKT",
        localDescription:
          "Faisalabad Rail Bazaar Sarafa is the textile city's gold counter. Rates track the Pakistan average with a modest local premium.",
      },
      {
        slug: "multan",
        name: "Multan",
        localPremiumPercent: 0.48,
        marketTimings: "Sat–Thu, 10:00 AM – 7:00 PM PKT",
        localDescription:
          "Multan Hussain Agahi Sarafa is the south Punjab retail market. Buyers see a small premium over the country 24K and 22K screens.",
      },
      {
        slug: "sialkot",
        name: "Sialkot",
        localPremiumPercent: 0.42,
        marketTimings: "Sat–Thu, 10:00 AM – 7:00 PM PKT",
        localDescription:
          "Sialkot Sarafa Bazaar on Trunk Bazaar quotes export-city jewellery and bullion. The local premium stays close to the Lahore screen.",
      },
    ],
  },
  {
    slug: "india",
    name: "India",
    currencyCode: "INR",
    currencySymbol: "₹",
    defaultTaxPercent: 3,
    defaultDutyPercent: 6,
    jewelleryTaxPercent: 3,
    usesTola: false,
    cities: [
      {
        slug: "mumbai",
        name: "Mumbai",
        localPremiumPercent: 0.75,
        marketTimings: "Mon–Sat, 10:00 AM – 7:00 PM IST",
        localDescription:
          "Zaveri Bazaar Bullion Market is India's reference retail screen. GST and import duty are applied before the Mumbai premium.",
      },
      {
        slug: "new-delhi",
        name: "New Delhi",
        localPremiumPercent: 0.65,
        marketTimings: "Mon–Sat, 10:30 AM – 7:30 PM IST",
        localDescription:
          "Chandni Chowk & Karol Bagh is the Delhi bullion and jewellery corridor. The city premium is below Mumbai and above the country average.",
      },
      {
        slug: "chennai",
        name: "Chennai",
        localPremiumPercent: 0.55,
        marketTimings: "Mon–Sat, 10:00 AM – 8:00 PM IST",
        localDescription:
          "Chennai Sowcarpet Gold Market on NSC Bose Road is the Tamil Nadu wholesale counter. Quotes add a smaller premium than Mumbai.",
      },
      {
        slug: "bengaluru",
        name: "Bengaluru",
        localPremiumPercent: 0.5,
        marketTimings: "Mon–Sat, 10:00 AM – 7:30 PM IST",
        localDescription:
          "Bengaluru Avenue Road Bullion Market is the city's main gold street. Retail quotes sit close to the India average after tax and duty.",
      },
      {
        slug: "hyderabad",
        name: "Hyderabad",
        localPremiumPercent: 0.52,
        marketTimings: "Mon–Sat, 10:30 AM – 8:00 PM IST",
        localDescription:
          "Hyderabad Patthargatti & Abids Sarafa serves the Deccan retail trade. The local premium is a narrow spread over the country screen.",
      },
      {
        slug: "kolkata",
        name: "Kolkata",
        localPremiumPercent: 0.58,
        marketTimings: "Mon–Sat, 11:00 AM – 7:30 PM IST",
        localDescription:
          "Kolkata B.B. Ganguly Street & Bowbazar is the eastern bullion market. Dealers quote a modest premium over the India average.",
      },
      {
        slug: "ahmedabad",
        name: "Ahmedabad",
        localPremiumPercent: 0.48,
        marketTimings: "Mon–Sat, 10:00 AM – 7:00 PM IST",
        localDescription:
          "Ahmedabad Manek Chowk Bullion Market is the Gujarat wholesale screen. The city premium is the tightest of the listed India markets.",
      },
    ],
  },
  {
    slug: "uae",
    name: "United Arab Emirates",
    currencyCode: "AED",
    currencySymbol: "AED",
    defaultTaxPercent: 5,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 5,
    usesTola: false,
    cities: [
      {
        slug: "dubai",
        name: "Dubai",
        localPremiumPercent: 0.4,
        marketTimings: "Sat–Thu, 10:00 AM – 10:00 PM GST",
        localDescription:
          "Dubai Gold Souk, Deira, is the Gulf's main retail bullion screen. Investment bars start from the spot, then VAT and a small Dubai premium.",
      },
      {
        slug: "abu-dhabi",
        name: "Abu Dhabi",
        localPremiumPercent: 0.35,
        marketTimings: "Sat–Thu, 10:00 AM – 10:00 PM GST",
        localDescription:
          "Madinat Zayed Gold Centre is Abu Dhabi's covered bullion market. The local premium is slightly tighter than the Deira souk.",
      },
      {
        slug: "sharjah",
        name: "Sharjah",
        localPremiumPercent: 0.3,
        marketTimings: "Sat–Thu, 10:00 AM – 10:30 PM GST",
        localDescription:
          "Sharjah Gold Souk on Al Arouba Street is the emirate's retail counter. Buyers usually see the lowest listed UAE premium.",
      },
    ],
  },
  {
    slug: "saudi-arabia",
    name: "Saudi Arabia",
    currencyCode: "SAR",
    currencySymbol: "SAR",
    defaultTaxPercent: 15,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 15,
    usesTola: false,
    cities: [
      {
        slug: "riyadh",
        name: "Riyadh",
        localPremiumPercent: 0.45,
        marketTimings: "Sat–Thu, 10:00 AM – 10:00 PM AST",
        localDescription:
          "Al Batha Gold Market is Riyadh's main bullion souq. Quotes follow the international spot, then VAT and a small capital-city premium.",
      },
      {
        slug: "jeddah",
        name: "Jeddah",
        localPremiumPercent: 0.4,
        marketTimings: "Sat–Thu, 10:00 AM – 11:00 PM AST",
        localDescription:
          "Al Balad Gold Souk is Jeddah's historic gold quarter. The local premium is a touch below the Riyadh screen.",
      },
      {
        slug: "dammam",
        name: "Dammam",
        localPremiumPercent: 0.38,
        marketTimings: "Sat–Thu, 10:00 AM – 10:00 PM AST",
        localDescription:
          "Dammam King Saud Street Gold Market serves the Eastern Province. Retail quotes carry the smallest listed Saudi premium.",
      },
    ],
  },
  {
    slug: "usa",
    name: "United States",
    currencyCode: "USD",
    currencySymbol: "$",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "new-york",
        name: "New York",
        localPremiumPercent: 1.25,
        marketTimings: "Mon–Fri, 9:30 AM – 5:00 PM ET",
        localDescription:
          "Diamond District / COMEX Benchmark is the New York dealer screen. The city premium is a typical retail spread over the international spot. State sales tax is not included.",
      },
      {
        slug: "los-angeles",
        name: "Los Angeles",
        localPremiumPercent: 1.15,
        marketTimings: "Mon–Fri, 10:00 AM – 5:30 PM PT",
        localDescription:
          "Los Angeles Jewelry District on Hill Street is the West Coast dealer cluster. The retail premium sits just under the New York screen.",
      },
      {
        slug: "chicago",
        name: "Chicago",
        localPremiumPercent: 1.05,
        marketTimings: "Mon–Fri, 10:00 AM – 5:00 PM CT",
        localDescription:
          "Chicago Jewelers Row on Wabash Avenue quotes Midwest retail bullion. The local premium is narrower than the coastal dealer markets.",
      },
      {
        slug: "houston",
        name: "Houston",
        localPremiumPercent: 1,
        marketTimings: "Mon–Fri, 10:00 AM – 5:30 PM CT",
        localDescription:
          "Houston Gold & Jewelry District is the Gulf Coast retail screen. Dealers add the tightest listed US premium over the spot.",
      },
    ],
  },
  {
    slug: "uk",
    name: "United Kingdom",
    currencyCode: "GBP",
    currencySymbol: "£",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 20,
    usesTola: false,
    cities: [
      {
        slug: "london",
        name: "London",
        localPremiumPercent: 1.1,
        marketTimings: "Mon–Fri, 9:00 AM – 5:30 PM GMT",
        localDescription:
          "London Bullion Market / Hatton Garden is the UK dealer screen. Investment gold is quoted over the spot without VAT. The jewellery calculator uses a separate VAT default.",
      },
      {
        slug: "birmingham",
        name: "Birmingham",
        localPremiumPercent: 0.95,
        marketTimings: "Mon–Fri, 9:30 AM – 5:00 PM GMT",
        localDescription:
          "Birmingham Jewellery Quarter is the UK's manufacturing bullion district. The retail premium is below the London dealer screen.",
      },
      {
        slug: "manchester",
        name: "Manchester",
        localPremiumPercent: 0.9,
        marketTimings: "Mon–Sat, 10:00 AM – 5:00 PM GMT",
        localDescription:
          "Manchester Shudehill & King Street jewellers are the north-west retail counters. The local premium is the tightest of the listed UK cities.",
      },
    ],
  },
  {
    slug: "canada",
    name: "Canada",
    currencyCode: "CAD",
    currencySymbol: "C$",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "toronto",
        name: "Toronto",
        localPremiumPercent: 1.1,
        marketTimings: "Mon–Fri, 10:00 AM – 5:30 PM ET",
        localDescription:
          "Toronto's dealer counters follow the international spot in Canadian dollars. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed. The city premium is a typical retail spread.",
      },
      {
        slug: "vancouver",
        name: "Vancouver",
        localPremiumPercent: 1.05,
        marketTimings: "Mon–Fri, 10:00 AM – 5:30 PM PT",
        localDescription:
          "Vancouver bullion dealers quote a West Coast retail spread over the Canada average. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "montreal",
        name: "Montreal",
        localPremiumPercent: 1,
        marketTimings: "Mon–Fri, 10:00 AM – 5:00 PM ET",
        localDescription:
          "Montreal jewellers and bullion desks sit close to the Canada screen. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "australia",
    name: "Australia",
    currencyCode: "AUD",
    currencySymbol: "A$",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "sydney",
        name: "Sydney",
        localPremiumPercent: 1.05,
        marketTimings: "Mon–Fri, 9:00 AM – 5:00 PM AET",
        localDescription:
          "Sydney dealer screens convert the international spot into Australian dollars. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "melbourne",
        name: "Melbourne",
        localPremiumPercent: 1,
        marketTimings: "Mon–Fri, 9:00 AM – 5:00 PM AET",
        localDescription:
          "Melbourne bullion retailers quote a slightly tighter premium than Sydney. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "perth",
        name: "Perth",
        localPremiumPercent: 0.95,
        marketTimings: "Mon–Fri, 9:00 AM – 5:00 PM AWST",
        localDescription:
          "Perth is a minting and refining centre, and local retail quotes stay close to the Australia average. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "singapore",
    name: "Singapore",
    currencyCode: "SGD",
    currencySymbol: "S$",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "singapore",
        name: "Singapore",
        localPremiumPercent: 0.45,
        marketTimings: "Mon–Sat, 10:00 AM – 7:00 PM SGT",
        localDescription:
          "Singapore bullion desks quote investment gold in Singapore dollars over the international spot. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "malaysia",
    name: "Malaysia",
    currencyCode: "MYR",
    currencySymbol: "RM",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "kuala-lumpur",
        name: "Kuala Lumpur",
        localPremiumPercent: 0.55,
        marketTimings: "Mon–Sat, 10:00 AM – 7:00 PM MYT",
        localDescription:
          "Kuala Lumpur gold shops quote 24K and 22K in ringgit. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "penang",
        name: "Penang",
        localPremiumPercent: 0.5,
        marketTimings: "Mon–Sat, 10:00 AM – 6:30 PM MYT",
        localDescription:
          "George Town jewellers follow the Malaysia screen with a small local premium. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "johor-bahru",
        name: "Johor Bahru",
        localPremiumPercent: 0.48,
        marketTimings: "Mon–Sat, 10:00 AM – 7:00 PM MYT",
        localDescription:
          "Johor Bahru retail counters sit close to the country average. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "turkey",
    name: "Turkey",
    currencyCode: "TRY",
    currencySymbol: "₺",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "istanbul",
        name: "Istanbul",
        localPremiumPercent: 0.7,
        marketTimings: "Mon–Sat, 9:30 AM – 6:30 PM TRT",
        localDescription:
          "Istanbul's Grand Bazaar and Kapalıçarşı dealers are the national retail screen, quoted in lira. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "ankara",
        name: "Ankara",
        localPremiumPercent: 0.6,
        marketTimings: "Mon–Sat, 9:30 AM – 6:00 PM TRT",
        localDescription:
          "Ankara jewellers follow the Istanbul benchmark with a narrower premium. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "izmir",
        name: "Izmir",
        localPremiumPercent: 0.58,
        marketTimings: "Mon–Sat, 9:30 AM – 6:30 PM TRT",
        localDescription:
          "Izmir Kemeraltı gold shops quote a modest premium over the Turkey average. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "china",
    name: "China",
    currencyCode: "CNY",
    currencySymbol: "¥",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "shanghai",
        name: "Shanghai",
        localPremiumPercent: 0.4,
        marketTimings: "Mon–Fri, 9:00 AM – 3:30 PM CST",
        localDescription:
          "Shanghai is the reference yuan screen for investment gold. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "beijing",
        name: "Beijing",
        localPremiumPercent: 0.45,
        marketTimings: "Mon–Fri, 9:00 AM – 5:00 PM CST",
        localDescription:
          "Beijing retail jewellers quote a small premium over the Shanghai screen. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "shenzhen",
        name: "Shenzhen",
        localPremiumPercent: 0.35,
        marketTimings: "Mon–Sat, 10:00 AM – 7:00 PM CST",
        localDescription:
          "Shenzhen Shuibei is a major jewellery wholesale cluster. The listed premium is the tightest of the China cities. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "japan",
    name: "Japan",
    currencyCode: "JPY",
    currencySymbol: "¥",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "tokyo",
        name: "Tokyo",
        localPremiumPercent: 0.8,
        marketTimings: "Mon–Fri, 10:00 AM – 6:00 PM JST",
        localDescription:
          "Tokyo bullion dealers quote gold in yen over the international spot. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "osaka",
        name: "Osaka",
        localPremiumPercent: 0.75,
        marketTimings: "Mon–Fri, 10:00 AM – 6:00 PM JST",
        localDescription:
          "Osaka retail counters sit just under the Tokyo premium. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "germany",
    name: "Germany",
    currencyCode: "EUR",
    currencySymbol: "€",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "frankfurt",
        name: "Frankfurt",
        localPremiumPercent: 0.9,
        marketTimings: "Mon–Fri, 9:00 AM – 5:00 PM CET",
        localDescription:
          "Frankfurt is the euro-area dealer reference on this site. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "berlin",
        name: "Berlin",
        localPremiumPercent: 1,
        marketTimings: "Mon–Fri, 10:00 AM – 6:00 PM CET",
        localDescription:
          "Berlin jewellers add a small retail premium over the Germany average. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "munich",
        name: "Munich",
        localPremiumPercent: 0.95,
        marketTimings: "Mon–Fri, 10:00 AM – 6:00 PM CET",
        localDescription:
          "Munich bullion shops quote close to the Frankfurt screen. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "south-africa",
    name: "South Africa",
    currencyCode: "ZAR",
    currencySymbol: "R",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "johannesburg",
        name: "Johannesburg",
        localPremiumPercent: 0.85,
        marketTimings: "Mon–Fri, 9:00 AM – 4:30 PM SAST",
        localDescription:
          "Johannesburg is the rand bullion screen, close to the country's refining trade. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "cape-town",
        name: "Cape Town",
        localPremiumPercent: 0.95,
        marketTimings: "Mon–Fri, 9:00 AM – 5:00 PM SAST",
        localDescription:
          "Cape Town retailers quote a wider premium than Johannesburg. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "egypt",
    name: "Egypt",
    currencyCode: "EGP",
    currencySymbol: "E£",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "cairo",
        name: "Cairo",
        localPremiumPercent: 0.8,
        marketTimings: "Sat–Thu, 10:00 AM – 8:00 PM EET",
        localDescription:
          "Cairo's gold districts, including Khan el-Khalili, are the national retail screen in Egyptian pounds. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "alexandria",
        name: "Alexandria",
        localPremiumPercent: 0.75,
        marketTimings: "Sat–Thu, 10:00 AM – 8:00 PM EET",
        localDescription:
          "Alexandria jewellers follow the Cairo screen with a slightly tighter premium. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "bangladesh",
    name: "Bangladesh",
    currencyCode: "BDT",
    currencySymbol: "৳",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: true,
    cities: [
      {
        slug: "dhaka",
        name: "Dhaka",
        localPremiumPercent: 0.6,
        marketTimings: "Sat–Thu, 10:00 AM – 8:00 PM BST",
        localDescription:
          "Dhaka Tanti Bazaar quotes gold in taka by gram and by bhori. This site's tola is 11.6638 g, the same weight used for that bhori comparison. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "chittagong",
        name: "Chittagong",
        localPremiumPercent: 0.65,
        marketTimings: "Sat–Thu, 10:00 AM – 8:00 PM BST",
        localDescription:
          "Chittagong gold shops follow the Dhaka screen with a small port-city premium. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "qatar",
    name: "Qatar",
    currencyCode: "QAR",
    currencySymbol: "QAR",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "doha",
        name: "Doha",
        localPremiumPercent: 0.4,
        marketTimings: "Sat–Thu, 10:00 AM – 10:00 PM AST",
        localDescription:
          "Doha Souq Waqif and the gold shops along Ali Bin Abdullah street are the Qatar retail screen. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "kuwait",
    name: "Kuwait",
    currencyCode: "KWD",
    currencySymbol: "KWD",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "kuwait-city",
        name: "Kuwait City",
        localPremiumPercent: 0.4,
        marketTimings: "Sat–Thu, 10:00 AM – 9:00 PM AST",
        localDescription:
          "Kuwait City gold souks quote bullion in dinars over the international spot. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "oman",
    name: "Oman",
    currencyCode: "OMR",
    currencySymbol: "OMR",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "muscat",
        name: "Muscat",
        localPremiumPercent: 0.42,
        marketTimings: "Sat–Thu, 10:00 AM – 9:00 PM GST",
        localDescription:
          "Muscat Mutrah and the city gold shops are the Oman retail screen, quoted in rials. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "switzerland",
    name: "Switzerland",
    currencyCode: "CHF",
    currencySymbol: "CHF",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "zurich",
        name: "Zurich",
        localPremiumPercent: 0.5,
        marketTimings: "Mon–Fri, 9:00 AM – 6:00 PM CET",
        localDescription:
          "Zurich is the Swiss franc bullion screen on this site. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "geneva",
        name: "Geneva",
        localPremiumPercent: 0.55,
        marketTimings: "Mon–Fri, 9:00 AM – 6:00 PM CET",
        localDescription:
          "Geneva dealers quote a small premium over the Switzerland average. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "hong-kong",
    name: "Hong Kong",
    currencyCode: "HKD",
    currencySymbol: "HK$",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "hong-kong",
        name: "Hong Kong",
        localPremiumPercent: 0.4,
        marketTimings: "Mon–Sat, 10:00 AM – 7:00 PM HKT",
        localDescription:
          "Hong Kong gold shops quote the local screen in Hong Kong dollars. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "nepal",
    name: "Nepal",
    currencyCode: "NPR",
    currencySymbol: "NPR",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: true,
    cities: [
      {
        slug: "kathmandu",
        name: "Kathmandu",
        localPremiumPercent: 0.55,
        marketTimings: "Sun–Fri, 10:00 AM – 7:00 PM NPT",
        localDescription:
          "Kathmandu New Road quotes gold in rupees by gram and by tola. This site's tola is 11.6638 g. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "pokhara",
        name: "Pokhara",
        localPremiumPercent: 0.65,
        marketTimings: "Sun–Fri, 10:00 AM – 7:00 PM NPT",
        localDescription:
          "Pokhara jewellers follow the Kathmandu screen with a wider local premium. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "sri-lanka",
    name: "Sri Lanka",
    currencyCode: "LKR",
    currencySymbol: "LKR",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "colombo",
        name: "Colombo",
        localPremiumPercent: 0.6,
        marketTimings: "Mon–Sat, 9:30 AM – 6:30 PM SLST",
        localDescription:
          "Colombo Pettah is the Sri Lanka rupee screen. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "kandy",
        name: "Kandy",
        localPremiumPercent: 0.7,
        marketTimings: "Mon–Sat, 9:30 AM – 6:30 PM SLST",
        localDescription:
          "Kandy gold shops quote a wider premium than Colombo. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "thailand",
    name: "Thailand",
    currencyCode: "THB",
    currencySymbol: "฿",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "bangkok",
        name: "Bangkok",
        localPremiumPercent: 0.5,
        marketTimings: "Mon–Sat, 10:00 AM – 7:00 PM ICT",
        localDescription:
          "Bangkok Yaowarat is the baht bullion and jewellery screen. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "chiang-mai",
        name: "Chiang Mai",
        localPremiumPercent: 0.6,
        marketTimings: "Mon–Sat, 10:00 AM – 7:00 PM ICT",
        localDescription:
          "Chiang Mai retailers add a small premium over the Thailand average. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "indonesia",
    name: "Indonesia",
    currencyCode: "IDR",
    currencySymbol: "Rp",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "jakarta",
        name: "Jakarta",
        localPremiumPercent: 0.55,
        marketTimings: "Mon–Sat, 9:00 AM – 6:00 PM WIB",
        localDescription:
          "Jakarta is the rupiah gold screen for Indonesia. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "surabaya",
        name: "Surabaya",
        localPremiumPercent: 0.6,
        marketTimings: "Mon–Sat, 9:00 AM – 6:00 PM WIB",
        localDescription:
          "Surabaya gold shops follow the Jakarta screen with a small city premium. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "vietnam",
    name: "Vietnam",
    currencyCode: "VND",
    currencySymbol: "₫",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "ho-chi-minh-city",
        name: "Ho Chi Minh City",
        localPremiumPercent: 0.5,
        marketTimings: "Mon–Sat, 8:30 AM – 6:00 PM ICT",
        localDescription:
          "Ho Chi Minh City is the main dong gold screen. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "hanoi",
        name: "Hanoi",
        localPremiumPercent: 0.55,
        marketTimings: "Mon–Sat, 8:30 AM – 6:00 PM ICT",
        localDescription:
          "Hanoi jewellers quote close to the Ho Chi Minh City screen. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "philippines",
    name: "Philippines",
    currencyCode: "PHP",
    currencySymbol: "₱",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "manila",
        name: "Manila",
        localPremiumPercent: 0.55,
        marketTimings: "Mon–Sat, 10:00 AM – 7:00 PM PHT",
        localDescription:
          "Manila is the peso gold screen for the Philippines. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "cebu",
        name: "Cebu",
        localPremiumPercent: 0.65,
        marketTimings: "Mon–Sat, 10:00 AM – 7:00 PM PHT",
        localDescription:
          "Cebu retailers quote a wider premium than Manila. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "south-korea",
    name: "South Korea",
    currencyCode: "KRW",
    currencySymbol: "₩",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "seoul",
        name: "Seoul",
        localPremiumPercent: 0.45,
        marketTimings: "Mon–Fri, 9:30 AM – 6:00 PM KST",
        localDescription:
          "Seoul is the won bullion screen. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "busan",
        name: "Busan",
        localPremiumPercent: 0.55,
        marketTimings: "Mon–Fri, 9:30 AM – 6:00 PM KST",
        localDescription:
          "Busan shops add a small premium over the South Korea average. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "france",
    name: "France",
    currencyCode: "EUR",
    currencySymbol: "€",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "paris",
        name: "Paris",
        localPremiumPercent: 0.85,
        marketTimings: "Mon–Sat, 10:00 AM – 7:00 PM CET",
        localDescription:
          "Paris is the euro retail screen for France. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "lyon",
        name: "Lyon",
        localPremiumPercent: 0.8,
        marketTimings: "Mon–Sat, 10:00 AM – 7:00 PM CET",
        localDescription:
          "Lyon jewellers quote slightly tighter than the Paris premium. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "italy",
    name: "Italy",
    currencyCode: "EUR",
    currencySymbol: "€",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "milan",
        name: "Milan",
        localPremiumPercent: 0.85,
        marketTimings: "Mon–Sat, 9:30 AM – 7:00 PM CET",
        localDescription:
          "Milan is the Italy gold screen in euros. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "rome",
        name: "Rome",
        localPremiumPercent: 0.9,
        marketTimings: "Mon–Sat, 9:30 AM – 7:00 PM CET",
        localDescription:
          "Rome retailers quote a slightly wider premium than Milan. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "spain",
    name: "Spain",
    currencyCode: "EUR",
    currencySymbol: "€",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "madrid",
        name: "Madrid",
        localPremiumPercent: 0.8,
        marketTimings: "Mon–Sat, 10:00 AM – 8:00 PM CET",
        localDescription:
          "Madrid is the Spain euro gold screen. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "barcelona",
        name: "Barcelona",
        localPremiumPercent: 0.85,
        marketTimings: "Mon–Sat, 10:00 AM – 8:00 PM CET",
        localDescription:
          "Barcelona shops add a small premium over the Madrid screen. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "austria",
    name: "Austria",
    currencyCode: "EUR",
    currencySymbol: "€",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "vienna",
        name: "Vienna",
        localPremiumPercent: 0.6,
        marketTimings: "Mon–Fri, 9:00 AM – 6:00 PM CET",
        localDescription:
          "Vienna is the Austria euro bullion screen. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "mexico",
    name: "Mexico",
    currencyCode: "MXN",
    currencySymbol: "MX$",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "mexico-city",
        name: "Mexico City",
        localPremiumPercent: 0.7,
        marketTimings: "Mon–Sat, 10:00 AM – 7:00 PM CST",
        localDescription:
          "Mexico City is the peso gold screen. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "guadalajara",
        name: "Guadalajara",
        localPremiumPercent: 0.75,
        marketTimings: "Mon–Sat, 10:00 AM – 7:00 PM CST",
        localDescription:
          "Guadalajara jewellers follow the Mexico City screen with a small city premium. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "brazil",
    name: "Brazil",
    currencyCode: "BRL",
    currencySymbol: "R$",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "sao-paulo",
        name: "São Paulo",
        localPremiumPercent: 0.75,
        marketTimings: "Mon–Fri, 10:00 AM – 6:00 PM BRT",
        localDescription:
          "São Paulo is the real gold screen for Brazil. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "rio-de-janeiro",
        name: "Rio de Janeiro",
        localPremiumPercent: 0.85,
        marketTimings: "Mon–Fri, 10:00 AM – 6:00 PM BRT",
        localDescription:
          "Rio de Janeiro retailers quote a wider premium than São Paulo. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "new-zealand",
    name: "New Zealand",
    currencyCode: "NZD",
    currencySymbol: "NZ$",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "auckland",
        name: "Auckland",
        localPremiumPercent: 0.65,
        marketTimings: "Mon–Fri, 9:00 AM – 5:00 PM NZST",
        localDescription:
          "Auckland is the New Zealand dollar gold screen. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "wellington",
        name: "Wellington",
        localPremiumPercent: 0.7,
        marketTimings: "Mon–Fri, 9:00 AM – 5:00 PM NZST",
        localDescription:
          "Wellington shops quote a small premium over the Auckland screen. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "bahrain",
    name: "Bahrain",
    currencyCode: "BHD",
    currencySymbol: "BHD",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "manama",
        name: "Manama",
        localPremiumPercent: 0.4,
        marketTimings: "Sat–Thu, 10:00 AM – 9:00 PM AST",
        localDescription:
          "Manama Gold City is the Bahrain dinar retail screen. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
  {
    slug: "ghana",
    name: "Ghana",
    currencyCode: "GHS",
    currencySymbol: "GH₵",
    defaultTaxPercent: 0,
    defaultDutyPercent: 0,
    jewelleryTaxPercent: 0,
    usesTola: false,
    cities: [
      {
        slug: "accra",
        name: "Accra",
        localPremiumPercent: 0.7,
        marketTimings: "Mon–Sat, 9:00 AM – 6:00 PM GMT",
        localDescription:
          "Accra is the cedi gold screen. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
      {
        slug: "kumasi",
        name: "Kumasi",
        localPremiumPercent: 0.75,
        marketTimings: "Mon–Sat, 9:00 AM – 6:00 PM GMT",
        localDescription:
          "Kumasi jewellers follow the Accra screen with a small city premium. Tax and duty on this screen start at 0% until edited. They are not a live statutory feed.",
      },
    ],
  },
];
