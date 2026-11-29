export const projects = [
 {
  design: false,
  slug: "edms",
  name: "EDMS",
  type: "Enterprise software",
  image: "https://res.cloudinary.com/mahatta427/image/upload/v1795929344/edms_xnrjyl.webp",
  alt: "Document detail and approval history",
  role: "Lead full-stack engineer & system architect",
  stack: "Next.js, TypeScript, Express, PostgreSQL, Prisma",
  summary: "One place to find a document, review it and see who approved it.",
  challenge:
   "Documents lived across departments. Following an approval meant asking people for updates, and access history was hard to reconstruct.",
  delivery:
   "I designed the repository around departments and folders, then connected each document to its reviewers, permissions and audit history. Teams can inspect metadata and export workflow reports from the same system.",
 },
 {
  design: false,
  slug: "envision-consulting",
  name: "ENVT Consulting",
  type: "Bilingual corporate website",
  image: "https://res.cloudinary.com/mahatta427/image/upload/v1795929352/envision_hslv3p.webp",
  alt: "Envision Consulting project cover",
  role: "Website development",
  stack: "English and French website",
  live: "https://envision-site-alpha.vercel.app/",
  summary:
   "A bilingual introduction to Envision’s technology consulting services in France.",
  challenge:
   "Cloud infrastructure, cybersecurity and automation each need a clear entry point for buyers exploring the company in English or French.",
  delivery:
   "The homepage groups the services into interactive tabs. Visitors can explore an individual offering, switch language and reach the consulting team.",
 },
 {
  design: true,
  slug: "arco-bath",
  name: "Arco Bath",
  type: "Product catalog",
  image: "https://res.cloudinary.com/mahatta427/image/upload/v1795929344/arco-bath_ykdy3y.webp",
  alt: "Arco Bath collection and product specifications",
  role: "Lead full-stack engineer & UI/UX designer",
  stack: "Next.js, Cloudinary, Vercel",
  live: "https://arco-bath.com/",
  summary: "A showroom catalog that buyers can explore before their visit.",
  challenge:
   "Buyers needed to see the collections and compare product details before making a showroom trip.",
  delivery:
   "I organized products into visual collections, optimized the imagery for mobile and brought inquiry, WhatsApp, phone and showroom directions into the browsing flow.",
 },
 {
  design: false,
  slug: "ms-crown-stitch",
  name: "MS Crown Stitch",
  type: "Custom quote workflow",
  image: "https://res.cloudinary.com/mahatta427/image/upload/v1795929359/ms-crown-stitch_mothts.webp",
  alt: "Embroidery quote form with artwork upload",
  role: "Lead full-stack engineer & infrastructure specialist",
  stack: "Next.js, Cloudinary, Resend, Vercel",
  live: "https://mscrownstitch.com/",
  summary: "From embroidery artwork to a quote request in the studio’s inbox.",
  challenge:
   "The studio’s WordPress website was slow and quote emails were getting lost during delivery.",
  delivery:
   "I migrated the site to Next.js and built an artwork-upload form. The owner receives the requirements and artwork together in Gmail and can reply from the same inbox.",
 },
 {
  design: true,
  slug: "malik-brand-zone",
  name: "Malik Brand Zone",
  type: "E-commerce storefront",
  image: "https://res.cloudinary.com/mahatta427/image/upload/v1795929356/mbz_xw7zhf.webp",
  alt: "Product gallery and checkout flow",
  role: "Full-stack development",
  stack: "Next.js, Express, MongoDB, Cloudinary",
  live: "https://www.malikbrandzone.store/",
  summary: "A retail storefront paired with a mobile-friendly admin panel.",
  challenge:
   "Shoppers need size and stock information before ordering. The store owner manages products, banners and orders from a phone.",
  delivery:
   "I connected product galleries and stock states to bag and checkout flows, with a WhatsApp ordering option. The mobile admin brings catalog edits and incoming orders together.",
 },
 {
  archived: true,
  design: true,
  slug: "expensetrack",
  name: "ExpenseTrack",
  type: "Personal finance PWA",
  image: "https://res.cloudinary.com/mahatta427/image/upload/v1795952673/screencapture-expense-tracker-sage-alpha-65-vercel-app-2026-11-29-16_38_36_efkmdp.png",
  role: "Full-stack developer & UI/UX designer",
  stack: "Next.js, Tailwind CSS, Supabase",
  live: "https://expensetrack.vercel.app/",
  summary:
   "A personal budget dashboard that makes overspending visible as it happens.",
  challenge:
   "A monthly total gives little guidance while someone is making everyday spending decisions.",
  delivery:
   "I built Google sign-in, a private transaction ledger and a budget-versus-spending dashboard. Users can inspect category totals, export a PDF and install the app on their device.",
 },
 {
  design: false,
  slug: "helplytics",
  name: "Helplytics",
  type: "Hackathon project",
  image: "https://res.cloudinary.com/mahatta427/image/upload/v1795929350/helplytics_vhuepe.webp",
  alt: "Request feed and reputation leaderboard",
  role: "Solo developer",
  stack: "Next.js, TypeScript, Express, MongoDB, Zustand",
  live: "",
  summary:
   "A peer-help network where solved requests build a helper’s reputation.",
  challenge:
   "Students and developers needed a way to find relevant help and recognize the people who contributed.",
  delivery:
   "I shipped the request feed, help offers, resolution flow and reputation leaderboard in a 12-hour hackathon build.",
 },
 {
  archived: true,
  design: false,
  slug: "quizora",
  name: "Quizora",
  type: "Quiz application",
  image: "https://res.cloudinary.com/mahatta427/image/upload/v1795951917/screencapture-quizora-reactapp-netlify-app-2026-11-29-16_29_59_lgsx4o.png",
  role: "Full-stack development",
  stack: "React, Redux Toolkit, Supabase",
  live: "https://quizora-reactapp.netlify.app/",
  summary:
   "A quiz application built to explore state management and backend integration.",
  challenge:
   "The project called for coordinating interface state and backend data throughout a quiz.",
  delivery:
   "I used React for the interface, Redux Toolkit for shared application state and Supabase for backend integration.",
 },
];
