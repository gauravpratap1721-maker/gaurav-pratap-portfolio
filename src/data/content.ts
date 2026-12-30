export type Project = {
  slug: string
  title: string
  cardTitle: string
  eyebrow: string
  description: string
  year: string
  role: string
  tags: string[]
  image: string
  live?: { label: string; href: string }[]
  overview: string
  shipped: string[]
  stack: string[]
}

export const profile = {
  name: 'Gaurav Pratap Singh',
  short: 'Gaurav',
  role: 'React Native Developer',
  years: '5+ years',
  location: 'Gurugram, India',
  phone: '+91 7717633727',
  email: 'gauravpratap1721@gmail.com',
  gmail:
    'https://mail.google.com/mail/?view=cm&fs=1&to=gauravpratap1721@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gauravsingh1721',
  resume: '/Gaurav_Pratap_Singh_Resume.pdf',
  headline: 'I ship React Native apps for Android & iOS.',
  subhead:
    '5+ years building cross-platform Android and iOS apps for fintech and crypto — payments, exchange trading, native security, and App Store / Play Store releases.',
  portrait: '/images/portrait.png',
}

export const marquee = [
  'React Native',
  'TypeScript',
  'Stripe',
  'In-App Purchases',
  'CEX order books',
  'SSL pinning',
  'Video streaming',
  'Native modules',
  'Jest',
  'App Store',
  'Play Store',
]

export const projects: Project[] = [
  {
    slug: 'bitqik',
    title: 'BitQik',
    cardTitle: 'Crypto exchange, live on both stores',
    eyebrow: 'Crypto · Live',
    description:
      'Cryptocurrency exchange with market listings, deposits, trading, and spot/futures workflows — live on the Play Store and App Store.',
    year: '2023–Present',
    role: 'React Native Developer · Antier',
    tags: ['React Native', 'Trading', 'REST APIs', 'Android', 'iOS'],
    image: '/images/work-cex.png?v=2',
    overview:
      'BitQik is a production cryptocurrency exchange. I built the React Native app for Android and iOS: market listings, deposits, trading, and spot/futures-related workflows, then shipped it to the Play Store and App Store.',
    shipped: [
      'Market listings and exchange trading flows',
      'Deposit workflows on production REST APIs',
      'Spot and futures-related trading on Android and iOS',
      'Play Store and App Store releases',
    ],
    stack: ['React Native', 'TypeScript', 'REST APIs', 'Android', 'iOS'],
  },
  {
    slug: 'musicbull',
    title: 'MusicBull',
    cardTitle: 'Music royalty trading, shipped to production',
    eyebrow: 'Fintech · Live',
    description:
      'Production-scale music royalty trading app with Stripe, biometric login, secure storage, in-app purchases, and live streaming for influencers and events.',
    year: '2023–Present',
    role: 'React Native Developer · Antier',
    tags: ['React Native', 'Stripe', 'IAP', 'Biometrics', 'Streaming'],
    image: '/images/work-musicbull.png?v=2',
    live: [
      { label: 'Website', href: 'https://musicbull.com/' },
      {
        label: 'App Store',
        href: 'https://apps.apple.com/app/musicbull/id6737479555',
      },
    ],
    overview:
      'MusicBull lets fans and investors buy and sell units of real music royalties on a primary auction and a secondary market. I built production React Native surfaces for trading, payments, biometric login, premium subscriptions, and live-event video — the kind of app that has to feel as tight as a brokerage and as smooth as a consumer product.',
    shipped: [
      'Stripe checkout and wallet flows for real-money royalty trades',
      'Biometric login with Keychain / Keystore-backed secure storage',
      'In-app purchases for premium features and subscriptions',
      'CEX-style order-book buy/sell, bidding, and secondary-market transactions',
      'Real-time video streaming for influencer and live-event interactions',
      'Native-module work for video playback and high-frequency FlatList updates',
    ],
    stack: [
      'React Native',
      'TypeScript',
      'Redux Toolkit',
      'Stripe',
      'IAP',
      'Secure Storage',
      'Native modules',
    ],
  },
  {
    slug: 'wanna-eat',
    title: 'Wanna Eat',
    cardTitle: 'Food ordering, live on both stores',
    eyebrow: 'Consumer · Live',
    description:
      'Food ordering app with dish browsing, pre-scheduled bookings, maps, push notifications, and offline-friendly storage — published on Play Store and App Store.',
    year: '2021–2023',
    role: 'React Native Developer · Dev Technosys',
    tags: ['React Native', 'Firebase', 'Maps', 'Redux Toolkit', 'SQLite'],
    image: '/images/work-wannaeat.png?v=2',
    live: [
      {
        label: 'Play Store',
        href: 'https://play.google.com/store/apps/details?id=com.wannaeat',
      },
      {
        label: 'App Store',
        href: 'https://apps.apple.com/us/app/wannaeat/id1661904255',
      },
    ],
    overview:
      'Wanna Eat is a live food-ordering product: browse dishes, book ahead, and get meals from local kitchens. I owned React Native implementation across discovery, scheduling, maps, and notifications, then took the app through Play Store and App Store submission.',
    shipped: [
      'Dish browsing with SectionList performance for large menus',
      'Pre-scheduled booking flows for later pickup and delivery',
      'Google Maps for kitchen and delivery context',
      'Firebase auth and push notifications',
      'SQLite + AsyncStorage for offline-first session and cache',
      'Store submissions for Android and iOS',
    ],
    stack: [
      'React Native',
      'Firebase',
      'Google Maps',
      'Redux Toolkit',
      'Push notifications',
      'SQLite',
    ],
  },
  {
    slug: 'manual-kyc',
    title: 'react-native-manual-kyc',
    cardTitle: 'Open-source KYC kit, 3,500+ downloads',
    eyebrow: 'Open source · npm',
    description:
      'Published npm package for a 3-step KYC flow — profile, ID + selfie, extra documents — built for identity verification inside React Native apps.',
    year: '2024',
    role: 'Author',
    tags: ['npm', 'KYC', 'React Native', 'Identity'],
    image: '/images/work-kyc.png?v=2',
    live: [
      {
        label: 'npm',
        href: 'https://www.npmjs.com/package/react-native-manual-kyc',
      },
    ],
    overview:
      'react-native-manual-kyc is a drop-in KYC module: collect user details, capture identity documents and a selfie, then optional extra documents for higher limits. I published it to npm so other React Native teams can ship verification without rebuilding the flow from scratch.',
    shipped: [
      'Configurable Step 1 fields (name, address, phone, ID type)',
      'Step 2 identity + facial capture via image picker',
      'Step 3 extra document upload for limit increases',
      'Published package with 3,500+ downloads',
    ],
    stack: ['React Native', 'TypeScript', 'Image picker', 'npm'],
  },
]

export const skillGroups = [
  {
    title: 'Mobile',
    items: [
      'React Native',
      'React',
      'TypeScript',
      'JavaScript',
      'Hooks',
      'Native modules (Android / iOS)',
    ],
  },
  {
    title: 'State & data',
    items: [
      'Redux Toolkit',
      'Redux-Saga',
      'Thunk',
      'React Query',
      'Context API',
      'REST APIs',
    ],
  },
  {
    title: 'Payments & auth',
    items: [
      'Stripe',
      'PayPal WebView',
      'Google Play Billing',
      'Apple In-App Purchases',
      'Biometric auth',
      'Firebase Auth',
    ],
  },
  {
    title: 'Security',
    items: [
      'SSL pinning',
      'AES-256-GCM',
      'Keychain / Keystore',
      'MFA',
      'Device integrity',
      'Sumsub KYC',
    ],
  },
  {
    title: 'Realtime & media',
    items: [
      'Video streaming',
      'Video & audio calling',
      'Push notifications',
      'Firebase',
      'RudderStack',
      'CleverTap',
    ],
  },
  {
    title: 'Storage & quality',
    items: [
      'SQLite',
      'AsyncStorage',
      'Secure storage',
      'Jest',
      'Fastlane',
      'Play Store & App Store',
    ],
  },
]

export const experience = [
  {
    company: 'Antier Solutions Pvt. Ltd.',
    location: 'Mohali',
    role: 'React Native Developer',
    dates: 'Feb 2023 – Present',
    points: [
      'Shipped BitQik, a live crypto exchange with market listings, deposits, trading, and spot/futures workflows.',
      'Built MusicBull CEX-style trading — order-book buy/sell, bidding, secondary market, Stripe, and biometrics.',
      'Integrated Play Billing, Apple in-app purchases, and real-time video streaming with native-module performance work.',
      'Implemented SSL pinning, AES-256-GCM API encryption, Keychain/Keystore storage, MFA, Sumsub KYC, and native root/jailbreak checks.',
      'Integrated RudderStack and CleverTap, wrote Jest tests, and published react-native-manual-kyc (3,500+ downloads).',
    ],
  },
  {
    company: 'Dev Technosys Pvt. Ltd.',
    location: 'Jaipur',
    role: 'React Native Developer',
    dates: 'Sep 2021 – Feb 2023',
    points: [
      'Built and maintained multiple Android & iOS apps with React Native and Hooks.',
      'Integrated video/audio calling, push notifications, Google Maps, Apple Login, and third-party SDKs.',
      'Shipped offline-first architecture with SQLite and AsyncStorage.',
      'Owned Jest coverage and App Store / Play Store submissions, including Wanna Eat.',
    ],
  },
]

export const education = {
  school: 'Jaipur National University, Jaipur',
  degree: 'B.Tech — Computer Science',
  dates: '2017 – 2021',
}
