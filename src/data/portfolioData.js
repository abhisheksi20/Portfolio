export const portfolioData = {
  personal: {
    name: "Abhishek Singh",
    role: "Full-Stack Software Engineer",
    tagline: "Architecting resilient distributed systems and crafting high-performance digital products.",
    bio: "<span class='text-foreground font-semibold'>Full Stack Engineer</span> with <span class='text-primary font-semibold'>2+ years</span> of experience designing scalable web applications and <span class='text-primary font-semibold'>distributed backend systems</span> using <span class='text-primary font-semibold'>Node.js, React.js, Next.js, TypeScript, MongoDB and Redis</span>. Experienced in building event-driven architectures, micro frontends, server-driven UI, high-performance APIs and production-grade backend services. Strong expertise in asynchronous processing, distributed locking, API optimization, caching, monitoring and end-to-end product development across e-commerce and SaaS platforms.",
    location: "Noida, India",
    status: {
      isAvailable: true,
      text: "Available for new projects & full-time roles",
    },
    resumeUrl: "#experience",
    email: "singhabhi8979@gmail.com",
    github: "https://github.com/abhisheksi20",
    linkedin: "https://linkedin.com/in/abhisheksingh1097/",
    twitter: "https://twitter.com",
  },
  stats: [
    { label: "Years Experience", value: "2+" },
    { label: "Production Platforms", value: "6+" },
    { label: "Daily Transactions", value: "200K+" },
    { label: "Active Stores Served", value: "12K+" },
  ],
  skills: [
    {
      category: "Frontend & Architecture",
      description: "Crafting reactive, accessible client applications and scalable UI frameworks.",
      items: [
        { name: "React.js & Next.js", level: "Expert" },
        { name: "TypeScript & ES6+", level: "Expert" },
        { name: "Micro Frontends", level: "Advanced" },
        { name: "Server-Driven UI", level: "Advanced" },
        { name: "Zustand & TanStack Query", level: "Advanced" },
        { name: "Tailwind CSS", level: "Expert" },
        { name: "Shopify Polaris & App Bridge", level: "Advanced" },
      ],
    },
    {
      category: "Backend & Distributed Systems",
      description: "Architecting high-throughput, concurrency-safe, and fault-tolerant APIs.",
      items: [
        { name: "Node.js & Express", level: "Expert" },
        { name: "Distributed Locking (Redis)", level: "Advanced" },
        { name: "Event-Driven (Azure Service Bus)", level: "Advanced" },
        { name: "Idempotent Payment APIs", level: "Expert" },
        { name: "REST & GraphQL APIs", level: "Expert" },
        { name: "Shopify Functions", level: "Advanced" },
        { name: "Role-Based Access Control (RBAC)", level: "Advanced" },
      ],
    },
    {
      category: "Databases & Storage",
      description: "High-volume data modeling, complex aggregation pipelines, and caching.",
      items: [
        { name: "MongoDB (Indexes & 2M+ docs)", level: "Expert" },
        { name: "MongoDB Aggregations", level: "Expert" },
        { name: "Atlas Search & Geospatial (2dsphere)", level: "Advanced" },
        { name: "Redis Caching & Key Management", level: "Advanced" },
        { name: "AWS S3 Media Storage", level: "Advanced" },
      ],
    },
    {
      category: "DevOps, Cloud & Monitoring",
      description: "Automated delivery pipelines, containerization, and production observability.",
      items: [
        { name: "Docker & Docker Compose", level: "Advanced" },
        { name: "CI/CD (GitHub Actions)", level: "Advanced" },
        { name: "Mobile Build Automation (Expo EAS)", level: "Advanced" },
        { name: "Prometheus, Grafana & Loki", level: "Advanced" },
        { name: "Memory Profiling & Optimization", level: "Advanced" },
        { name: "AWS API Gateway", level: "Proficient" },
      ],
    },
  ],
  projects: [
    {
      id: "jockey-wallet",
      title: "Distributed Wallet & Payment System",
      category: "Backend",
      tagline: "Concurrency-safe distributed wallet serving 200K+ users across POS, Web & Mobile.",
      description:
        "Architected an enterprise payment engine processing 100K+ orders/day, 200K wallet transactions/day, and 500K API requests/day. Built event-driven transaction processing with Azure Service Bus, Redis distributed locking, idempotent APIs, and integrated Razorpay, GyFTR, and QwikCilver.",
      tech: ["Node.js", "MongoDB", "Redis", "Azure Service Bus", "Prometheus", "Grafana", "Loki"],
      metrics: "500K req/day • 100K orders/day • Concurrency-safe",
      githubUrl: "https://github.com/abhisheksi20",
      liveUrl: "https://linkedin.com/in/abhisheksingh1097/",
      featured: true,
    },
    {
      id: "appscraft",
      title: "AppsCraft – No-Code Mobile App Builder",
      category: "Full-Stack",
      tagline: "Multi-tenant platform enabling e-commerce merchants to generate iOS/Android apps.",
      description:
        "Engineered a no-code mobile storefront builder featuring a high-performance drag-and-drop visual editor (Next.js, Zustand, TanStack Query), theme versioning engine with draft/live publishing, and an automated mobile compilation pipeline integrating GitHub Actions and Expo EAS.",
      tech: ["Next.js", "TypeScript", "Zustand", "TanStack Query", "Expo EAS", "MongoDB", "AWS S3"],
      metrics: "Automated EAS Build • Real-time preview sync",
      githubUrl: "https://github.com/abhisheksi20",
      liveUrl: "https://linkedin.com/in/abhisheksingh1097/",
      featured: true,
    },
    {
      id: "smartbiz-amazon",
      title: "SmartBiz (Amazon India) – Micro Frontend Host",
      category: "Frontend",
      tagline: "Enterprise merchant suite powering 10K–12K active merchant storefronts.",
      description:
        "Architected the host application responsible for runtime discovery, lifecycle management, and orchestration of 5 independently deployable Micro Frontend applications. Designed a Server-Driven UI (SDUI) framework allowing dynamic storefront rendering without frontend redeployments.",
      tech: ["React.js", "Next.js", "TypeScript", "Micro Frontends", "Server-Driven UI", "Tailwind CSS"],
      metrics: "12K Active Stores • 5 Micro Frontends • SDUI Architecture",
      githubUrl: "https://github.com/abhisheksi20",
      liveUrl: "https://linkedin.com/in/abhisheksingh1097/",
      featured: true,
    },
    {
      id: "picklebay",
      title: "Picklebay – Sports Tournament & Venue Engine",
      category: "Full-Stack",
      tagline: "Venue onboarding & atomic court booking engine across 250+ venues and 1,200 courts.",
      description:
        "Led a team of 2 developers delivering the Venue Module handling 5,000 bookings/day and 20K API requests/day. Engineered a slot inventory and booking engine with atomic database transactions preventing double-booking, geospatial venue discovery (2dsphere), and multi-tenant RBAC.",
      tech: ["Node.js", "MongoDB", "Atlas Search", "React.js", "Next.js", "Razorpay", "AWS S3"],
      metrics: "250+ Venues • 1,200 Courts • 5K Bookings/day",
      githubUrl: "https://github.com/abhisheksi20",
      liveUrl: "https://linkedin.com/in/abhisheksingh1097/",
      featured: false,
    },
    {
      id: "titan-optimization",
      title: "Order Processing Platform Optimization",
      category: "Backend",
      tagline: "Extreme latency reduction and memory profiling for high-volume enterprise orders.",
      description:
        "Refactored backend microservices and overhauled MongoDB aggregation pipelines for Titan India, reducing API response times from nearly 2 minutes to under 300 milliseconds. Diagnosed and eradicated Node.js memory bottlenecks via heap profiling.",
      tech: ["Node.js", "MongoDB Aggregations", "Memory Profiling", "Query Optimization", "PDF Invoicing"],
      metrics: "2 min → <300ms latency • 99.7% speed improvement",
      githubUrl: "https://github.com/abhisheksi20",
      liveUrl: "https://linkedin.com/in/abhisheksingh1097/",
      featured: false,
    },
    {
      id: "empower-shopify",
      title: "EMPOWER – Employee Discount SaaS Platform",
      category: "Full-Stack",
      tagline: "Multi-tenant discount application for 20+ Shopify stores with custom Shopify Functions.",
      description:
        "Built a multi-tenant platform managing employee discount programs. Authored a checkout discount engine using Shopify Functions for real-time customer qualification, integrated Shopify Admin GraphQL APIs, and engineered concurrency-controlled bulk onboarding pipelines.",
      tech: ["React.js", "Shopify Polaris", "Shopify Functions", "GraphQL", "MongoDB", "Docker", "AWS API Gateway"],
      metrics: "20+ Shopify Stores • Real-time Functions discount engine",
      githubUrl: "https://github.com/abhisheksi20",
      liveUrl: "https://linkedin.com/in/abhisheksingh1097/",
      featured: false,
    },
  ],
  experiences: [
    {
      period: "May 2026 — Aug 2026",
      role: "Lead Full Stack Engineer & Sole IC (Requirements, Architecture & Delivery)",
      company: "Seventh Triangle Consulting • AppsCraft",
      description:
        "Led the project end-to-end as primary individual contributor—from requirement gathering and architectural blueprinting to production delivery of a multi-tenant no-code mobile app builder enabling merchants to visually design storefronts and compile Android/iOS apps on demand.",
      highlights: [
        "Engineered an end-to-end mobile build pipeline integrating GitHub Actions, Expo EAS, and MongoDB build orchestration.",
        "Designed a scalable theme versioning engine supporting draft/live publishing with AWS S3 persistence.",
        "Built a high-performance visual editor using Next.js, Zustand, and TanStack Query with real-time preview synchronization.",
        "Integrated OAuth, Admin GraphQL, and Storefront APIs for secure multi-tenant data synchronization.",
      ],
    },
    {
      period: "Nov 2025 — May 2026",
      role: "Lead Backend Engineer & Core IC (Requirements, Architecture & Delivery)",
      company: "Seventh Triangle Consulting • Jockey India",
      description:
        "Led the technical architecture, business requirement scoping, and full delivery as core individual contributor for a distributed wallet platform serving 200K+ customers across POS, Web, and Mobile channels, processing 100K+ orders/day and up to 500K API requests/day.",
      highlights: [
        "Designed highly available payment services using event-driven architecture and Azure Service Bus for fault-tolerant processing.",
        "Engineered concurrency-safe payment workflows using Redis distributed locking, idempotent APIs, and optimistic concurrency control.",
        "Integrated multiple third-party payment & gift card providers (Razorpay, GyFTR, QwikCilver) with automated reconciliation and refunds.",
        "Optimized MongoDB indexes and aggregation pipelines across 2M+ documents, significantly decreasing API latency.",
        "Implemented end-to-end production observability using Prometheus, Grafana, and Loki.",
      ],
    },
    {
      period: "May 2025 — Nov 2025",
      role: "Lead Frontend Architect & Core IC (Requirements, Architecture & Delivery)",
      company: "Seventh Triangle Consulting • Amazon India (SmartBiz)",
      description:
        "Led requirement gathering, architectural design, and production delivery of enterprise-grade merchant applications powering 10K–12K active merchant stores across India.",
      highlights: [
        "Architected the host application orchestrating runtime discovery and lifecycle of 5 independently deployable Micro Frontends.",
        "Designed and implemented a Server-Driven UI (SDUI) framework enabling dynamic storefront rendering without frontend redeployments.",
        "Improved frontend maintainability, rendering performance, and code reuse through modular component patterns.",
      ],
    },
    {
      period: "Nov 2024 — April 2025",
      role: "Lead Full Stack Engineer & Module Lead (Requirements, Architecture & Delivery)",
      company: "Seventh Triangle Consulting • Picklebay",
      description:
        "Led the project across initial requirement gathering, technical architecture, and delivery for the Venue Module across 250+ venues and 1,200 courts, mentoring a team of 2 developers.",
      highlights: [
        "Engineered the slot inventory & booking engine using atomic database updates and MongoDB transactions to prevent double-bookings.",
        "Optimized high-volume booking and search queries using compound indexes, 2dsphere geospatial indexes, and Atlas Search.",
        "Implemented fine-grained Role-Based Access Control (RBAC) across venue owners, staff, bookings, and financial analytics.",
        "Built analytics aggregation services generating occupancy, court utilization, and automated invoice exports.",
      ],
    },
    {
      period: "Oct 2024 — Nov 2024",
      role: "Lead Performance & Backend Engineer (Requirements, Architecture & Delivery)",
      company: "Seventh Triangle Consulting • Titan India",
      description:
        "Owned requirement analysis, technical profiling, and architectural execution on Titan's high-volume order processing platform.",
      highlights: [
        "Reduced API response time from nearly 2 minutes to under 300 milliseconds via aggregation pipeline restructuring.",
        "Diagnosed and resolved critical Node.js memory bottlenecks using memory profiling and object lifecycle optimization.",
        "Automated invoice generation, email notifications, and reporting workflows, boosting operational efficiency.",
      ],
    },
    {
      period: "April 2024 — Oct 2024",
      role: "Lead Full Stack Engineer & Sole IC (Requirements, Architecture & Delivery)",
      company: "Seventh Triangle Consulting • EMPOWER",
      description:
        "Drove the entire product lifecycle from merchant requirement discovery through technical architecture and delivery of a multi-tenant SaaS application enabling 20+ Shopify stores to manage employee discount programs.",
      highlights: [
        "Built a production-grade checkout discount engine using Shopify Functions, evaluating customer tags and spending limits.",
        "Designed shop-scoped REST APIs and MongoDB data models supporting secure multi-store OAuth deployments.",
        "Engineered scalable employee onboarding pipelines supporting CSV/XLSX imports and concurrency-controlled Shopify bulk operations.",
        "Developed the embedded Shopify Admin portal using React, Polaris, and App Bridge.",
      ],
    },
  ],
};
