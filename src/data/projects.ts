// src/data/projects.ts
export type Project = {
  slug: string;
  title: string;
  description: string;
  shortDescription: string;
  image?: string;
  imageFit?: "cover" | "contain";
  tags: string[];
  year: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  visual?: ProjectVisualType;
  // Detail page fields
  role?: string;
  duration?: string;
  highlights?: string[];
  overview?: string;
};

export type ProjectVisualType =
  | "portal"
  | "microfrontends"
  | "banking"
  | "analytics"
  | "bankingPortal"
  | "ai"
  | "retail"
  | "backoffice"
  | "webapp";

export const projects: Project[] = [
  {
    slug: "maroc-telecom-rebranding-2025",
    title: "Maroc Telecom Rebranding 2025",
    shortDescription: "Telecom portal redesign serving 30M+ monthly visitors with a BFF and 50+ REST APIs",
    description:
      "Contributed full-stack to the Maroc Telecom digital redesign (iam.ma), building React features, Liferay DXP Client Extensions, Spring Boot services, and secure REST integrations across the high-traffic portal.",
    overview:
      "Contributed as a full-stack developer to the redesign of iam.ma, a portal serving 30M+ monthly visitors. The work covered reusable React components and Liferay DXP Client Extensions, Java/Spring Boot services, integration of the CMI payment gateway into Liferay Commerce, and a BFF gateway between Liferay and the mobile app backed by 50+ secure REST APIs.",
    image: "/projects/maroc-telecom-homepage.png",
    imageFit: "contain",
    tags: ["Liferay DXP", "React", "Spring Boot", "REST APIs"],
    year: "2025",
    role: "Full-Stack Developer - React / Spring Boot / Liferay DXP",
    duration: "2022 - 2025",
    highlights: [
      "Redesigned iam.ma, serving 30M+ monthly visitors across web and mobile",
      "Built Liferay DXP Client Extensions and reusable React components",
      "Integrated the CMI payment gateway into Liferay Commerce via Spring Boot, tracking transactions and orders",
      "Designed a BFF Gateway between Liferay and the mobile app with 50+ secure REST API integrations",
    ],
    liveUrl: "https://www.iam.ma",
    featured: true,
  },
  {
    slug: "bea-banking-portal",
    title: "BEA Banking Portal Reconstruction",
    shortDescription: "Digital banking portal with Angular, Liferay DXP, Kafka microservices and SSO",
    description:
      "Contributing to the reconstruction of BEA's banking portal with Angular and Liferay DXP, covering customer onboarding, loan and card requests, and secure Spring Boot integration services.",
    overview:
      "Part of the team rebuilding the BEA (Banque Extérieure d'Algérie) banking portal. The work covers Angular customer journeys for onboarding and loan and card requests, Liferay DXP, Java/Spring Boot services, a BFF API connecting the web portal to the mobile application, event-driven Kafka communication between microservices, and SSO with approval workflows.",
    image: "/projects/bea-banking-portal.jpg",
    imageFit: "contain",
    tags: ["Angular", "Liferay DXP", "Spring Boot", "Kafka", "SSO"],
    year: "2026",
    role: "Full-Stack Developer - Angular / Liferay / Spring Boot",
    duration: "2026 - Present",
    highlights: [
      "Rebuilding the banking portal with Angular and Liferay DXP",
      "Building customer onboarding and loan and card-request journeys",
      "Developing Java/Spring Boot services and a BFF API connecting the web portal to the mobile app",
      "Using Kafka for event-driven communication between microservices",
      "Integrating SSO and approval workflows through secure REST APIs",
    ],
    featured: true,
  },
  {
    slug: "ai-rag-support-platform",
    title: "Maroc Telecom AI/RAG E-Commerce Assistant",
    shortDescription: "Cited RAG assistant, hybrid recommendations and back-office copilot for Maroc Telecom's e-commerce platform",
    description:
      "Keyrus x Maroc Telecom project: an intelligent telecom e-commerce platform combining Liferay Commerce, a Spring Boot BFF, hybrid AI recommendations, a cited RAG assistant, and a back-office product copilot.",
    overview:
      "Project in progress for Maroc Telecom's digital ecosystem. The platform extends Liferay DXP and Commerce with a Spring Boot BFF, a local ONNX embedding service (MiniLM) powering hybrid recommendations in Elasticsearch, a cited RAG pipeline over approved documents and structured web content (613 documents, 17,909 chunks), a customer assistant covering roaming tariffs, product guidance, guest checkout, order tracking and confirmation-gated support tickets, and an admin copilot that guides product creation through Liferay Headless Commerce. It is deployed with Docker Compose, GitHub Actions CI/CD, Nginx TLS, and Prometheus/Grafana/Alertmanager monitoring, with automated unit, RAG and Playwright end-to-end tests.",
    image: "/projects/ai-rag-support-platform.png",
    imageFit: "contain",
    tags: ["Spring Boot", "RAG", "Elasticsearch", "Redis", "Liferay DXP", "ONNX"],
    year: "2026",
    role: "Full-Stack Developer – Maroc Telecom",
    duration: "2026 - In Progress",
    highlights: [
      "Hybrid recommendation engine combining semantic similarity, popularity and anonymous-session signals with MMR diversity",
      "Cited RAG pipeline indexing 613 documents and 17,909 chunks across PDFs, office files and approved Liferay web content",
      "Customer assistant with cited roaming tariffs, product and plan guidance, guest-checkout help, order tracking, voice mode and confirmation-gated support tickets",
      "Back-office product copilot with a 9-step guided workflow publishing products, SKUs, stock and images to Liferay Headless Commerce",
      "Spring Boot 3.3 BFF with Caffeine caching, Bucket4j rate limiting, OAuth-secured Liferay APIs and CMI/Fatourati payment integration",
      "GitHub Actions CI/CD, Docker Compose deployment, Nginx TLS reverse proxy, and Prometheus/Grafana/Alertmanager monitoring",
      "Quality gates with JUnit, JaCoCo, Jest, RAG reindex validation and 19 Playwright end-to-end tests",
    ],
    featured: true,
  },
  {
    slug: "atib-bank-liferay-redesign",
    title: "ATIB Bank Portal Redesign",
    shortDescription: "Banking portal redesign with React, Kafka microservices and Spring Boot integrations",
    description:
      "Contributed to the redesign of ATIB.LY, building React features, Spring Boot microservices with Kafka, REST financial-data integrations, and Liferay extensions, themes and CSP configuration.",
    overview:
      "Worked with stakeholders and business analysts on the ATIB.LY redesign in Libya. Built React features and Spring Boot microservices with Kafka for event-driven communication, REST integrations to synchronize financial data, credit and receivables simulation and conversion features, TDD with JUnit/Mockito, and Liferay extensions, themes and Content Security Policy configuration.",
    image: "/projects/atib-bank-homepage.png",
    imageFit: "contain",
    tags: ["React", "Spring Boot", "Kafka", "Liferay DXP", "REST APIs"],
    year: "2026",
    role: "Full-Stack Developer - React / Java / Spring Boot",
    highlights: [
      "Contributed to the ATIB.LY redesign with stakeholders and business analysts",
      "Built React features and Spring Boot microservices",
      "Used Kafka for event-driven communication between services",
      "Integrated REST APIs to synchronize financial data",
      "Developed credit and receivables simulation and conversion features",
      "Applied TDD with JUnit and Mockito, and delivered Liferay extensions, themes and CSP configuration",
    ],
    liveUrl: "https://atib.ly/home",
  },
  {
    slug: "orange-max-it",
    title: "Maxit Orange Control Tower",
    shortDescription: "Multi-tenant Nuxt.js control tower scaling across 7 MEA markets",
    description:
      "Built responsive back-office modules and micro-frontends for a multi-tenant platform, integrating Nuxt.js features, KrakenD API Gateway, Spring Boot services, and Keycloak.",
    overview:
      "Contributed to a multi-tenant platform designed to scale across 7 international markets in the MEA region. Developed responsive back-office modules and micro-frontends with Nuxt.js, integrated the KrakenD API Gateway and Spring Boot services, and implemented localization, roles, and permissions with Keycloak in a distributed team.",
    image: "/projects/maxit-orange-control-tower.jpg",
    imageFit: "contain",
    tags: ["Nuxt.js", "Spring Boot", "KrakenD", "Keycloak", "Micro-frontends"],
    year: "2025",
    role: "Full-Stack Developer - Nuxt.js / Spring Boot",
    highlights: [
      "Multi-tenant platform designed for 7 international markets in the MEA region",
      "Responsive back-office modules and micro-frontends",
      "Nuxt.js features with KrakenD API Gateway and Spring Boot services",
      "Localization, roles and permissions with Keycloak",
      "Delivered within a distributed team",
    ],
  },
  {
    slug: "omniflow",
    title: "Omniflow CX - Maxit Orange",
    shortDescription: "All-in-one digital platform supporting Maxit Orange's move toward the Super App model",
    description:
      "Omniflow CX is Keyrus's all-in-one digital platform and a gateway to the Super App model. I contributed to its implementation for Maxit Orange, helping deliver the responsive Control Tower experience used to operate the ecosystem.",
    overview:
      "The Omniflow CX platform brings marketplace services, subscriptions, digital content, contextual recommendations, and partner capabilities into a unified ecosystem. For Maxit Orange, I worked on the Nuxt.js and Vue.js Control Tower back office, defining business integration boundaries and supporting a modular micro-frontend architecture.",
    image: "/projects/omniflow-cx-homepage.png",
    imageFit: "contain",
    tags: ["Nuxt.js", "Vue.js", "TypeScript", "Micro-frontends"],
    year: "2025",
    role: "Developer - Maxit Orange Super App",
    highlights: [
      "Contributed to the Omniflow CX implementation for Maxit Orange",
      "Built responsive Control Tower features with Nuxt.js and Vue.js",
      "Defined integration boundaries using Domain-Driven Design principles",
      "Supported a micro-frontend architecture for modular, independent releases",
    ],
    liveUrl: "https://omniflow.cx/",
    featured: true,
  },
  {
    slug: "wafacash-transfer-money",
    title: "Wafacash B2B Partner Portal",
    shortDescription: "B2B Liferay DXP partner workflows and Angular dashboards for money-transfer operations",
    description:
      "Developed Liferay DXP workflows for Wafacash's B2B partner application and built Angular interfaces for partner dashboards and internal web applications.",
    overview:
      "Worked on a B2B Liferay DXP application supporting Wafacash's corporate partner operations around money-transfer services. Developed partner workflows, built Angular interfaces for partner dashboards, and contributed to internal web applications built on Liferay DXP.",
    image: "/projects/wafacash-transfer-money.png",
    imageFit: "contain",
    tags: ["Liferay DXP", "Angular", "Workflows", "B2B"],
    year: "2025",
    role: "Full-Stack Developer - Angular / Liferay",
    highlights: [
      "Developed workflows for a Liferay DXP B2B application supporting Wafacash's corporate partner operations",
      "Built Angular interfaces for partner dashboards",
      "Contributed to internal web applications built on Liferay DXP",
      "Focused on money-transfer services for partners",
    ],
  },
  {
    slug: "orange-burkina-faso-backoffice",
    title: "Orange Burkina Faso Back-Office",
    shortDescription: "Role-based back-office platform built with Angular and Spring Boot APIs",
    description:
      "Created a role-based back-office application with Angular and Spring Boot, including reusable components, forms, validation rules, admin tools, and user permissions.",
    overview:
      "Created a back-office application for Orange Burkina Faso featuring role-based access control, administration tools, and backend service integrations. Developed reusable Angular components, Spring Boot APIs, forms, validation rules, and user permissions end to end.",
    image: "/projects/orange-burkina-faso-backoffice.png",
    imageFit: "contain",
    tags: ["Angular", "Spring Boot", "REST APIs", "RBAC"],
    year: "2022 - 2025",
    role: "Full-Stack Developer - Angular / Spring Boot",
    duration: "2022 - 2025",
    highlights: [
      "Back-office application with role-based access control",
      "Reusable Angular components, forms and validation rules",
      "Spring Boot APIs and backend service integrations",
      "Administration tools and user permissions",
    ],
  },
  {
    slug: "embedded-bi-dashboard",
    title: "Embedded BI Dashboard",
    shortDescription: "Royal Air Maroc analytics and KPI monitoring embedded through the Qlik Sense Mashup API",
    description:
      "Worked on Royal Air Maroc's responsive business intelligence dashboard, integrating Qlik Sense visualizations and interactive KPI monitoring into a clear web experience.",
    overview:
      "Built for Royal Air Maroc, this embedded analytics experience uses the Qlik Sense Mashup API to present operational indicators, revenue trends, traffic comparisons, and business reporting. Responsive layouts and interactive filters help users move from headline KPIs to detailed analysis.",
    image: "/projects/embedded-bi-dashboard.png",
    imageFit: "contain",
    tags: ["Qlik Sense", "Mashup API", "JavaScript", "Responsive UI"],
    year: "2022 - 2025",
    role: "Front-End Developer - BI Dashboard",
    highlights: [
      "Embedded Qlik Sense visualizations through the Mashup API",
      "Designed responsive dashboard layouts",
      "Added interactive filters for business analysis",
      "Simplified KPI monitoring inside the web application",
    ],
  },
  {
    slug: "car-rental-platform",
    title: "Car Rental Web Platform",
    shortDescription: "React/Redux booking platform with JWT auth, Stripe payments and an admin dashboard",
    description:
      "Developed a React/Redux car-rental application with JWT authentication, Stripe payments, an administration dashboard, and Node.js/Express APIs backed by MongoDB.",
    overview:
      "A full-stack car-rental platform built with React/Redux on the front end and Node.js/Express.js with MongoDB on the back end. It covers rental bookings, JWT authentication, Stripe payments, and an administration dashboard for managing rentals and data.",
    tags: ["React", "Redux", "Node.js", "Express", "MongoDB", "Stripe"],
    year: "2021",
    role: "Full-Stack Developer",
    duration: "Dec 2020 - Jan 2021",
    visual: "webapp",
    highlights: [
      "React/Redux application with JWT authentication",
      "Stripe payments integration",
      "Administration dashboard for managing rentals",
      "Node.js/Express.js APIs with MongoDB storage for bookings",
    ],
  },
  {
    slug: "threejs-3d-landing-page",
    title: "Three.js 3D Landing Page",
    shortDescription: "Interactive 3D landing page for the iPhone 17 Pro Max",
    description:
      "Developed an interactive 3D landing page using Three.js to showcase the features of the iPhone 17 Pro Max. The page includes smooth animations, responsive design, and engaging user interactions to enhance the overall user experience.",
    overview:
      "A visually immersive product showcase built entirely in Three.js and vanilla JavaScript. The 3D iPhone model responds to scroll events, camera transitions highlight each product feature, and WebGL shaders create realistic glass and metal materials.",
    image: "/projects/threejs-iphone-17-landing.png",
    imageFit: "contain",
    tags: ["Three.js", "JavaScript", "WebGL", "GSAP"],
    year: "2024",
    role: "Frontend & 3D Developer",
    duration: "2 weeks",
    highlights: [
      "Real-time 3D iPhone 17 Pro Max model with PBR materials",
      "Scroll-driven camera animations using GSAP ScrollTrigger",
      "WebGL shaders for realistic metal and glass reflections",
      "95+ Lighthouse performance score on Vercel",
      "Fully responsive, with graceful fallback on low-end devices",
    ],
    liveUrl: "https://landing-page-mt.vercel.app",
    featured: true,
  },
];
