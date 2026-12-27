/**
 * Landing page content. Partials loop over these arrays at build time
 * (see build/html-partials.ts), so editing copy never requires touching markup.
 */
import { icons } from './icons.ts';

export const stats = [
  { value: 4, suffix: '', label: 'Mobile networks supported' },
  { value: 99.9, suffix: '%', label: 'Successful delivery rate', decimals: 1 },
  { value: 3, suffix: 's', label: 'Average delivery time' },
  { value: 24, suffix: '/7', label: 'Wallet funding & support' },
];

export const billers = [
  'MTN', 'Airtel', 'Glo', '9mobile', 'DStv', 'GOtv', 'StarTimes', 'Showmax',
  'Ikeja Electric', 'Eko Electric', 'Abuja Electric', 'Ibadan Electric', 'WAEC', 'NECO', 'JAMB', 'NABTEB',
];

export const services = [
  {
    title: 'Data Bundles',
    description: 'SME, gifting and corporate data across MTN, Airtel, Glo and 9mobile — some of the lowest rates around, delivered in seconds.',
    icon: icons.data,
    tag: 'Most popular',
    featured: true,
  },
  {
    title: 'Airtime Top-up',
    description: 'Recharge any line on any network instantly. Top up yourself, family or customers from one wallet.',
    icon: icons.airtime,
  },
  {
    title: 'Electricity Bills',
    description: 'Prepaid tokens and postpaid payments for all major DisCos, with your token sent straight to your screen.',
    icon: icons.electricity,
  },
  {
    title: 'Cable TV',
    description: 'Renew DStv, GOtv, StarTimes and Showmax subscriptions in a few taps — no queues, no stress.',
    icon: icons.tv,
  },
  {
    title: 'Exam Pins',
    description: 'WAEC, NECO, NABTEB and JAMB e-pins generated instantly and saved to your transaction history.',
    icon: icons.exam,
  },
  {
    title: 'Wallet Funding',
    description: 'Fund 24/7 through your dedicated account number, card or bank transfer. Credit lands automatically.',
    icon: icons.wallet,
  },
];

export const fundingPoints = [
  { title: 'Your own account number', text: 'Get a dedicated, permanent account number linked to your MegaPlus wallet — it never changes.' },
  { title: 'Automatic, instant credit', text: 'Transfer from any Nigerian bank app or USSD and your wallet is credited within seconds.' },
  { title: 'Licensed payment partners', text: 'Payments are processed by CBN-licensed partners. We never store your card details.' },
];

export const steps = [
  { title: 'Download the app', text: 'Get MegaPlus on Google Play or the App Store and sign up in under a minute.', icon: icons.airtime },
  { title: 'Fund your wallet', text: 'Transfer to your dedicated account number or pay with your card.', icon: icons.wallet },
  { title: 'Buy & get it instantly', text: 'Choose data, airtime or a bill — delivery happens in seconds.', icon: icons.bolt },
];

/**
 * SAMPLE PRICES — replace with the client's live price list before launch.
 */
export const pricing = [
  {
    id: 'mtn', network: 'MTN', color: '#FFCC00', text: '#1A1C25',
    plans: [
      { size: '500MB', type: 'SME', validity: '30 days', price: '₦380' },
      { size: '1GB', type: 'SME', validity: '30 days', price: '₦650' },
      { size: '2GB', type: 'SME', validity: '30 days', price: '₦1,300' },
      { size: '3GB', type: 'SME', validity: '30 days', price: '₦1,950' },
      { size: '5GB', type: 'SME', validity: '30 days', price: '₦3,250' },
      { size: '10GB', type: 'SME', validity: '30 days', price: '₦6,500' },
    ],
  },
  {
    id: 'airtel', network: 'Airtel', color: '#E40000', text: '#FFFFFF',
    plans: [
      { size: '500MB', type: 'CG', validity: '30 days', price: '₦400' },
      { size: '1GB', type: 'CG', validity: '30 days', price: '₦700' },
      { size: '2GB', type: 'CG', validity: '30 days', price: '₦1,400' },
      { size: '5GB', type: 'CG', validity: '30 days', price: '₦3,500' },
      { size: '10GB', type: 'CG', validity: '30 days', price: '₦7,000' },
      { size: '15GB', type: 'CG', validity: '30 days', price: '₦10,500' },
    ],
  },
  {
    id: 'glo', network: 'Glo', color: '#00A651', text: '#FFFFFF',
    plans: [
      { size: '500MB', type: 'CG', validity: '30 days', price: '₦250' },
      { size: '1GB', type: 'CG', validity: '30 days', price: '₦480' },
      { size: '2GB', type: 'CG', validity: '30 days', price: '₦960' },
      { size: '3GB', type: 'CG', validity: '30 days', price: '₦1,440' },
      { size: '5GB', type: 'CG', validity: '30 days', price: '₦2,400' },
      { size: '10GB', type: 'CG', validity: '30 days', price: '₦4,800' },
    ],
  },
  {
    id: '9mobile', network: '9mobile', color: '#006F3C', text: '#FFFFFF',
    plans: [
      { size: '500MB', type: 'SME', validity: '30 days', price: '₦300' },
      { size: '1GB', type: 'SME', validity: '30 days', price: '₦550' },
      { size: '2GB', type: 'SME', validity: '30 days', price: '₦1,100' },
      { size: '3GB', type: 'SME', validity: '30 days', price: '₦1,650' },
      { size: '5GB', type: 'SME', validity: '30 days', price: '₦2,750' },
      { size: '10GB', type: 'SME', validity: '30 days', price: '₦5,500' },
    ],
  },
];

export const features = [
  { title: 'Instant delivery', text: 'Most purchases land in about 3 seconds, any time of day or night.', icon: icons.bolt },
  { title: 'Bank-grade security', text: 'Transaction PIN, OTP verification and encrypted connections protect every naira.', icon: icons.lock },
  { title: 'Instant receipts', text: 'Every purchase comes with a clear receipt and a searchable history.', icon: icons.receipt },
  { title: 'Cashback & referrals', text: 'Earn cashback on eligible purchases and bonuses when friends join.', icon: icons.gift },
  { title: '24/7 support', text: 'Real people on WhatsApp, email and in-app chat whenever you need help.', icon: icons.headset },
  { title: 'Automatic reversals', text: 'If a transaction fails, your money returns to your wallet automatically.', icon: icons.shield },
];

/**
 * SAMPLE TESTIMONIALS — replace with real customer feedback before launch.
 */
export const testimonials = [
  {
    quote: 'Data drops almost immediately after I pay. I’ve stopped buying from anywhere else — the prices are just better.',
    name: 'Chiamaka E.', role: 'Content creator', initials: 'CE',
  },
  {
    quote: 'Having my own account number for funding is a game changer. I transfer, and my wallet is credited before I close my bank app.',
    name: 'Tunde A.', role: 'Small business owner', initials: 'TA',
  },
  {
    quote: 'I pay for light, DStv and my children’s data from one place. Everything just works, and the receipts make it easy to keep track.',
    name: 'Halima B.', role: 'Civil servant', initials: 'HB',
  },
];

export const faqs = [
  {
    question: 'What is MegaPlus?',
    answer: 'MegaPlus is a digital utility platform for buying data bundles and airtime, paying electricity and cable TV bills, and purchasing exam pins — all from one secure wallet.',
  },
  {
    question: 'How do I fund my wallet?',
    answer: 'Every verified user gets a dedicated account number. Transfer any amount to it from your bank app or USSD and your wallet is credited automatically within seconds. You can also fund with your debit card.',
  },
  {
    question: 'How fast is delivery?',
    answer: 'Most data, airtime and bill payments are delivered within 3 seconds. Electricity tokens are shown on screen and saved in your transaction history.',
  },
  {
    question: 'What happens if a transaction fails?',
    answer: 'If a purchase fails after your wallet is debited, the amount is reversed to your wallet automatically. If you don’t see a reversal within 24 hours, contact support with your transaction reference.',
  },
  {
    question: 'Is my money safe?',
    answer: 'Yes. Wallet funding is handled by CBN-licensed payment partners, your account is protected by a transaction PIN and OTP verification, and we never store your card details.',
  },
  {
    question: 'Can I resell data and airtime?',
    answer: 'Yes. Reach out to our team to discuss reseller pricing and agent accounts for your business.',
  },
];

export const content = { stats, billers, services, fundingPoints, steps, pricing, features, testimonials, faqs };
