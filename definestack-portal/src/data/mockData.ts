import type { Feature, Product, ProcessStep, BlogPost } from '@/types'

export const featuresData: Feature[] = [
  {
    id: 'product-thinking',
    title: 'Product Thinking',
    description: 'We start with the right questions and define solutions that matter.',
    iconType: 'lightbulb'
  },
  {
    id: 'engineering-excellence',
    title: 'Engineering Excellence',
    description: 'Clean architecture, best practices, and modern technologies.',
    iconType: 'code'
  },
  {
    id: 'purposeful-delivery',
    title: 'Purposeful Delivery',
    description: 'We ship, iterate, and support products that users love.',
    iconType: 'rocket'
  }
]

export const productsData: Product[] = [
  {
    id: 'warranty-store',
    title: 'Warranty Store',
    description:
      'Track product warranties and invoice receipts, fully offline, with reminders before cover runs out.',
    category: 'Mobile App',
    iconType: 'shield',
    iconImage: '/warranty-store/app-icon.png',
    features: [
      'Warranty and extended warranty tracking, with expiry calculated automatically',
      'Invoice and document storage attached to every item',
      'Fully offline and private — no account, no cloud, no analytics'
    ],
    screenshots: [
      '/warranty-store/screenshot-01-home.png',
      '/warranty-store/screenshot-02-products.png',
      '/warranty-store/screenshot-03-item-detail.png',
      '/warranty-store/screenshot-04-settings.png',
      '/warranty-store/screenshot-05-home-dark.png'
    ],
    status: 'Active',
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=in.definestack.warrantystore&hl=en',
    privacyPolicyUrl: '/apps/warrantystore/privacypolicy'
  },
  {
    id: 'stickydo',
    title: 'StickyDo',
    description:
      'Smart sticky notes to capture ideas, manage to-dos, and keep reminders right at your fingertips.',
    category: 'Desktop App',
    iconType: 'stickynotes',
    iconImage: '/stickydo/app-icon.png',
    screenshots: [
      '/stickydo/screenshot-01-hero.png',
      '/stickydo/screenshot-02-todos.png',
      '/stickydo/screenshot-03-notes.png',
      '/stickydo/screenshot-04-floating-note.png',
      '/stickydo/screenshot-05-settings.png'
    ],
    status: 'Active',
    linkUrl: 'https://apps.microsoft.com/detail/9nzgmrpj9fj2?hl=en-US&gl=IN',
    msStoreProductId: '9nzgmrpj9fj2'
  },
  {
    id: 'math-on',
    title: 'Math-On',
    description:
      'Jungle tug-of-war math practice for kids — addition, subtraction, times & more.',
    category: 'Mobile Game',
    iconType: 'generic',
    iconImage: '/math-on/app-icon.png',
    features: [
      'Jungle-themed tug-of-war math practice with four difficulty levels, from Sprout to Forest',
      'Play solo against the computer or head-to-head with a friend via local device-to-device multiplayer',
      'No ads, no accounts, and no personal data collected — built for kids'
    ],
    status: 'Coming Soon',
    privacyPolicyUrl: '/apps/mathon/privacypolicy'
  }
]

export const processStepsData: ProcessStep[] = [
  {
    stepNumber: 1,
    title: 'Define',
    description: 'We understand the problem, research and define the right solution.'
  },
  {
    stepNumber: 2,
    title: 'Build',
    description: 'We design and build with clean architecture and test as we progress.'
  },
  {
    stepNumber: 3,
    title: 'Deliver',
    description: 'We deliver quality software, support it and iterate with feedback.'
  }
]

export const blogPostsData: BlogPost[] = [
  {
    id: 'local-first-notes',
    title: 'Building a Local-First Notes App',
    description: 'Key decisions, data models and sync strategies.',
    date: 'May 12, 2024',
    readTime: '6 min read',
    iconType: 'notes'
  },
  {
    id: 'mmkv-vs-sqlite',
    title: 'MMKV vs SQLite for Mobile Apps',
    description: 'Performance, trade-offs and when to use what.',
    date: 'Apr 28, 2024',
    readTime: '7 min read',
    iconType: 'database'
  },
  {
    id: 'lightweight-warranty-tracker',
    title: 'Designing a Lightweight Warranty Tracker',
    description: 'Features, data model and reminder engine.',
    date: 'Apr 14, 2024',
    readTime: '5 min read',
    iconType: 'shield-clock'
  },
  {
    id: 'pragmatic-microservices',
    title: 'Pragmatic Microservices with .NET',
    description: 'Architecture, tooling and deployment patterns.',
    date: 'Mar 30, 2024',
    readTime: '8 min read',
    iconType: 'nodes'
  }
]
