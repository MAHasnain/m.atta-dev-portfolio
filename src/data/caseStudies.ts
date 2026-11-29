export type CaseStudySection = {
 title: string;
 body: string;

 image?: {
  src: string;
  alt: string;
  width: number;
  height: number;
 };
};

export type CaseStudyContent = {
 intro: string;
 challenge: string;
 sections: CaseStudySection[];
 outcome: string;
};

export const caseStudies: Record<string, CaseStudyContent> = {
 edms: {
  intro:
   "A shared workspace where teams can find a document, read it and follow its review history.",

  challenge:
   "At Envision Technologies, documents were spread across departments. When a manager asked who had reviewed a file, the answer often meant finding the document first and then asking colleagues for an update.",

  sections: [
   {
    title: "Find the file in the right department",
    body:
     "I organised the repository around departments and folders so staff could use a structure they already understood. Someone who knows the title can search directly. Someone who only remembers the team or folder can narrow the list from there.",
    image: {
     src: "https://res.cloudinary.com/mahatta427/image/upload/v1795929344/documents-list_a3efdg.png",
     alt: "Document repository showing folders and documents",
     width: 1432,
     height: 590,
    },
   },
   {
    title: "Read the document where the review happens",
    body:
     "Opening a record brings the PDF, its details and its location together. A reviewer can read the document in the browser and return to the same record when they need to check its status.",
    image: {
     src: "https://res.cloudinary.com/mahatta427/image/upload/v1795929345/pdf-preview_wm8zyn.png",
     alt: "Document detail and approval history",
     width: 1432,
     height: 590,
    },
   },
   {
    title: "See how the review progressed",
    body:
     "The history records actions such as submitting a file and assigning a reviewer. A colleague picking up the work can see what happened before their turn, without asking the previous reviewer to reconstruct it.",
    image: {
     src: "https://res.cloudinary.com/mahatta427/image/upload/v1795929349/workflow-history_cyftdr.png",
     alt: "Document detail and approval history",
     width: 1432,
     height: 590,
    },
   },
   {
    title: "Give managers a wider view",
    body:
     "Reports show how documents are distributed across departments and statuses. A manager can start with that overview, then open an individual record when a question needs more detail.",
    image: {
     src: "https://res.cloudinary.com/mahatta427/image/upload/v1795929346/report_x01gjm.png",
     alt: "Document detail and approval history",
     width: 1432,
     height: 590,
    },
   },
  ],

  outcome:
   "The team has one place to answer two everyday questions: “Where is this file?” and “What has happened to it?” Staff can follow an individual review, while managers can look across departments.",
 },

 "malik-brand-zone": {
  intro:
   "A shopper can see exactly what they will pay on delivery. The owner can pick up that same order and manage it from a phone.",

  challenge:
   "The owner runs the store entirely from a phone. In the original inventory list, each row showed the product price and stock, but the only action beside it was Delete. Even a small stock correction meant leaving the list. On the customer side, an equally important question was how much cash to have ready when the parcel arrived.",

  sections: [
   {
    title: "Choose the outfit",
    body:
     "A shopper looking at the Swiss lawn two-piece can inspect the product photos, check the price and select an available size before adding it to the bag. The next step carries that selection through to checkout.",
    image: {
     src: "https://res.cloudinary.com/mahatta427/image/upload/v1795929358/product_cskwmc.png",
     alt: "Checkout showing a Rs. 2,100 outfit, Rs. 200 delivery fee and Rs. 2,300 total",
     width: 1432,
     height: 590,
    },
   },

   {
    title: "Know the full amount before ordering",
    body:
     "Checkout puts delivery details beside the order summary. In this example, the outfit costs Rs. 2,100 and delivery adds Rs. 200. The shopper sees the full Rs. 2,300 before placing the cash-on-delivery order, then receives an order number and a printable slip.",
    image: {
     src: "https://res.cloudinary.com/mahatta427/image/upload/v1795929355/checkout_z8hxzf.png",
     alt: "Checkout showing a Rs. 2,100 outfit, Rs. 200 delivery fee and Rs. 2,300 total",
     width: 1432,
     height: 590,
    },
   },
   {
    title: "Pick up the order on a phone",
    body:
     "The same order number appears in the owner’s order list. Opening it shows the item, total and current status. The owner can move it from Pending to Processing when packing begins, then mark it Shipped when the parcel goes out.",
    image: {
     src: "https://res.cloudinary.com/mahatta427/image/upload/v1795929357/order-page_nkqxjx.png",
     alt: "Order details showing a Rs. 2,100 outfit, Rs. 200 delivery fee and Rs. 2,300 total",
     width: 200,
     height: 400,
    },
   },
   {
    title: "Correct stock from the product list",
    body:
     "I placed a labelled Edit action beside each product. It opens the current details, including the existing photos. If the last item sells, the owner can set stock to zero, save and see the updated quantity in the list.",
   },
  ],

  outcome:
   "The shopper leaves with a payment amount and an order reference. The owner uses that reference to find the purchase, follow its delivery progress and keep the catalog current from the same phone.",
 },

 "envision-consulting": {
  intro:
   "A bilingual website that helps prospective clients in France explore ENVT’s consulting services and decide what to discuss with the team.",

  challenge:
   "A buyer exploring cloud infrastructure arrives with a different question from someone looking for cybersecurity support. The website needed to give each visitor a clear place to start and explain the company’s services in both English and French.",

  sections: [
   {
    title: "Start with the service that brought you here",
    body:
     "I grouped the services into tabs on the homepage. A visitor can open the relevant subject straight away or move between offerings while getting familiar with the company.",
    image: {
     src: "https://res.cloudinary.com/mahatta427/image/upload/v1795929352/envision_hslv3p.webp",
     alt: "ENVT Consulting homepage showing service tabs",
     width: 1432,
     height: 590,
    },
   },
   {
    title: "Explore the offering in two languages",
    body:
     "English and French versions give visitors a choice of language when reading about the firm. This matters when the person researching a service and the colleagues discussing it work in different languages.",
    image: {
     src: "https://res.cloudinary.com/mahatta427/image/upload/v1795929347/2-languages-screen_nllunh.jpg",
     alt: "ENVT Consulting service page showing English and French content",
     width: 1432,
     height: 590,
    },
   },
   {
    title: "Move from research to a conversation",
    body:
     "After exploring an offering, the visitor can reach the consulting team with a specific subject in mind. The service content gives that first conversation a starting point.",
    image: {
     src: "https://res.cloudinary.com/mahatta427/image/upload/v1795929350/contact-page_khr6bz.png",
     alt: "ENVT Consulting contact form with service subject pre-selected",
     width: 1432,
     height: 590,
    },
   },
  ],

  outcome:
   "A prospective client can identify a relevant service, understand how ENVT presents it and find the next step for discussing a project.",
 },

 "arco-bath": {
  intro:
   "An online bathroom catalog that helps buyers shortlist products before visiting the showroom.",

  challenge:
   "Buyers wanted to look at products and specifications from home. Without an online catalog, even deciding which collections were worth seeing could mean a showroom trip. The business also needed a clear way for someone browsing a product to ask a question.",

  sections: [
   {
    title: "Browse by the part of the bathroom you are planning",
    body:
     "I organised the catalog into collections such as showers, faucets, ceramics and fittings. A buyer working on the shower area can go straight to that collection and see the available styles together.",
    image: {
     src: "https://res.cloudinary.com/mahatta427/image/upload/v1795929344/arco-bath_ykdy3y.webp",
     alt: "Arco Bath collection and product specifications",
     width: 1432,
     height: 590,
    },
   },
   {
    title: "Build a shortlist before the visit",
    body:
     "The catalog pairs product photography with key specifications. Buyers can look closely at a finish and check the details that matter to their plan. I optimised the imagery for people browsing on a phone.",
    image: {
     src: "https://res.cloudinary.com/mahatta427/image/upload/v1795929344/products-collection_rdwyqo.jpg",
     alt: "Arco Bath collection and product specifications",
     width: 1432,
     height: 590,
    },
   },
   {
    title: "Take a product question to the showroom",
    body:
     "The contact area brings together the inquiry form, WhatsApp, phone and showroom directions. A buyer can choose whether to ask a quick question, send more detail or visit in person.",
    image: {
     src: "https://res.cloudinary.com/mahatta427/image/upload/v1795929344/contact-form_ktoeuc.png",
     alt: "Arco Bath collection and product specifications",
     width: 1432,
     height: 590,
    },
   },
  ],

  outcome:
   "The showroom conversation can now begin with a product the buyer has already seen. The buyer has a shortlist, and the showroom team has a clearer starting point for the inquiry.",
 },

 "ms-crown-stitch": {
  intro:
   "An embroidery quote workflow that delivers the customer’s requirements and artwork together in the studio owner’s inbox.",

  challenge:
   "An embroidery studio needs the design before it can quote a job. MS Crown Stitch’s previous website was slow, and email delivery problems meant some quote requests failed to reach the owner.",

  sections: [
   {
    title: "Show buyers what the studio can make",
    body:
     "I rebuilt the website around the way buyers prepare an inquiry. The gallery lets a customer look through completed embroidery work and identify examples that resemble what they want to commission.",
    image: {
     src: "https://res.cloudinary.com/mahatta427/image/upload/v1795929363/our-gallery_br7r2e.png",
     alt: "Embroidery gallery showing completed work",
     width: 1432,
     height: 590,
    },
   },
   {
    title: "Send the artwork with the brief",
    body:
     "The quote form collects the job requirements and the artwork in the same submission. That keeps the customer’s instructions connected to the design the studio needs to inspect.",
    image: {
     src: "https://res.cloudinary.com/mahatta427/image/upload/v1795929359/request-form_vj2pjk.png",
     alt: "Quote form with artwork upload",
     width: 1432,
     height: 590,
    },
   },
   {
    title: "Receive the request where the owner already works",
    body:
     "I configured email delivery for the studio’s domain so the owner can receive the request in Gmail, inspect the supplied artwork and reply from the inbox they use each day.",
   },
  ],

  outcome:
   "A buyer can move from viewing samples to requesting a quote in one visit. The studio receives the brief and artwork together and can continue the conversation directly with the customer.",
 },

 helplytics: {
  intro:
   "A peer-help platform where students and developers can ask for help, resolve a request and recognise the person who contributed.",

  challenge:
   "A useful request needs to reach someone with the right skills. Once the problem is solved, the contribution is easy to lose in a busy feed. For a 12-hour hackathon, I focused on making one complete exchange work from start to finish.",

  sections: [
   {
    title: "Make the request easy to understand",
    body:
     "The person asking for help can describe the problem, select a category, indicate urgency and list the relevant skills. Those details help another member decide whether they can contribute.",
    image: {
     src: "https://res.cloudinary.com/mahatta427/image/upload/v1795929354/new-request_gqdqc4.png",
     alt: "Helplytics platform interface",
     width: 1432,
     height: 590,
    },
   },
   {
    title: "Find a problem you can help solve",
    body:
     "Members can search and filter the feed, open a request and offer help. The request stays at the centre of the exchange through to resolution.",
    image: {
     src: "https://res.cloudinary.com/mahatta427/image/upload/v1795929355/offer-help_mccjct.png",
     alt: "Helplytics platform interface",
     width: 1432,
     height: 590,
    },
   },
   {
    title: "Give contributors a visible record",
    body:
     "Solved requests contribute to a helper’s reputation. Points, badges and a top-ten leaderboard make that contribution visible beyond the original conversation.",
    image: {
     src: "https://res.cloudinary.com/mahatta427/image/upload/v1795929351/leaderboard_cxfd4t.png",
     alt: "Helplytics platform interface",
     width: 1432,
     height: 590,
    },
   },
  ],

  outcome:
   "I built and deployed the working platform during the 12-hour hackathon. The demo follows one request from the initial question to a resolved issue and a recognised contribution.",
 },

 expensetrack: {
  intro:
   "A personal budgeting app that shows how today’s spending affects the money left in a budget.",

  challenge:
   "A monthly total arrives late if someone wants to make a spending decision today. I built ExpenseTrack around the moment immediately after recording an expense, when the user wants to know where they stand.",

  sections: [
   {
    title: "See the budget change as you spend",
    body:
     "After signing in, a user can record expenses and see spending alongside their budget. An alert shows when spending crosses the limit, making the change visible while the user can still act on it.",
    image: {
     src: "https://res.cloudinary.com/mahatta427/image/upload/v1795952673/screencapture-expense-tracker-sage-alpha-65-vercel-app-2026-11-29-16_38_36_efkmdp.png",
     alt: "ExpenseTrack budget screen showing spending and remaining budget",
     width: 1432,
     height: 590,
    },
   },
   {
    title: "Understand what contributed to the total",
    body:
     "The category breakdown shows where spending is concentrated. A user can then look through dated transactions to understand the entries behind a particular total.",
    image: {
     src: "https://res.cloudinary.com/mahatta427/image/upload/v1795952667/screencapture-expense-tracker-sage-alpha-65-vercel-app-2026-11-29-16_39_43_y6oauk.png",
     alt: "ExpenseTrack budget screen showing spending and remaining budget",
     width: 1432,
     height: 590,
    },
   },
   {
    title: "Keep a record when you need one",
    body:
     "Users can search their spending history, export a PDF or share a record through WhatsApp. The app can also be installed on a phone or desktop for regular use.",
    image: {
     src: "https://res.cloudinary.com/mahatta427/image/upload/v1795952663/screencapture-expense-tracker-sage-alpha-65-vercel-app-2026-11-29-16_39_21_wlywrq.png",
     alt: "ExpenseTrack budget screen showing spending and remaining budget",
     width: 1432,
     height: 590,
    },
   },
  ],

  outcome:
   "Someone checking their finances can move from “How much have I spent?” to “What did I spend it on?” using their own private transaction history.",
 },

 quizora: {
  intro:
   "Quizora gives learners a quick way to check what they know. They can choose a quiz, answer one question at a time and see how many they got right as soon as they finish.",

  challenge:
   "For this personal project, I focused on three questions a learner brings to a practice session: What will this quiz cover? How long is it? And when I finish, how will I know how I did?",

  sections: [
   {
    title: "Know what you’re starting",
    body:
     "After signing in, learners can browse the available quizzes. Each quiz card shows its topic, a short description and the number of questions. That gives someone a chance to choose a subject they want to practise and judge whether they have time to finish.",
    image: {
     src: "https://res.cloudinary.com/mahatta427/image/upload/v1795951917/screencapture-quizora-reactapp-netlify-app-2026-11-29-16_29_59_lgsx4o.png",
     alt: "Quizora homepage showing available quizzes",
     width: 1432,
     height: 590,
    },
   },
   {
    title: "Work through one question at a time",
    body:
     "I kept each question and its answer choices together on a single card. In the React quiz, for example, a learner is asked which company developed React. They choose from four answers and move to the next question. Quizora keeps track of their choices throughout the attempt.",
    image: {
     src: "https://res.cloudinary.com/mahatta427/image/upload/v1795953025/screencapture-quizora-reactapp-netlify-app-dashboard-2026-11-29-16_50_11_i1vz8h.png",
     alt: "Quizora homepage showing available quizzes",
     width: 1432,
     height: 590,
    },
   },
   {
    title: "See the result as soon as you finish",
    body:
     "On the last question, the next step changes to Submit Quiz. Quizora checks the answers and shows the score against the total number of questions. In the example shown here, the learner answered four of eight questions correctly. They can then return home to start fresh.",
    image: {
     src: "https://res.cloudinary.com/mahatta427/image/upload/v1795951923/screencapture-quizora-reactapp-netlify-app-quiz-5-2026-11-29-14_39_45_ef9n4s.png",
     alt: "Quizora homepage showing available quizzes",
     width: 1432,
     height: 590,
    },
   },
  ],

  outcome:
   "A learner can take a practice quiz independently, from choosing a topic to checking the final score. The question count sets expectations before they start, and the result gives them a clear answer to “How did I do?”",
 },
};
