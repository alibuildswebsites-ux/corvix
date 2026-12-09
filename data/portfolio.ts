export type PortfolioItem = {
  id: string;
  title: string;
  client: string;
  description: string;
  projectType: string;
  capabilities: string[];
  verificationNote?: string;
  challenge: string;
  approach: string;
  capabilitiesIntro: string;
  outcome: string;
  tags: string[];
  imageUrl: string;
  ambientImageUrl: string;
  liveUrl: string;
  githubUrl: string;
};

export const portfolioItems: PortfolioItem[] = [
  {
    id: "lutz-roofing",
    title: "Commercial Roofing Website",
    client: "Lutz Roofing",
    description:
      "A commercial roofing website presenting installation, repairs, restoration, metal roof systems and asset-management services across the Great Lakes region.",
    challenge:
      "Commercial roofing buyers — facility managers, contractors, and property owners responsible for buildings — need to establish quickly whether a roofer covers their building type, roof system, and urgency. Lutz Roofing's offer spans installation, repairs and leak response, restoration, metal roof systems, and asset-management information, so the challenge was presenting that breadth as clear service pathways rather than one undifferentiated company overview, then giving visitors direct ways to start a service request or make contact.",
    approach:
      "We structured the site around the services a commercial client is actually choosing between. Each service area gets its own presentation with the problems it addresses, and repair and leak-response requests are kept separate from planned installation and restoration projects. Project photography shows the work in context, layouts respond across devices for visitors who may be on site or in the field, and contact routes stay unobstructed so a visitor who has found the right service can act without hunting for a form.",
    capabilitiesIntro:
      "The capabilities below describe what a visitor can actually do and learn on the delivered site: review each service area, follow a responsive repair or leak-response pathway, and reach the company through direct contact routes. Nothing on the page depends on claims a visitor cannot check — the services, pathways, and presentation are all live on the site today.",
    outcome:
      "The delivered result is a commercial roofing website that presents installation, repairs, restoration, metal roof systems, and asset-management services as distinct, navigable offerings with direct service-request and contact paths. The live site is the evidence: visitors can review each service area and reach the company through the routes built into the pages. Corvix makes no claim here about enquiries, rankings, or revenue the site may generate — those outcomes belong to the client's operations, not to this case study.",
    projectType: "Commercial roofing and facilities services website",
    capabilities: [
      "Commercial roof installation and roof-system information",
      "Responsive repair and leak-response service pathways",
      "Roof restoration and metal roof systems presentation",
      "Inspection, maintenance, and roof asset-management information",
      "Service-request and direct-contact conversion paths",
    ],
    tags: ["Commercial roofing", "Roof systems", "Facility maintenance", "Lead generation"],
    imageUrl: "/portfolio/lutz-roofing.webp",
    ambientImageUrl: "/portfolio/ambient/lutz-roofing.webp",
    liveUrl: "https://lutz-roofing.vercel.app",
    githubUrl: "",
  },
  {
    id: "maham-ali",
    title: "Clinical Nutrition Practice Website",
    client: "Maham Ali",
    description:
      "A clinical nutrition practice website for medical nutrition therapy, diet planning and public-health nutrition support in Pakistan.",
    challenge:
      "A clinical nutrition practice must communicate specialised services — medical nutrition therapy for chronic and diagnosed conditions, therapeutic diet planning, infant and young child feeding counselling, and targeted supplementary feeding support — to people who may be anxious, unwell, or comparing practitioners for the first time. The challenge was presenting clinical breadth clearly and calmly, explaining condition-specific support without overstating it, and making consultation booking easy to find from every service page.",
    approach:
      "We organised the site around the practice's actual services and the conditions they address, using plain-language explanations of medical nutrition therapy and of therapeutic diet planning shaped around clinical needs and daily routines. Infant and young child feeding counselling, including UNICEF-protocol-based guidance and supplementary feeding programme support, is presented as its own pathway rather than folded into a general services list. Consultation-booking routes stay visible throughout, and the layout is responsive for visitors arriving from search on mobile devices.",
    capabilitiesIntro:
      "These capabilities are what a visitor can do and learn on the live site: review condition information, understand how therapeutic diets are planned around clinical needs and daily routines, see feeding-counselling services described, and move through to consultation booking. The content presents the practice's documented services — it does not promise health outcomes for any individual.",
    outcome:
      "The project delivered a clinical nutrition practice website that sets out medical nutrition therapy, therapeutic diet planning, and feeding-counselling support in dedicated, understandable sections, with consultation-booking pathways throughout. Anyone can verify the delivered scope on the live site. This case study deliberately makes no claim about patient numbers, clinical results, or bookings — healthcare outcomes are personal and belong to the practitioner and their patients, not to a portfolio page.",
    projectType: "Healthcare professional and nutrition practice website",
    capabilities: [
      "Medical nutrition therapy for chronic and diagnosed conditions",
      "Therapeutic diet planning shaped around clinical needs and daily routines",
      "Infant and young child feeding counseling using UNICEF protocols",
      "Targeted supplementary feeding program support and documentation",
      "Condition information and consultation-booking pathways",
    ],
    tags: ["Medical nutrition therapy", "Therapeutic diet planning", "Nutrition counseling", "Healthcare"],
    imageUrl: "/portfolio/maham-ali.webp",
    ambientImageUrl: "/portfolio/ambient/maham-ali.webp",
    liveUrl: "https://maham-ali.vercel.app",
    githubUrl: "",
  },
  {
    id: "tabs-manager",
    title: "Financial Consulting Website",
    client: "Tabs",
    description:
      "A financial consulting website for construction, real estate and startups, presenting accounting, tax strategy, fractional CFO and advisory services.",
    challenge:
      "Tabs serves construction, real-estate, and startup clients across accounting, tax strategy, fractional CFO, and business advisory — a broad offer that can easily read as a generic list of services. The challenge was giving each service line a clear presentation of its own, signalling how the firm thinks about client finances, and making pricing and consultation pathways easy to find for a prospective client deciding whether to enquire.",
    approach:
      "We built dedicated service pages for accounting, financial reporting, fractional CFO support, and business advisory, with industry-specific messaging for construction, real estate, and startups so each audience can find the offer written for them. Dashboard-style financial visuals introduce the metrics and reporting the firm works with, giving the site a quantitative feel without publishing any client's data. Pricing and consultation routes are surfaced directly from the service pages.",
    capabilitiesIntro:
      "The delivered site covers the full advisory range in the capabilities below: accounting and financial reporting, tax strategy, fractional CFO services, and business and financial advisory, presented through dedicated pages and industry-specific messaging. Dashboard-style visuals support the presentation throughout; no client financial data appears anywhere on the site.",
    outcome:
      "Tabs received a financial consulting website that presents accounting, tax strategy, fractional CFO, and advisory services through dedicated pages, with industry-specific messaging and visible pricing and consultation pathways. The live site demonstrates the delivered scope. This case study claims nothing about client acquisition, revenue, or advisory outcomes — those remain the firm's confidential business, and this page's job is to show what was built.",
    projectType: "Financial consulting and services website",
    capabilities: [
      "Service pages for accounting, financial reporting, fractional CFO, and business advisory",
      "Dashboard-style financial visuals introducing business metrics and reporting concepts",
      "Pricing and consultation pathways for prospective clients",
      "Industry-specific service messaging for construction, real estate, and startups",
    ],
    tags: ["Financial services", "Accounting", "Fractional CFO", "Lead generation"],
    imageUrl: "/portfolio/tabs.webp",
    ambientImageUrl: "/portfolio/ambient/tabs.webp",
    liveUrl: "https://tabs-two-opal.vercel.app",
    githubUrl: "https://github.com/alibuildswebsites-ux/tabs",
  },
  {
    id: "lofton-platform",
    title: "Real Estate Website & Property Platform",
    client: "Lofton Realty",
    description:
      "A real-estate brokerage website for Texas and Gulf Coast markets, with property discovery and pathways for buyers, sellers and investors.",
    challenge:
      "A real-estate brokerage operating across Texas and additional Gulf Coast markets must serve three different journeys at once — buyers searching for a property, sellers presenting a home, and investors comparing opportunities — without forcing all of them through one generic homepage. The challenge was turning a multi-market property offer into searchable, filterable discovery, giving each audience a dedicated path, and keeping enquiry routes obvious throughout.",
    approach:
      "The platform centres on property listing discovery and featured-property presentation, with listing filters that let visitors narrow by what matters to them. Dedicated pathways for buyers, sellers, and investors sit alongside coverage content for Texas and Gulf Coast markets, company and team information, and buyer resources. Property enquiry and general contact flows are built into the journey rather than appended to it, and the layout responds across devices for visitors browsing on the move.",
    capabilitiesIntro:
      "What the delivered platform includes: property search and listing discovery with filters, featured-property presentation, separate buyer, seller, and investor pathways, multi-market coverage content for Texas and Gulf Coast markets, and enquiry and contact flows tied into the property journey. Company, team, and buyer-resource pages support the brokerage's credibility alongside the listings.",
    outcome:
      "Lofton Realty launched with a brokerage website and property platform that pairs listing discovery and filters with dedicated buyer, seller, and investor pathways and clear enquiry routes. The live platform is the verifiable result. This case study does not claim listing volumes, lead counts, or sales outcomes — property performance belongs to the brokerage, and this page documents the platform that was designed and built.",
    projectType: "Real-estate brokerage website",
    capabilities: [
      "Property listing discovery and featured-property presentation",
      "Dedicated pathways for buyers, sellers, and property investors",
      "Coverage content for Texas and additional Gulf Coast markets",
      "Property enquiry and general contact flows",
      "Company, team, and buyer-resource information",
    ],
    tags: ["Property search", "Listing filters", "Lead capture", "Multi-market content"],
    imageUrl: "/portfolio/lofton.webp",
    ambientImageUrl: "/portfolio/ambient/lofton.webp",
    liveUrl: "https://lofton-psi.vercel.app",
    githubUrl: "https://github.com/alibuildswebsites-ux/lofton",
  },
  {
    id: "jailbreak-detection",
    title: "Jailbreak Detection Analysis",
    client: "Jailbreak Detector",
    description:
      "An interactive NLP report evaluating a TF-IDF and Logistic Regression classifier for distinguishing jailbreak prompts from benign text.",
    challenge:
      "Evaluating whether machine learning can reliably distinguish jailbreak prompts from benign text is a measurement problem before it is a modelling one. The challenge was building an analysis a technical reader can actually audit: a cleaned dataset, transparent text features, a classifier evaluated on held-out data and cross-validation rather than training accuracy, and an honest discussion of interpretability and responsible use — presented interactively rather than as a static report.",
    approach:
      "We cleaned and prepared the prompt dataset and explored it before modelling, so the classification task is visible rather than assumed. Text is represented with a TF-IDF unigram and bigram feature pipeline, and a Logistic Regression classifier is evaluated with held-out data and cross-validation metrics. Model comparison, interpretability, and responsible-use considerations are reported alongside the scores, and the whole analysis is published as an interactive report readers can explore section by section.",
    capabilitiesIntro:
      "The report walks through the full pipeline listed below: dataset cleaning and exploratory prompt analysis, TF-IDF unigram and bigram features, a Logistic Regression classifier with held-out and cross-validation evaluation, and explicit treatment of interpretability and responsible use. Every stage is documented in the report itself, so readers can see where the data came from and how the metrics were produced.",
    outcome:
      "The delivered project is an interactive NLP analysis report showing how a TF-IDF and Logistic Regression pipeline distinguishes jailbreak prompts from benign text, with its evaluation approach and limitations documented in the report. Readers can inspect the dataset preparation, features, and cross-validation methodology on the live report page. This case study deliberately publishes no accuracy, precision, or recall figures of its own — the report's documented metrics, produced by its own pipeline on its own held-out data, are the evidence, and quoting them out of context here would misrepresent them.",
    projectType: "NLP classification project and interactive analysis report",
    capabilities: [
      "Dataset cleaning, preparation, and exploratory prompt analysis",
      "TF-IDF unigram and bigram text-feature pipeline",
      "Logistic Regression classifier with held-out and cross-validation metrics",
      "Model comparison, interpretability, and responsible-use considerations",
    ],
    tags: ["Natural language processing", "TF-IDF", "Logistic regression", "Model evaluation"],
    imageUrl: "/portfolio/jailbreak.webp",
    ambientImageUrl: "/portfolio/ambient/jailbreak.webp",
    liveUrl: "https://jailbreak-frontend.vercel.app",
    githubUrl: "",
  },
];
