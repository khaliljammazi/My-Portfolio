"use client";

import { useState } from "react";
import {
  BriefcaseBusiness,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Languages,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Wrench,
} from "lucide-react";

type Language = "en" | "fr";

const content = {
  "en": {
    "languageName": "English",
    "downloadLabel": "Download English CV",
    "title": "Full-Stack Engineer",
    "location": "Tunis, Tunisia",
    "labels": {
      "profile": "PROFESSIONAL SUMMARY",
      "skills": "TECHNICAL SKILLS",
      "experience": "PROFESSIONAL EXPERIENCE",
      "projects": "PROJECTS",
      "education": "EDUCATION, CERTIFICATIONS AND LANGUAGES",
      "certifications": "Certifications",
      "languages": "Languages"
    },
    "summary": "Full-Stack Engineer with 4+ years of experience delivering responsive, accessible and high-performance enterprise web applications in banking, telecom and retail. Strong in React, Angular, Nuxt.js, TypeScript, Java, Spring Boot, REST API integration and Liferay DXP. Experienced in secure frontend-to-backend integration using OAuth2, JWT, Keycloak, API gateways and role-based access control.",
    "skills": [
      {
        "label": "Frontend",
        "items": [
          "React.js",
          "Angular 9+",
          "Nuxt.js",
          "Vue.js",
          "TypeScript",
          "JavaScript ES6+",
          "RxJS",
          "HTML5",
          "CSS3",
          "responsive design",
          "micro-frontends",
          "UI/UX collaboration"
        ]
      },
      {
        "label": "Integration & Security",
        "items": [
          "REST APIs",
          "API Gateway",
          "BFF",
          "KrakenD",
          "OAuth2",
          "JWT",
          "Keycloak",
          "SSO",
          "role-based access control",
          "Liferay DXP Client Extensions & Workflows"
        ]
      },
      {
        "label": "Backend & DevOps",
        "items": [
          "Java",
          "Spring Boot",
          "Node.js",
          "microservices",
          "Apache Kafka",
          "Docker",
          "Kubernetes",
          "Jenkins",
          "CI/CD",
          "Git",
          "JUnit",
          "Mockito"
        ]
      },
      {
        "label": "Data",
        "items": [
          "PostgreSQL",
          "MySQL",
          "SQL Server",
          "Elasticsearch",
          "Redis",
          "Qlik Sense"
        ]
      }
    ],
    "experienceIntro": "Keyrus | 2022 - Present",
    "experience": [
      {
        "role": "Full-Stack Developer - Angular / Liferay / Spring Boot",
        "company": "BEA (Banque Extérieure d'Algérie), Algeria",
        "period": "2026 - Present",
        "bullets": [
          "Rebuilding the banking portal with Angular and Liferay DXP, including customer onboarding and loan and card-request journeys.",
          "Developing Java/Spring Boot services and a BFF API connecting the web portal to the bank's mobile application, with Kafka for event-driven communication between microservices.",
          "Integrating SSO and approval workflows for customer requests through secure REST APIs."
        ]
      },
      {
        "role": "Full-Stack Developer - React / Java / Spring Boot",
        "company": "Keyrus - ATIB Bank, Libya",
        "period": "2026",
        "bullets": [
          "Contributed to the redesign of ATIB.LY in coordination with stakeholders and business analysts.",
          "Developed React features and Spring Boot microservices, using Kafka for event-driven communication between services and REST integrations for financial-data synchronization; applied TDD with JUnit/Mockito and delivered Liferay extensions, themes and CSP configuration."
        ]
      },
      {
        "role": "Full-Stack Developer - Angular / Liferay",
        "company": "Keyrus - Wafacash",
        "period": "2025",
        "bullets": [
          "Developed workflows for a Liferay DXP B2B application supporting Wafacash's corporate partner operations.",
          "Developed Angular interfaces for partner dashboards and contributed to internal web applications built on Liferay DXP."
        ]
      },
      {
        "role": "Full-Stack Developer - Nuxt.js / Spring Boot",
        "company": "Keyrus - Max It Orange Control Tower",
        "period": "2025",
        "bullets": [
          "Contributed to a multi-tenant platform designed to scale across 7 international markets in the MEA region, with responsive back-office modules and micro-frontends.",
          "Developed Nuxt.js features and integrated KrakenD API Gateway, Spring Boot services, Keycloak, localization, roles and permissions."
        ]
      },
      {
        "role": "Full-Stack Developer - Angular / Spring Boot",
        "company": "Keyrus - Orange Retail",
        "period": "2024 - 2025",
        "bullets": [
          "Developed Angular checkout and stock-management workflows and integrated REST APIs for real-time transactions, inventory and payments.",
          "Contributed to event-driven Spring Boot services with Kafka, automated tests and Jenkins CI/CD pipelines."
        ]
      },
      {
        "role": "Full-Stack Developer - React / Spring Boot / Liferay DXP",
        "company": "Keyrus - Maroc Telecom",
        "period": "2022 - 2025",
        "bullets": [
          "Redesigned iam.ma, a portal serving 30M+ monthly visitors, with features for web and mobile platforms.",
          "Built Liferay DXP Client Extensions and reusable React components; developed Spring Boot services and a BFF Gateway between Liferay and the mobile application.",
          "Integrated 50+ secure REST APIs for portal and e-commerce modules."
        ]
      },
      {
        "role": "Full-Stack Developer - Angular / Spring Boot",
        "company": "Keyrus - Orange Burkina Faso",
        "period": "2022 - 2025",
        "bullets": [
          "Built reusable Angular components for a back-office application, including forms, validation rules, administration tools and role-based access control.",
          "Integrated Spring Boot APIs and backend services to deliver end-to-end business features."
        ]
      },
      {
        "role": "Full-Stack Developer Intern",
        "company": "ESPADA",
        "period": "Feb. 2022 - Jun. 2022",
        "bullets": [
          "Developed a Laravel, jQuery and Bootstrap ERP, designed the MySQL database, and created ETL jobs to automate reporting data preparation."
        ]
      },
      {
        "role": "Web Developer Intern",
        "company": "Hammamet Informatique Services",
        "period": "Jun. 2021 - Aug. 2021",
        "bullets": [
          "Developed a React.js/Firebase delivery platform with order tracking, Google OAuth 2.0 authentication and WhatsApp Business notifications."
        ]
      }
    ],
    "projects": [
      {
        "name": "AI/RAG E-Commerce Assistant and Recommendation Platform | Maroc Telecom",
        "period": "2026 - In Progress",
        "bullets": [
          "Building an intelligent telecom e-commerce platform with a cited RAG assistant for Maroc Telecom's digital ecosystem.",
          "Designed multilingual document ingestion and retrieval (613 documents, 17,909 chunks) with embeddings, Elasticsearch vector search and cited answers in Arabic, French and English.",
          "Developed a Spring Boot BFF and AI services covering hybrid recommendations, roaming tariffs, order and support assistance, voice mode and a back-office product copilot.",
          "Deployed with Docker Compose using GitHub Actions CI/CD, Nginx TLS, Prometheus/Grafana/Alertmanager monitoring and Playwright E2E tests."
        ]
      },
      {
        "name": "Car Rental Web Platform",
        "period": "Dec. 2020 - Jan. 2021",
        "bullets": [
          "Developed a React/Redux application with JWT authentication, Stripe payments and an administration dashboard.",
          "Built Node.js/Express.js APIs and MongoDB storage for rental bookings and data."
        ]
      }
    ],
    "education": [
      "Engineering Degree in Computer Science | ESPRIT, Tunis | 2022 - 2025",
      "Bachelor's Degree in Computer Science | ITBS, Nabeul | 2019 - 2022"
    ],
    "certifications": "MuleSoft Developer - Salesforce (2023) | Database Foundations - Oracle (2021) | Java Foundations - Oracle (2021)",
    "languages": "Arabic - Native | French - Full Professional Proficiency | English - Full Professional Proficiency"
  },
  "fr": {
    "languageName": "Français",
    "downloadLabel": "Télécharger le CV français",
    "title": "Ingénieur Full-Stack",
    "location": "Tunis, Tunisie",
    "labels": {
      "profile": "PROFIL PROFESSIONNEL",
      "skills": "COMPÉTENCES TECHNIQUES",
      "experience": "EXPÉRIENCE PROFESSIONNELLE",
      "projects": "PROJETS",
      "education": "FORMATION, CERTIFICATIONS ET LANGUES",
      "certifications": "Certifications",
      "languages": "Langues"
    },
    "summary": "Ingénieur Full-Stack avec plus de 4 ans d'expérience dans le développement d'applications d'entreprise pour les secteurs bancaire, télécom et retail. Spécialisé en Java, Spring Boot, API REST, microservices, Angular, React, Next.js, Node.js, Kafka, SQL et CI/CD. Habitué à concevoir et livrer des applications web de bout en bout, du front-end aux intégrations back-end sécurisées et scalables.",
    "skills": [
      {
        "label": "Java et Back-End",
        "items": [
          "Java",
          "Spring Boot",
          "API REST",
          "microservices",
          "BFF",
          "Apache Kafka",
          "architecture événementielle",
          "TDD",
          "JUnit",
          "Mockito",
          "JWT"
        ]
      },
      {
        "label": "Front-End",
        "items": [
          "Angular 9+",
          "React.js",
          "Next.js",
          "TypeScript",
          "RxJS",
          "JavaScript ES6+",
          "HTML5",
          "CSS3",
          "design responsive",
          "micro-frontends"
        ]
      },
      {
        "label": "Données et DevOps",
        "items": [
          "PostgreSQL",
          "MySQL",
          "SQL Server",
          "Elasticsearch",
          "Redis",
          "Docker",
          "Kubernetes",
          "Jenkins",
          "CI/CD",
          "Git",
          "Keycloak"
        ]
      },
      {
        "label": "Technologies complémentaires",
        "items": [
          "Node.js",
          "Vue.js",
          "Nuxt.js",
          "Liferay DXP (Client Extensions et workflows)",
          "Python",
          "RAG",
          "recherche sémantique",
          "Qlik Sense"
        ]
      }
    ],
    "experienceIntro": "Keyrus | 2022 - Aujourd’hui",
    "experience": [
      {
        "role": "Développeur Full-Stack - Angular / Liferay / Spring Boot",
        "company": "BEA (Banque Extérieure d'Algérie), Algérie",
        "period": "2026 - en cours",
        "bullets": [
          "Contribution à la reconstruction du portail bancaire avec Angular et Liferay DXP, notamment les parcours de création client et les demandes de crédit et de carte.",
          "Développement de services Java/Spring Boot et d'une API BFF pour relier le portail web à l'application mobile ; échanges événementiels entre microservices avec Kafka.",
          "Intégration du SSO et de workflows de validation pour les demandes clients, avec des API REST sécurisées."
        ]
      },
      {
        "role": "Développeur Full-Stack - React / Java / Spring Boot",
        "company": "Keyrus - ATIB Bank, Libye",
        "period": "2026",
        "bullets": [
          "Contribution à la refonte d'ATIB.LY, en coordination avec les parties prenantes et les analystes métier.",
          "Développement d'un simulateur et d'un convertisseur liés aux crédits et aux créances pour permettre aux utilisateurs de réaliser des simulations financières et des conversions selon les besoins métier.",
          "Développement de fonctionnalités React et de microservices Spring Boot, avec Kafka pour la communication événementielle entre services et des intégrations REST pour synchroniser les données financières ; TDD avec JUnit/Mockito et livraison d'extensions Liferay, thèmes et configuration CSP."
        ]
      },
      {
        "role": "Développeur Full-Stack - React / Spring Boot / Liferay DXP",
        "company": "Keyrus - Maroc Telecom",
        "period": "2022 - 2025",
        "bullets": [
          "Refonte de iam.ma, portail de plus de 30 M de visiteurs mensuels, avec développement de fonctionnalités pour les plateformes web et mobile.",
          "Développement de Client Extensions et de composants React réutilisables pour Liferay DXP, ainsi que de services Java Spring Boot.",
          "Intégration de l'API de la passerelle de paiement CMI Maroc à Liferay Commerce via Spring Boot, avec suivi des transactions et des commandes.",
          "Conception d'un BFF Gateway entre Liferay et l'application mobile, avec des intégrations sécurisées vers plus de 50 API REST."
        ]
      },
      {
        "role": "Développeur Full-Stack - Angular / Liferay",
        "company": "Keyrus - Wafacash",
        "period": "2025",
        "bullets": [
          "Développement de workflows pour une application B2B Liferay DXP dédiée aux opérations des partenaires de Wafacash autour des services de transfert d'argent.",
          "Développement d'interfaces Angular pour les tableaux de bord partenaires et contribution aux applications web internes basées sur Liferay DXP."
        ]
      },
      {
        "role": "Développeur Full-Stack - Nuxt.js / Quarkus",
        "company": "Keyrus - Max It Orange Control Tower",
        "period": "2025",
        "bullets": [
          "Contribution à une plateforme multi-tenant conçue pour évoluer sur 7 marchés internationaux de la région MEA, avec modules back-office responsives et micro-frontends.",
          "Développement de fonctionnalités Nuxt.js, intégration de KrakenD API Gateway et de services Quarkus, Keycloak, internationalisation, rôles et permissions dans une équipe distribuée."
        ]
      },
      {
        "role": "Développeur Full-Stack - Angular / Spring Boot",
        "company": "Keyrus - Orange Retail",
        "period": "2024 - 2025",
        "bullets": [
          "Conception de services Spring Boot event-driven avec Kafka pour les transactions, stocks et paiements ; tests JUnit/Mockito et support des pipelines Jenkins CI/CD.",
          "Développement de parcours de caisse et de gestion des stocks avec Angular, intégration d'API REST et collaboration avec les équipes métier."
        ]
      },
      {
        "role": "Développeur Full-Stack - Angular / Spring Boot",
        "company": "Keyrus - Orange Burkina Faso",
        "period": "2022 - 2025",
        "bullets": [
          "Création d'une application back-office avec contrôle d'accès par rôles, outils d'administration et intégrations de services back-end.",
          "Développement de composants Angular réutilisables et d'API Spring Boot, formulaires, règles de validation et permissions utilisateurs."
        ]
      },
      {
        "role": "Stagiaire Développeur Full-Stack",
        "company": "ESPADA",
        "period": "fév. 2022 - juin 2022",
        "bullets": [
          "Développement d'un ERP avec Laravel, jQuery et Bootstrap, conception de la base MySQL et création de traitements ETL pour automatiser la préparation des données de reporting."
        ]
      },
      {
        "role": "Stagiaire Développeur Web",
        "company": "Hammamet Informatique Services",
        "period": "juin 2021 - août 2021",
        "bullets": [
          "Développement d'une plateforme de livraison avec React.js et Firebase, intégrant le suivi des commandes, l'authentification OAuth 2.0 via Google et les notifications WhatsApp Business."
        ]
      }
    ],
    "projects": [
      {
        "name": "Plateforme IA/RAG e-commerce et recommandation | Maroc Telecom",
        "period": "2026 - en cours",
        "bullets": [
          "Développement d'une plateforme intelligente de e-commerce télécom avec assistant RAG cité pour l'écosystème digital de Maroc Telecom.",
          "Conception d'un flux multilingue d'ingestion et de recherche (613 documents, 17 909 chunks) avec embeddings, recherche vectorielle Elasticsearch et réponses citées en arabe, français et anglais.",
          "Développement d'un BFF Spring Boot et de services IA couvrant recommandations hybrides, tarifs roaming, assistance commande et support, mode vocal et copilote back-office.",
          "Déploiement Docker Compose avec CI/CD GitHub Actions, Nginx TLS, supervision Prometheus/Grafana/Alertmanager et tests E2E Playwright."
        ]
      },
      {
        "name": "Plateforme web de location de voitures",
        "period": "déc. 2020 - janv. 2021",
        "bullets": [
          "Développement d'une application React/Redux avec authentification JWT, paiements Stripe et tableau de bord d'administration.",
          "API Node.js/Express.js et stockage MongoDB pour gérer les réservations et les données de location."
        ]
      }
    ],
    "education": [
      "Diplôme d'ingénieur en informatique | ESPRIT, Tunis | 2022 - 2025",
      "Licence en informatique | ITBS, Nabeul | 2019 - 2022"
    ],
    "certifications": "MuleSoft Developer - Salesforce (2023) | Database Foundations - Oracle (2021) | Java Foundations - Oracle (2021)",
    "languages": "Arabe - langue maternelle | Français - maîtrise professionnelle complète | Anglais - maîtrise professionnelle complète"
  }
} as const;

const cvFiles: Record<Language, string> = {
  en: "/downloads/Mohamed_Khalil_Jammazi_CV_EN.pdf",
  fr: "/downloads/Mohamed_Khalil_Jammazi_CV_FR.pdf",
};

function SectionTitle({ icon: Icon, children }: { icon: typeof BriefcaseBusiness; children: string }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[var(--secondary)]/10 text-[var(--secondary)]">
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <h2 className="text-sm font-black uppercase tracking-[0.18em] text-[hsl(var(--foreground))]">
        {children}
      </h2>
      <span className="h-px flex-1 bg-[hsl(var(--border))]" />
    </div>
  );
}

export function ResumeClient() {
  const [language, setLanguage] = useState<Language>("en");
  const cv = content[language];

  return (
    <main className="min-h-screen px-4 py-24 md:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between print:hidden">
          <div
            className="inline-flex w-fit rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-1"
            role="group"
            aria-label="CV language"
          >
            {(["en", "fr"] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setLanguage(option)}
                aria-pressed={language === option}
                className={`rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                  language === option
                    ? "bg-[var(--secondary)] text-white"
                    : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
                }`}
              >
                {option === "en" ? "EN" : "FR"}
              </button>
            ))}
          </div>

          <a
            href={cvFiles[language]}
            download
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--secondary)] to-[hsl(var(--primary))] px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.03] active:scale-95"
          >
            <Download className="size-4" aria-hidden="true" />
            {cv.downloadLabel}
          </a>
        </div>

        <article lang={language} className="overflow-hidden rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-2xl shadow-black/5 print:border-0 print:shadow-none">
          <header className="relative overflow-hidden bg-gradient-to-br from-[var(--secondary)] via-[var(--secondary)] to-[hsl(var(--primary))] px-6 py-10 text-white md:px-10 md:py-12">
            <div className="absolute -right-20 -top-24 size-72 rounded-full border border-white/10 bg-white/5" />
            <div className="absolute -bottom-28 right-24 size-56 rounded-full border border-white/10" />
            <div className="relative">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-white/70">
                {cv.languageName} CV
              </p>
              <h1 className="text-3xl font-black tracking-tight md:text-5xl">Mohamed Khalil Jammazi</h1>
              <p className="mt-2 text-lg font-semibold text-white/85 md:text-xl">{cv.title}</p>

              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-sm text-white/80">
                <a href="tel:+21650622927" className="flex items-center gap-2 hover:text-white">
                  <Phone className="size-4" aria-hidden="true" />
                  +216 50 622 927
                </a>
                <a href="mailto:khalil.jammazi366@gmail.com" className="flex items-center gap-2 hover:text-white">
                  <Mail className="size-4" aria-hidden="true" />
                  khalil.jammazi366@gmail.com
                </a>
                <span className="flex items-center gap-2">
                  <MapPin className="size-4" aria-hidden="true" />
                  {cv.location}
                </span>
                <a
                  href="https://www.linkedin.com/in/khalil-jammazi/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white"
                >
                  <Linkedin className="size-4" aria-hidden="true" />
                  LinkedIn
                </a>
                <a
                  href="https://khalil-jammazi.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white"
                >
                  <ExternalLink className="size-4" aria-hidden="true" />
                  Portfolio
                </a>
                <a
                  href="https://github.com/khaliljammazi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white"
                >
                  <Github className="size-4" aria-hidden="true" />
                  GitHub
                </a>
              </div>
            </div>
          </header>

          <div className="space-y-10 p-6 md:p-10">
            <section>
              <SectionTitle icon={BriefcaseBusiness}>{cv.labels.profile}</SectionTitle>
              <p className="leading-7 text-[hsl(var(--muted-foreground))]">{cv.summary}</p>
            </section>

            <section>
              <SectionTitle icon={Wrench}>{cv.labels.skills}</SectionTitle>
              <div className="grid gap-4 lg:grid-cols-3">
                {cv.skills.map((group) => (
                  <div key={group.label} className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--background))]/50 p-5">
                    <h3 className="mb-3 font-bold text-[hsl(var(--foreground))]">{group.label}</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span key={skill} className="rounded-lg border border-[var(--secondary)]/20 bg-[var(--secondary)]/10 px-2.5 py-1 text-xs font-medium text-[var(--secondary)]">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <SectionTitle icon={BriefcaseBusiness}>{cv.labels.experience}</SectionTitle>
              <p className="mb-5 text-sm italic text-[hsl(var(--muted-foreground))]">{cv.experienceIntro}</p>
              <div className="relative space-y-7 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-[hsl(var(--border))]">
                {cv.experience.map((job) => (
                  <div key={`${job.role}-${job.company}-${job.period}`} className="relative pl-7">
                    <span className="absolute left-0 top-2 size-[15px] rounded-full border-4 border-[hsl(var(--card))] bg-[var(--secondary)]" />
                    <div className="mb-2 flex flex-col gap-1 md:flex-row md:items-start md:justify-between md:gap-5">
                      <div>
                        <h3 className="font-bold text-[hsl(var(--foreground))]">{job.role}</h3>
                        <p className="text-sm font-semibold text-[var(--secondary)]">{job.company}</p>
                      </div>
                      <time className="shrink-0 text-sm font-semibold text-[hsl(var(--muted-foreground))]">{job.period}</time>
                    </div>
                    <ul className="space-y-1.5 text-sm leading-6 text-[hsl(var(--muted-foreground))]">
                      {job.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-2">
                          <span className="mt-2.5 size-1 shrink-0 rounded-full bg-[var(--secondary)]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <SectionTitle icon={BriefcaseBusiness}>{cv.labels.projects}</SectionTitle>
              <div className="grid gap-4 md:grid-cols-2">
                {cv.projects.map((project, index) => (
                  <div
                    key={project.name}
                    className={`rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--background))]/50 p-5 ${index === 0 ? "md:col-span-2" : ""}`}
                  >
                    <div className="mb-2 flex flex-col gap-1 sm:flex-row sm:justify-between">
                      <h3 className="font-bold text-[hsl(var(--foreground))]">{project.name}</h3>
                      <span className="shrink-0 text-xs font-bold uppercase tracking-wide text-[var(--secondary)]">{project.period}</span>
                    </div>
                    <ul className="space-y-1.5 text-sm leading-6 text-[hsl(var(--muted-foreground))]">
                      {project.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <SectionTitle icon={GraduationCap}>{cv.labels.education}</SectionTitle>
              <div className="grid gap-5 lg:grid-cols-2">
                <div className="space-y-3">
                  {cv.education.map((item) => (
                    <p key={item} className="rounded-xl border border-[hsl(var(--border))] p-4 text-sm font-medium leading-6 text-[hsl(var(--foreground))]">
                      {item}
                    </p>
                  ))}
                </div>
                <div className="space-y-4 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--background))]/50 p-5 text-sm leading-6">
                  <div>
                    <h3 className="mb-1 font-bold text-[hsl(var(--foreground))]">{cv.labels.certifications}</h3>
                    <p className="text-[hsl(var(--muted-foreground))]">{cv.certifications}</p>
                  </div>
                  <div>
                    <h3 className="mb-1 flex items-center gap-2 font-bold text-[hsl(var(--foreground))]">
                      <Languages className="size-4 text-[var(--secondary)]" aria-hidden="true" />
                      {cv.labels.languages}
                    </h3>
                    <p className="text-[hsl(var(--muted-foreground))]">{cv.languages}</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
