/* =====================================================================
   CENTRAL SITE CONFIGURATION
   Edit everything from this one file — brand, contact, services,
   pricing, portfolio, FAQ, reviews, order process and more.
   ===================================================================== */

window.SITE = {
  brand: {
    name: "AB Creative",
    tagline: "Digital Innovation Studio",
    location: "Maharashtra, India",
    announcement: "Custom Websites • Responsive Design • Personalized Experiences",
    title: "AB Creative | Web Development & Digital Website Services",
    description: "Professional responsive websites for businesses, events, creators and personal brands. Explore custom website design, invitation websites, landing pages, e-commerce and gym & fitness websites.",
    ogImage: "assets/images/og-image.png"
  },

  contact: {
    phoneDisplay: "+91 83296 90258",
    phone: "+918329690258",
    whatsapp: "918329690258",
    whatsappDisplay: "+91 8329690258",
    email: "abcreative3105@gmail.com",
    linkedin: "https://linkedin.com/in/amar-bhoite-93685822a",
    linkedinDisplay: "linkedin.com/in/amar-bhoite-93685822a",
    github: "https://github.com/Amar3152",
    githubDisplay: "github.com/Amar3152"
  },

  currency: "₹",

  nav: [
    { label: "Home", url: "index.html" },
    { label: "About", url: "about.html" },
    { label: "Services", url: "services.html" },
    { label: "Portfolio", url: "portfolio.html" },
    { label: "Pricing", url: "pricing.html" },
    { label: "Reviews", url: "reviews.html" },
    { label: "Process", url: "order-process.html" },
    { label: "FAQ", url: "faq.html" },
    { label: "Contact", url: "contact.html" }
  ],

  footer: {
    quickLinks: [
      { label: "Home", url: "index.html" },
      { label: "About", url: "about.html" },
      { label: "Services", url: "services.html" },
      { label: "Portfolio", url: "portfolio.html" },
      { label: "Pricing", url: "pricing.html" },
      { label: "FAQ", url: "faq.html" },
      { label: "Contact", url: "contact.html" }
    ],
    serviceLinks: [
      { label: "Birthday Website", url: "services.html#birthday" },
      { label: "Proposal Website", url: "services.html#proposal" },
      { label: "Wedding Website", url: "services.html#wedding" },
      { label: "Baby Shower Website", url: "services.html#baby-shower" },
      { label: "Anniversary Website", url: "services.html#anniversary" },
      { label: "Festival Website", url: "services.html#festival" },
      { label: "Price List Website", url: "services.html#price-list" },
      { label: "Review Website", url: "services.html#customer-review" },
      { label: "Order Process Website", url: "services.html#order-process" },
      { label: "Gym Website", url: "services.html#gym" },
      { label: "E-commerce Website", url: "services.html#ecommerce" }
    ]
  },

  /* ---------------------------------------------------------------
     MAIN SERVICES — 11 purchasable website products
     Set `price` to null to hide a price; the UI labels prices as
     "Starting From". `image` can be set to a real image path later.
     --------------------------------------------------------------- */
  services: [
    {
      id: "birthday",
      name: "Birthday Website",
      category: "Celebrations",
      emoji: "🎂",
      tagline: "A joyful celebration website with balloons, confetti, gifts and memories.",
      description: "Make every birthday unforgettable with a personalized website filled with photo memories, a countdown to the big day, and delightful animations.",
      features: [
        "Personalized birthday message",
        "Photo gallery",
        "Birthday countdown",
        "Animated balloons",
        "Confetti effects",
        "Birthday cake animation",
        "Background music",
        "Memory section & timeline",
        "Fireworks & gift animation",
        "Mobile responsive design",
        "Shareable URL"
      ],
      price: 1999,
      delivery: "2–4 days",
      theme: { from: "#ff6b9d", to: "#ffb86b" },
      cta: "Create Birthday Website"
    },
    {
      id: "proposal",
      name: "Proposal Website",
      category: "Celebrations",
      emoji: "💍",
      tagline: "A romantic experience to pop the question in a way they'll never forget.",
      description: "A beautifully crafted proposal website that tells your love story, builds anticipation and ends with an unforgettable interactive moment.",
      features: [
        "Romantic hero section",
        "Couple photos",
        "Love story section",
        "Relationship timeline",
        "Animated hearts",
        "Love quotes",
        "Background music",
        "Proposal interaction",
        "Yes / No interaction",
        "Surprise animation",
        "Photo gallery",
        "Relationship counter"
      ],
      price: 1999,
      delivery: "3–5 days",
      theme: { from: "#ff7eb6", to: "#ff4081" },
      cta: "Create Proposal Website"
    },
    {
      id: "wedding",
      name: "Wedding Invitation Website",
      category: "Celebrations",
      emoji: "💐",
      tagline: "An elegant digital wedding invitation for your once-in-a-lifetime day.",
      description: "Share your wedding invitation beautifully online — complete with RSVP, venue maps, event schedule and a gallery your guests will love.",
      features: [
        "Bride & groom section",
        "Wedding date & countdown",
        "Event schedule",
        "Venue details",
        "Google Maps integration",
        "Online RSVP",
        "Family section",
        "Wedding story",
        "Photo gallery",
        "Background music",
        "Floral animation",
        "Digital invitation sharing"
      ],
      price: 1999,
      delivery: "4–7 days",
      theme: { from: "#c471f5", to: "#fa71cd" },
      cta: "Create Wedding Invitation"
    },
    {
      id: "baby-shower",
      name: "Baby Shower Website",
      category: "Celebrations",
      emoji: "🍼",
      tagline: "A soft, pastel celebration website to welcome the little one.",
      description: "A cute and dreamy baby shower website with balloons, clouds and stars — perfect for invitations, RSVPs and gift registries.",
      features: [
        "Baby-themed design",
        "Cute illustrations",
        "Event information",
        "Countdown",
        "RSVP",
        "Photo gallery",
        "Gift registry section",
        "Balloons & clouds",
        "Stars & pastel theme",
        "Mobile responsive layout"
      ],
      price: 1999,
      delivery: "3–5 days",
      theme: { from: "#a3e3ff", to: "#ffb3d9" },
      cta: "Create Baby Shower Website"
    },
    {
      id: "anniversary",
      name: "Anniversary Website",
      category: "Celebrations",
      emoji: "💞",
      tagline: "Celebrate years of togetherness with a beautiful anniversary website.",
      description: "A heartfelt anniversary website with your journey, memories and a celebration animation worthy of the milestone.",
      features: [
        "Couple introduction",
        "Relationship timeline",
        "Memory gallery",
        "Romantic quotes",
        "Photo slideshow",
        "Background music",
        "Anniversary counter",
        "Fireworks",
        "Celebration animation",
        "Video section"
      ],
      price: 1999,
      delivery: "3–5 days",
      theme: { from: "#ff9a9e", to: "#fad0c4" },
      cta: "Create Anniversary Website"
    },
    {
      id: "festival",
      name: "Festival Greeting Website",
      category: "Events",
      emoji: "🪔",
      tagline: "Reusable greeting websites for Diwali, Holi, Christmas, New Year & more.",
      description: "Send warm festival greetings with animated decorations, music and confetti — supporting Diwali, Holi, Eid, Christmas, New Year and custom festivals.",
      features: [
        "Festival greeting",
        "Animated decorations",
        "Fireworks",
        "Diyas / lanterns / flowers",
        "Background music",
        "Confetti",
        "Custom name",
        "Custom message",
        "Social sharing",
        "WhatsApp sharing"
      ],
      price: 1999,
      delivery: "1–3 days",
      theme: { from: "#f6d365", to: "#fda085" },
      cta: "Create Festival Greeting"
    },
    {
      id: "price-list",
      name: "Price List Website",
      category: "Business",
      emoji: "💲",
      tagline: "A professional digital menu & price list for your shop or service.",
      description: "Showcase your products and services with categories, prices, offers, search and instant WhatsApp ordering.",
      features: [
        "Categories",
        "Product / service cards",
        "Prices & images",
        "Offers & discounts",
        "Search",
        "Filters",
        "Contact button",
        "WhatsApp ordering",
        "Responsive design"
      ],
      price: 6999,
      delivery: "4–6 days",
      theme: { from: "#4facfe", to: "#00f2fe" },
      cta: "Create Price List Website"
    },
    {
      id: "customer-review",
      name: "Customer Review Website",
      category: "Business",
      emoji: "⭐",
      tagline: "Collect and showcase glowing reviews to build instant trust.",
      description: "A review website that displays testimonials, star ratings, photo and video reviews, before/after galleries and trust statistics.",
      features: [
        "Customer reviews",
        "Star ratings",
        "Review cards",
        "Photo reviews",
        "Video review section",
        "Before / after gallery",
        "Trust statistics",
        "Review submission",
        "Social proof",
        "Conversion CTA"
      ],
      price: 6999,
      delivery: "4–6 days",
      theme: { from: "#43e97b", to: "#38f9d7" },
      cta: "Create Review Website"
    },
    {
      id: "order-process",
      name: "Order Process Website",
      category: "Business",
      emoji: "📋",
      tagline: "Explain your order journey step-by-step with a modern animated timeline.",
      description: "A clean website that walks every customer through your complete order process — from choosing a service to post-launch support.",
      features: [
        "7-step animated timeline",
        "Step descriptions",
        "What customers get",
        "Estimated timelines",
        "WhatsApp integration",
        "Contact / order buttons",
        "Responsive design"
      ],
      price: 6999,
      delivery: "3–5 days",
      theme: { from: "#667eea", to: "#764ba2" },
      cta: "Create Order Process Website"
    },
    {
      id: "gym",
      name: "Gym Website",
      category: "Fitness",
      emoji: "🏋️",
      tagline: "A powerful, motivating website for your gym or fitness studio.",
      description: "A motivating fitness website with class schedules, trainer profiles, membership plans, photo galleries and WhatsApp booking — built to attract and convert new members.",
      features: [
        "Hero & branding section",
        "Class schedule & timings",
        "Trainer profiles",
        "Membership plans & pricing",
        "BMI / fitness tools",
        "Facility photo gallery",
        "Before / after gallery",
        "Testimonials & reviews",
        "Location & Google Map",
        "WhatsApp & booking buttons",
        "Mobile responsive design",
        "Shareable URL"
      ],
      price: 6999,
      delivery: "4–7 days",
      theme: { from: "#ff512f", to: "#dd2476" },
      cta: "Create Gym Website"
    },
    {
      id: "ecommerce",
      name: "E-commerce Website",
      category: "E-commerce",
      emoji: "🛒",
      tagline: "An online store to showcase products and take orders with ease.",
      description: "A modern online store with product catalog, categories, search, cart and WhatsApp-based checkout — perfect for selling online without complex platforms.",
      features: [
        "Product catalog",
        "Categories & search",
        "Product detail pages",
        "Shopping cart",
        "Order form",
        "WhatsApp checkout",
        "Offers & discounts",
        "Product reviews",
        "Gallery & images",
        "Responsive design"
      ],
      price: 12999,
      delivery: "7–12 days",
      theme: { from: "#fc466b", to: "#3f5efb" },
      cta: "Create E-commerce Website"
    }
  ],

  /* ---------------------------------------------------------------
     ADDITIONAL WEB SERVICES — 18 items
     --------------------------------------------------------------- */
  otherServices: [
    { name: "Business Website", description: "A professional multi-section website that builds trust and turns visitors into customers.", features: ["Services", "About", "Gallery", "Contact & WhatsApp"] },
    { name: "Portfolio Website", description: "Showcase your work, projects and skills in a clean, modern online portfolio.", features: ["Project gallery", "Case studies", "Testimonials", "Contact CTA"] },
    { name: "Landing Page", description: "A high-converting single page focused on one goal — your campaign, product or offer.", features: ["Hero section", "Lead form", "CTA buttons", "Fast loading"] },
    { name: "E-commerce Website", description: "An online store with products, cart and checkout-ready structure.", features: ["Product catalog", "Cart", "Order forms", "WhatsApp checkout"] },
    { name: "Gym Website", description: "A motivating fitness website with schedules, trainers, memberships and booking CTAs.", features: ["Class schedule", "Trainers", "Membership plans", "WhatsApp booking"] },
    { name: "Restaurant Website", description: "A mouth-watering website with menus, offers and table booking information.", features: ["Menu display", "Gallery", "Location & maps", "Order / reserve buttons"] },
    { name: "Salon Website", description: "A stylish website that helps salons showcase services and book appointments.", features: ["Service price list", "Stylists", "Booking CTA", "Gallery"] },
    { name: "Real Estate Website", description: "Present properties with beautiful listings and inquiry forms.", features: ["Property listings", "Image galleries", "Inquiry form", "WhatsApp contact"] },
    { name: "Educational Website", description: "For courses, tutorials and coaching — with content sections and enroll CTAs.", features: ["Course structure", "Syllabus", "Testimonials", "Enroll button"] },
    { name: "Personal Website", description: "A clean personal brand site for your name, story and links.", features: ["Bio", "Timeline", "Skills", "Contact"] },
    { name: "Custom Web Application", description: "A tailored web app built around your unique business logic and workflow.", features: ["Custom features", "Dashboards", "Database", "User-friendly UI"] },
    { name: "Admin Dashboard", description: "A clear dashboard to manage data, orders, customers or content.", features: ["Charts & KPIs", "Data tables", "CRUD panels", "Responsive"] },
    { name: "Database-powered Website", description: "Dynamic websites that store, manage and display your data.", features: ["MySQL database", "Content management", "Search & filters", "Reports"] },
    { name: "Website Redesign", description: "Transform an outdated website into a modern, high-performing experience.", features: ["Modern UI", "Speed optimization", "Mobile-first", "Brand refresh"] },
    { name: "Website Maintenance", description: "Keep your website secure, updated and running smoothly.", features: ["Updates", "Backups", "Fixes", "Monitoring"] },
    { name: "Bug Fixing", description: "Find and fix bugs in your existing website or application.", features: ["Diagnosis", "Code fixes", "Testing", "Documentation"] },
    { name: "Performance Optimization", description: "Make your website load faster and rank better.", features: ["Speed audit", "Image optimization", "Code cleanup", "Core Web Vitals"] },
    { name: "Responsive Design", description: "Make your website look perfect on every screen — from phone to desktop.", features: ["Mobile-first", "Tablet & desktop", "No horizontal scroll", "Touch friendly"] }
  ],

  /* ---------------------------------------------------------------
     PRICING PLANS
     --------------------------------------------------------------- */
  pricingPlans: [
    {
      name: "Basic",
      price: 2499,
      tag: "",
      description: "A single, polished page to get you online quickly.",
      features: [
        "Single page website",
        "Responsive design",
        "Basic animations",
        "Contact / WhatsApp button",
        "Basic customization",
        "2 revision rounds"
      ],
      popular: false
    },
    {
      name: "Standard",
      price: 7499,
      tag: "Most Popular",
      description: "A full multi-section website with personality.",
      features: [
        "Multi-section website",
        "Advanced animations",
        "Photo gallery",
        "Contact & inquiry forms",
        "Custom design",
        "SEO basics",
        "5 revision rounds"
      ],
      popular: true
    },
    {
      name: "Premium",
      price: 19999,
      tag: "",
      description: "A fully custom, feature-rich digital experience.",
      features: [
        "Fully customized website",
        "Advanced animations",
        "Interactive sections",
        "Custom functionality",
        "Advanced responsive design",
        "SEO optimization",
        "Priority support"
      ],
      popular: false
    }
  ],

  /* ---------------------------------------------------------------
     ORDER PROCESS — 7 steps
     --------------------------------------------------------------- */
  processSteps: [
    { title: "Choose Website", detail: "Browse the services and pick the website that matches your need — or describe a custom idea." },
    { title: "Share Your Requirements", detail: "Send your name, theme, photos and any specific ideas through the order form or WhatsApp." },
    { title: "Design & Development", detail: "Your website is designed and built with care — responsive, animated and on-brand." },
    { title: "Review & Changes", detail: "You review a live preview and request changes until everything feels just right." },
    { title: "Final Approval", detail: "Once you love it, you give the final go-ahead for delivery." },
    { title: "Website Delivery", detail: "Your website goes live on your own domain or a shareable URL, fully working." },
    { title: "Support", detail: "After launch we're here for fixes, updates and any help you need." }
  ],

  /* ---------------------------------------------------------------
     PORTFOLIO / DEMOS
     Set `image` to a real image path to use it; leave empty for a
     themed placeholder preview generated automatically.
     --------------------------------------------------------------- */
  portfolioCategories: ["All", "Birthday", "Proposal", "Wedding", "Baby Shower", "Anniversary", "Festival", "Business", "Fitness", "E-commerce", "Landing Page", "Other"],

  portfolio: [
    { id: "demo-birthday-1", name: "Aarav's 7th Birthday", category: "Birthday", service: "birthday", description: "A colorful birthday website with countdown, balloons and a memory gallery.", image: "assets/images/01_Birthday_Website_1080x1350.png" },
    { id: "demo-proposal-1", name: "Will You Marry Me?", category: "Proposal", service: "proposal", description: "An interactive proposal experience with love story and Yes/No moment.", image: "assets/images/02_Proposal_Website_1080x1350.png" },
    { id: "demo-wedding-1", name: "Rohan & Sneha's Wedding", category: "Wedding", service: "wedding", description: "An elegant digital invitation with RSVP, map and event schedule.", image: "assets/images/03_Wedding_Invitation_1080x1350.png" },
    { id: "demo-babyshower-1", name: "Little Star Baby Shower", category: "Baby Shower", service: "baby-shower", description: "A pastel celebration website with balloons, clouds and registry.", image: "assets/images/04_Baby_Shower_Website_1080x1350.png" },
    { id: "demo-anniversary-1", name: "25 Years of Togetherness", category: "Anniversary", service: "anniversary", description: "A silver jubilee website with photo slideshow and fireworks.", image: "assets/images/05_Anniversary_Website_1080x1350.png" },
    { id: "demo-festival-1", name: "Happy Diwali Greetings", category: "Festival", service: "festival", description: "A glowing Diwali greeting with diyas, lanterns and music.", image: "assets/images/06_Festival_Greeting_1080x1350.png" },
    { id: "demo-business-1", name: "Urban Bites Restaurant", category: "Business", service: "price-list", description: "A restaurant website with menu, offers and order buttons.", image: "assets/images/07_Price_List_Website_1080x1350.png" },
    { id: "demo-business-2", name: "Glow & Co. Salon", category: "Business", service: "price-list", description: "A salon price list website with services, prices and booking CTA.", image: "assets/images/08_Customer_Review_Website_1080x1350.png" },
    { id: "demo-landing-1", name: "FitPro Fitness Launch", category: "Landing Page", service: "price-list", description: "A high-converting landing page for a fitness program launch.", image: "assets/images/09_Order_Process_Website_1080x1350.png" },
    { id: "demo-gym-1", name: "IronCore Fitness Gym", category: "Fitness", service: "gym", description: "A motivating gym website with class schedules, trainers and membership plans.", image: "assets/images/Gym_Web_App_1080x1350.png" },
    { id: "demo-ecommerce-1", name: "TrendyKart Online Store", category: "E-commerce", service: "ecommerce", description: "A modern online store with product catalog, cart and WhatsApp checkout.", image: "assets/images/Ecommerce_Web_App_1080x1350.png" }
  ],

  /* ---------------------------------------------------------------
     FAQ
     --------------------------------------------------------------- */
  faq: [
    { q: "How long does a website take?", a: "Most websites are delivered within 2 to 7 days depending on the service and complexity. A custom website may take longer — we'll confirm the timeline before starting." },
    { q: "Can I customize the design?", a: "Absolutely. Every website is built around your theme, colors, photos and ideas. You can request changes during the review phase until you're happy." },
    { q: "Can I provide my own photos?", a: "Yes — your own photos make the website personal. Just share them over WhatsApp or email and we'll place them beautifully in the design." },
    { q: "Can I add background music?", a: "Of course. Celebration websites (birthday, wedding, proposal and more) can include your chosen background music with an easy on/off button." },
    { q: "Can I connect my domain?", a: "Yes. If you already have a domain (like yourname.com) it can be connected to your website, or we can guide you on getting one." },
    { q: "Can you host the website?", a: "Yes, hosting can be arranged as an add-on. Your website will be live on a reliable, fast platform with a shareable URL." },
    { q: "Can I request changes?", a: "Every package includes revision rounds. You can request changes and we'll make the adjustments before final delivery." },
    { q: "Do you provide maintenance?", a: "Yes. A maintenance plan keeps your website updated, backed up and running smoothly after launch." },
    { q: "Can I share the website on WhatsApp?", a: "Yes — every website includes share buttons, so guests and friends can share it on WhatsApp, Facebook, Telegram or by copying the link." },
    { q: "Can I order a custom website?", a: "Yes. If none of the ready-made services match your idea, use the custom quote form and we'll build a website tailored to you." },
    { q: "Do you create e-commerce websites?", a: "Yes, e-commerce storefronts with product showcases, ordering and WhatsApp-based checkout are available." },
    { q: "How does the payment process work?", a: "We agree on the scope and price first. A part is paid to start the project and the balance after your approval and delivery." }
  ],

  /* ---------------------------------------------------------------
     REVIEWS — placeholder entries, ready to be replaced with
     real customer reviews. Remove the `placeholder` flag when done.
     --------------------------------------------------------------- */
  reviews: [
    { name: "Your review could be here", service: "—", text: "Have you ordered a website? Your review would make a great addition to this section.", rating: 5, date: "", placeholder: true },
    { name: "Placeholder Review 1", service: "Wedding Website", text: "Replace this text with a real review from a customer who ordered a wedding invitation website.", rating: 5, date: "Replace with date", placeholder: true },
    { name: "Placeholder Review 2", service: "Business Website", text: "Replace this text with a real review from a customer who ordered a business website.", rating: 5, date: "Replace with date", placeholder: true }
  ],

  /* ---------------------------------------------------------------
     STATS — only use numbers that are true / derived from this site
     --------------------------------------------------------------- */
  stats: [
    { value: 11, suffix: "+", label: "Ready-Made Website Services" },
    { value: 18, suffix: "+", label: "Additional Web Services" },
    { value: 7, suffix: "-Step", label: "Simple Order Process" },
    { value: 100, suffix: "%", label: "Responsive & Mobile Ready" }
  ],

  /* ---------------------------------------------------------------
     WHY CHOOSE US
     --------------------------------------------------------------- */
  whyChooseUs: [
    { icon: "palette", title: "Custom Design", text: "Every website is designed around your brand, photos and story — never a copied template." },
    { icon: "device", title: "Mobile Responsive", text: "Perfectly optimized for phones, tablets and desktops so your website looks great everywhere." },
    { icon: "sparkles", title: "Modern UI", text: "Clean, elegant interfaces with a premium feel that keep visitors engaged." },
    { icon: "bolt", title: "Fast Loading", text: "Optimized code and lightweight assets so pages load quickly — even on mobile data." },
    { icon: "play", title: "Interactive Animations", text: "Delightful, subtle animations that make websites feel alive without slowing them down." },
    { icon: "search", title: "SEO Friendly", text: "Clean structure, semantic markup and proper headings help your website get found." },
    { icon: "share", title: "Easy Sharing", text: "One-tap sharing on WhatsApp, Facebook, Telegram and more — built into your website." },
    { icon: "chat", title: "WhatsApp Integration", text: "Visitors can reach you directly through WhatsApp buttons and ordering." },
    { icon: "star", title: "Custom Features", text: "Countdowns, galleries, forms, music, maps — tailored features for your needs." },
    { icon: "shield", title: "Post-launch Support", text: "We're here after delivery for fixes, updates and guidance whenever you need help." }
  ],

  /* ---------------------------------------------------------------
     TECHNOLOGY
     --------------------------------------------------------------- */
  techGroups: [
    {
      name: "Frontend",
      icon: "layout",
      items: [
        { name: "HTML", icon: "html" },
        { name: "CSS", icon: "css" },
        { name: "JavaScript", icon: "js" },
        { name: "React", icon: "react" }
      ]
    },
    {
      name: "Backend",
      icon: "server",
      items: [
        { name: "Java", icon: "java" },
        { name: "Spring Boot", icon: "spring" },
        { name: "PHP", icon: "php" },
        { name: "Laravel", icon: "laravel" }
      ]
    },
    {
      name: "Database",
      icon: "database",
      items: [
        { name: "MySQL", icon: "mysql" },
        { name: "SQL", icon: "sql" }
      ]
    },
    {
      name: "Analytics & Data",
      icon: "chart",
      items: [
        { name: "Power BI", icon: "powerbi" },
        { name: "Power Query", icon: "query" },
        { name: "DAX", icon: "dax" },
        { name: "Python", icon: "python" },
        { name: "pandas", icon: "pandas" },
        { name: "NumPy", icon: "numpy" },
        { name: "Matplotlib", icon: "plot" },
        { name: "Seaborn", icon: "seaborn" }
      ]
    },
    {
      name: "Tools",
      icon: "tools",
      items: [
        { name: "Git", icon: "git" },
        { name: "GitHub", icon: "github" },
        { name: "Postman", icon: "postman" }
      ]
    }
  ],

  /* ---------------------------------------------------------------
     CUSTOM WEBSITE FORM — select options
     --------------------------------------------------------------- */
  websiteTypes: [
    "Birthday Website", "Proposal Website", "Wedding Invitation Website", "Baby Shower Website",
    "Anniversary Website", "Festival Greeting Website", "Price List Website", "Customer Review Website",
    "Order Process Website", "Gym Website", "Business Website", "Portfolio Website", "Landing Page", "E-commerce Website",
    "Restaurant Website", "Salon Website", "Real Estate Website", "Educational Website", "Personal Website",
    "Custom Web Application", "Admin Dashboard", "Other / Custom Idea"
  ],

  budgets: ["Below ₹5,000", "₹5,000 – ₹10,000", "₹10,000 – ₹25,000", "₹25,000 – ₹50,000", "₹50,000+", "Not sure yet"],

  sharedFeatures: [
    "Responsive design (all devices)",
    "WhatsApp & social buttons",
    "Custom photos & content",
    "SEO-friendly structure",
    "Fast loading & animations",
    "Free small revisions"
  ]
};
