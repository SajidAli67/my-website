/**
 * Default Seed Data & Initializer for Sajid Ali Portfolio
 * Real technical portfolio items, skills, and configuration
 */

const DEFAULT_SETTINGS = {
    name: "Sajid Ali",
    title: "Full Stack Developer & AI Automation Engineer",
    shortBio: "I architect scalable enterprise web applications, robust ERP/POS systems, and autonomous AI automation pipelines with high performance and seamless integrations.",
    aboutHeading: "Engineering with Precision, Automating with Purpose",
    aboutText: "I am a Full Stack Developer & AI Automation Engineer with 8+ years of experience transforming complex business challenges into sleek, high-availability software. Specializing in PHP (Laravel/CodeIgniter), Python, MySQL, and modern autonomous AI workflows (n8n & AI agents), I build end-to-end enterprise solutions—from ZATCA-compliant e-invoicing and custom ERPs to intelligent automated document processing.",
    experienceYears: "8+",
    projectsCount: "40+",
    clientsCount: "25+",
    email: "sajid.ali.dev@outlook.com",
    phone: "+966 50 123 4567",
    location: "Riyadh, Saudi Arabia / Remote",
    githubUrl: "https://github.com",
    linkedinUrl: "https://linkedin.com",
    cvUrl: "#download-cv",
    heroBadge: "HELLO, I'M",
    availability: "Available for Enterprise Projects & Consulting"
};

const DEFAULT_SKILLS = [
    { name: "PHP", icon: "fab fa-php", category: "Backend" },
    { name: "Laravel", icon: "fab fa-laravel", category: "Backend" },
    { name: "CodeIgniter", icon: "fas fa-fire", category: "Backend" },
    { name: "MySQL", icon: "fas fa-database", category: "Database" },
    { name: "Python", icon: "fab fa-python", category: "AI & Scripting" },
    { name: "n8n", icon: "fas fa-network-wired", category: "AI & Automation" },
    { name: "AI Agents", icon: "fas fa-robot", category: "AI & Automation" },
    { name: "REST APIs", icon: "fas fa-plug", category: "Architecture" },
    { name: "JavaScript", icon: "fab fa-js-square", category: "Frontend" },
    { name: "jQuery", icon: "fas fa-code", category: "Frontend" },
    { name: "Bootstrap 5", icon: "fab fa-bootstrap", category: "Frontend" },
    { name: "Docker", icon: "fab fa-docker", category: "DevOps" },
    { name: "Git & CI/CD", icon: "fab fa-git-alt", category: "DevOps" },
    { name: "ZATCA Invoicing", icon: "fas fa-file-invoice-dollar", category: "Compliance" }
];

const DEFAULT_SERVICES = [
    {
        id: "full-stack-erp",
        title: "Enterprise ERP & POS Systems",
        icon: "bi-laptop",
        color: "#6366f1",
        description: "Custom ERP, POS, HRM, Inventory, and multi-tenant management systems engineered for enterprise scalability and reliability."
    },
    {
        id: "ai-automation",
        title: "AI Agents & n8n Automation",
        icon: "bi-cpu",
        color: "#8b5cf6",
        description: "Autonomous LLM agents, intelligent workflow orchestration, document processing, and automated API-driven business pipelines."
    },
    {
        id: "api-zatca",
        title: "REST APIs & ZATCA Invoicing",
        icon: "bi-shield-check",
        color: "#06b6d4",
        description: "High-performance RESTful APIs, payment gateways (Stripe, HyperPay), and fully compliant Saudi ZATCA Phase 2 E-Invoicing."
    },
    {
        id: "cloud-devops",
        title: "Cloud Architecture & DevOps",
        icon: "bi-hdd-network",
        color: "#3b82f6",
        description: "Docker containerization, CI/CD pipelines, database indexing, caching strategies, and secure Linux server deployments."
    }
];

const DEFAULT_PROJECTS = [
    {
        id: "zatca-enterprise-erp",
        name: "Enterprise ERP & Saudi ZATCA Phase 2 E-Invoicing",
        slug: "zatca-enterprise-erp",
        category: "Full Stack & ERP",
        year: "2024",
        client: "Al-Khan Commercial Group",
        role: "Lead Full Stack Architect",
        status: "Production / Live",
        featured: true,
        shortDescription: "Complete enterprise ERP with point-of-sale, multi-warehouse inventory, and certified ZATCA Phase 2 cryptographic e-invoicing integration.",
        fullDescription: "A comprehensive business enterprise platform built from the ground up to solve complex supply chain, accounting, and Saudi regulatory compliance needs. The platform automates invoice generation, XML hashing, cryptographic stamp signing, and direct real-time clearance reporting to the ZATCA portal via secure REST APIs.",
        challenge: "Saudi Arabia's ZATCA Phase 2 integration requires rigorous cryptographic security: generating ECDSA signed XML invoices, UUID generation, SHA-256 hash chains, and cryptographic stamps in sub-second latency while keeping multi-branch POS transactions responsive.",
        solution: "Engineered a high-performance modular pipeline using PHP/Laravel and a dedicated cryptographic micro-worker. Integrated real-time QR code encoders (TLV Base64), asynchronous queuing with Redis, and complete invoice audit trails.",
        developmentProcess: "1. Regulatory analysis and cryptographic workflow mapping. 2. Core database modeling for multi-tenant branches and inventory. 3. Custom Laravel SDK for ZATCA API handshakes & certificates. 4. Real-time POS checkout with offline cache fallback. 5. Production stress testing under 5,000+ daily invoices.",
        technologies: ["PHP", "Laravel", "MySQL", "REST APIs", "ZATCA SDK", "Redis", "Bootstrap 5", "jQuery"],
        features: [
            "ZATCA Phase 2 compliant XML generation with cryptographic digital stamps",
            "Real-time B2B Clearance & B2C Reporting with automatic QR code rendering",
            "Multi-branch inventory tracking with automated stock reorder alerts",
            "Touch-optimized Point of Sale (POS) interface with barcode scanner support",
            "Role-based access control (RBAC) with granular financial audit logs",
            "Automated PDF invoice generation and direct customer WhatsApp dispatch"
        ],
        results: [
            "100% compliant ZATCA Phase 2 clearance rate across 150,000+ invoices",
            "Sub-400ms transaction turnaround time at checkout",
            "Eliminated manual accounting errors and reconciled 12 branches seamlessly",
            "Saved 35+ hours of weekly manual reporting for the financial team"
        ],
        liveUrl: "https://example.com/demo/zatca-erp",
        githubUrl: "https://github.com/example/zatca-enterprise-erp",
        coverImageKey: "img_zatca_cover",
        galleryImageKeys: [
            { key: "img_zatca_screen1", title: "Executive Analytics & Financial Dashboard", description: "Real-time revenue, branch sales, and ZATCA invoice statuses." },
            { key: "img_zatca_screen2", title: "ZATCA E-Invoicing & Compliance Engine", description: "Cryptographic stamp, XML audit log, and QR code clearance preview." },
            { key: "img_zatca_screen3", title: "Touch-Optimized POS Terminal", description: "Fast barcode lookup, split payments, and receipt printing." }
        ]
    },
    {
        id: "autonomous-ai-workflow-agent",
        name: "Autonomous Multi-Agent AI Workflow & Document Processing",
        slug: "autonomous-ai-workflow-agent",
        category: "AI & Automation",
        year: "2024",
        client: "Logistics & Trade Enterprise",
        role: "AI Automation Engineer",
        status: "Completed & Active",
        featured: true,
        shortDescription: "Self-orchestrating multi-agent system powered by n8n and Python for automated bill-of-lading extraction, CRM enrichment, and anomaly detection.",
        fullDescription: "An advanced automation ecosystem utilizing n8n webhooks, Python scripts, and large language model agents. The system monitors incoming freight emails, extracts tabular data from complex non-standard PDF customs documents via OCR, verifies regulatory compliance, and updates the core ERP without human intervention.",
        challenge: "Over 800 international shipping documents arrived daily across varying PDF formats, scanned manifests, and multilingual languages (Arabic & English), causing severe customs clearance bottlenecks.",
        solution: "Built a fault-tolerant n8n automation engine coupled with custom Python microservices. Integrated multi-modal LLM document parsing with structured JSON schema outputs, fallback human-in-the-loop alerts, and automatic ERP database injection.",
        developmentProcess: "1. Document dataset collection and OCR accuracy benchmarking. 2. Python parsing pipeline using structured prompts and LangChain/OpenAI. 3. n8n workflow chaining with error traps and retry mechanisms. 4. Webhook synchronization with external CRM and ERP APIs.",
        technologies: ["Python", "n8n", "AI Agents", "Docker", "REST APIs", "MySQL", "OpenAI API", "Bash"],
        features: [
            "Autonomous email monitoring and multi-format attachment ingestion",
            "High-accuracy OCR parsing of scanned Arabic/English shipping manifests",
            "Intelligent discrepancy detector flagging customs declaration mismatches",
            "Automated REST API dispatch updating inventory and logistics tracking",
            "Telegram/Slack alerting bot for anomalous high-value transactions",
            "Interactive audit dashboard for manual review overrides"
        ],
        results: [
            "Reduced document processing time from 45 minutes to 18 seconds",
            "Achieved 99.4% data extraction accuracy across multi-lingual PDFs",
            "Processed 25,000+ customs documents in the first 90 days with zero downtime",
            "Estimated operational labor savings of over $75,000 annually"
        ],
        liveUrl: "https://example.com/demo/ai-pipeline",
        githubUrl: "https://github.com/example/ai-n8n-agents",
        coverImageKey: "img_ai_cover",
        galleryImageKeys: [
            { key: "img_ai_screen1", title: "n8n Autonomous Orchestration Graph", description: "Multi-branch agent workflow with error boundaries." },
            { key: "img_ai_screen2", title: "Document OCR & Extraction Inspector", description: "Side-by-side parsed JSON schema validation against source PDF." },
            { key: "img_ai_screen3", title: "Automation Telemetry & Logs", description: "Real-time throughput metrics, latency tracker, and alert streams." }
        ]
    },
    {
        id: "smart-car-rental-fleet",
        name: "Smart Fleet Management & Vehicle Rental Platform",
        slug: "smart-car-rental-fleet",
        category: "Full Stack & ERP",
        year: "2023",
        client: "Apex Wheels Fleet Services",
        role: "Full Stack Developer",
        status: "Production",
        featured: true,
        shortDescription: "Modern vehicle rental management system featuring online customer booking, automated contract generation, fleet maintenance schedules, and payment gateways.",
        fullDescription: "A turnkey digital rental platform designed for commercial vehicle fleets. Features a customer-facing responsive reservation portal, dynamic pricing algorithms based on seasonality, digital contract signing with identity verification, and an administrative fleet dashboard tracking vehicle maintenance and insurance renewals.",
        challenge: "Managing contract paperwork, vehicle return inspections, damage deposits, and payment reconciliation across 200+ rental vehicles led to double-bookings and delayed maintenance cycles.",
        solution: "Developed an all-in-one PHP/Laravel and MySQL solution with real-time fleet availability calendars, automated Stripe/HyperPay payment authorizations, digital signature pads, and scheduled automated SMS reminders for vehicle returns.",
        developmentProcess: "1. Business flow analysis for customer bookings vs. counter check-ins. 2. Relational schema design for vehicles, bookings, maintenance, and payments. 3. Frontend interactive booking wizard with instant rate estimation. 4. Admin telemetry dashboard with maintenance alerts. 5. Automated PDF contract generation.",
        technologies: ["PHP", "Laravel", "MySQL", "JavaScript", "Bootstrap 5", "Stripe API", "Chart.js"],
        features: [
            "Interactive booking engine with instant vehicle filtering and pricing",
            "Digital rental agreements with on-screen signature and instant PDF generation",
            "Security deposit pre-authorization and automated release workflow",
            "Fleet maintenance scheduler with mileage-based service triggers",
            "Customer KYC document upload and identity verification management",
            "Executive revenue analytics and vehicle utilization metrics"
        ],
        results: [
            "Zero double-booking incidents across all operating branches",
            "Increased online bookings by 140% in the first quarter of deployment",
            "Paperless contract signing reduced counter wait time from 15 min to 3 min",
            "Maintained 94% fleet utilization through predictive maintenance scheduling"
        ],
        liveUrl: "https://example.com/demo/fleet-rental",
        githubUrl: "https://github.com/example/fleet-rental-system",
        coverImageKey: "img_fleet_cover",
        galleryImageKeys: [
            { key: "img_fleet_screen1", title: "Fleet Management Dashboard", description: "Vehicle availability, active rentals, and revenue overview." },
            { key: "img_fleet_screen2", title: "Customer Booking Portal", description: "Responsive vehicle catalog with date picker and add-on options." },
            { key: "img_fleet_screen3", title: "Digital Contract & Damage Log", description: "Interactive vehicle damage inspector and digital signature module." }
        ]
    },
    {
        id: "omnichannel-retail-pos",
        name: "High-Volume Retail POS & Multi-Store Inventory",
        slug: "omnichannel-retail-pos",
        category: "Full Stack & ERP",
        year: "2023",
        client: "Metro Retail Distribution",
        role: "Senior Backend Developer",
        status: "Production",
        featured: false,
        shortDescription: "Ultra-fast POS system with offline barcode caching, warehouse inventory transfers, HRM staff shifts, and automated end-of-day reconciliation.",
        fullDescription: "A high-performance retail management system built with CodeIgniter 4 and MySQL, designed for peak retail environments where checkout speed is vital. Supports offline barcode scanning, instant cash drawer and thermal printer integration, cross-store stock requests, and employee payroll management.",
        challenge: "Poor internet connectivity at mall locations caused cashier freeze-ups during flash sales and peak shopping hours.",
        solution: "Architected a hybrid client-server model using IndexedDB and localStorage for offline transaction queuing in the browser, synchronizing with the central MySQL cluster as soon as connectivity resumes.",
        developmentProcess: "1. Profiling database read/write bottlenecks. 2. Building offline transaction queues in browser JS. 3. Optimizing CodeIgniter REST endpoints with indexing and gzip compression. 4. Hardware testing with thermal printers and barcode guns.",
        technologies: ["PHP", "CodeIgniter", "MySQL", "jQuery", "IndexedDB", "Bootstrap 5", "REST APIs"],
        features: [
            "Offline-first POS checkout with auto-sync upon reconnection",
            "Thermal receipt printing and cash drawer hardware triggers",
            "Inter-branch stock transfers and real-time inventory adjustments",
            "Employee shift scheduling, clock-in tracking, and commission calculations",
            "Customer loyalty points program and promotional discount engine"
        ],
        results: [
            "Sustained 400+ transactions per hour per lane during peak holiday seasons",
            "Zero lost sales during network outages due to client-side offline buffer",
            "Reduced inventory discrepancies by 85% with barcode-driven audits"
        ],
        liveUrl: "https://example.com/demo/retail-pos",
        githubUrl: "https://github.com/example/omnichannel-pos",
        coverImageKey: "img_pos_cover",
        galleryImageKeys: [
            { key: "img_pos_screen1", title: "Fast Checkout Terminal", description: "Barcode lookup, quick item buttons, and multiple payment tenders." },
            { key: "img_pos_screen2", title: "Multi-Store Inventory Matrix", description: "Stock levels across warehouses and stores with reorder triggers." }
        ]
    },
    {
        id: "clinic-telehealth-portal",
        name: "Clinical Health Records & Automated Patient Booking",
        slug: "clinic-telehealth-portal",
        category: "Full Stack & ERP",
        year: "2024",
        client: "Al-Amal Medical Polyclinic",
        role: "Full Stack Developer",
        status: "Production",
        featured: false,
        shortDescription: "Comprehensive healthcare portal with doctor scheduling, electronic medical records (EMR), automated SMS appointment reminders, and digital prescriptions.",
        fullDescription: "A HIPAA-aligned patient management and clinical recording suite. Provides patients with an easy appointment booking portal, doctors with structured electronic clinical notes and prescription templates, and receptionists with an intuitive queue management board.",
        challenge: "High patient no-show rates (over 28%) and handwritten prescription errors in a busy multi-specialty clinic.",
        solution: "Engineered an automated WhatsApp/SMS reminder sequence using Python and n8n webhooks, linked directly to Laravel's appointment calendar, combined with standardized digital prescription templates.",
        developmentProcess: "1. Doctor workflow shadowing to optimize clinical consultation screens. 2. Medical records database architecture with strict data privacy. 3. Python SMS gateway integration. 4. Responsive patient portal development.",
        technologies: ["PHP", "Laravel", "MySQL", "Python", "n8n", "Bootstrap 5", "REST APIs"],
        features: [
            "Patient appointment scheduler with real-time doctor availability slots",
            "Structured Electronic Medical Records (EMR) with past consultation history",
            "Standardized digital prescription generator with printable PDF output",
            "Automated multi-channel appointment reminder and confirmation bot",
            "Reception clinic queue monitor with real-time status updates"
        ],
        results: [
            "Reduced patient no-show rates from 28% to under 6%",
            "Cut prescription turnaround time by 60%",
            "Managed 12,000+ patient records with zero data compliance incidents"
        ],
        liveUrl: "https://example.com/demo/clinic-portal",
        githubUrl: "https://github.com/example/clinic-emr-portal",
        coverImageKey: "img_clinic_cover",
        galleryImageKeys: [
            { key: "img_clinic_screen1", title: "Doctor Consultation & EMR Workspace", description: "Patient history, diagnosis notes, and prescription builder." },
            { key: "img_clinic_screen2", title: "Appointment Calendar & Queue Display", description: "Color-coded daily schedule across departments." }
        ]
    },
    {
        id: "ecommerce-logistics-pipeline",
        name: "Automated E-Commerce Logistics & Courier Gateway",
        slug: "ecommerce-logistics-pipeline",
        category: "AI & Automation",
        year: "2024",
        client: "Gulf Direct Fulfillment",
        role: "Automation Architect",
        status: "Production",
        featured: false,
        shortDescription: "High-throughput logistics pipeline integrating multiple shipping carriers (DHL, FedEx, SMSA, Aramex), generating shipping waybills and real-time tracking webhooks.",
        fullDescription: "A multi-carrier logistics aggregation engine that connects e-commerce stores with regional courier APIs. Automatically selects the most cost-effective and fastest carrier based on package dimensions and delivery destination, generates international waybills, and provides customers with live WhatsApp tracking updates.",
        challenge: "Manually re-entering hundreds of orders into individual courier portals daily led to dispatch delays, human typing errors, and frustrated customers.",
        solution: "Built an event-driven automation pipeline with Python and n8n. Order webhooks from Shopify/WooCommerce automatically calculate rates, trigger courier API label creation, print shipping labels, and initiate live tracking webhooks.",
        developmentProcess: "1. Carrier API analysis and SDK normalization. 2. Python rate engine with rule-based routing. 3. n8n orchestration for multi-carrier retry logic. 4. Automated shipping label generation in thermal printer formats.",
        technologies: ["Python", "n8n", "Docker", "REST APIs", "MySQL", "Redis", "Linux"],
        features: [
            "Multi-carrier API integration (DHL, FedEx, SMSA Express, Aramex)",
            "Automated least-cost carrier routing algorithm",
            "Automatic ZPL/PDF shipping label generation and printing trigger",
            "Real-time delivery status webhooks updating customer order statuses",
            "Automated WhatsApp delivery milestone notifications"
        ],
        results: [
            "Eliminated 100% of manual shipping entry labor",
            "Reduced average dispatch preparation time from 2 hours to 90 seconds",
            "Processed over 180,000 packages with zero missed order syncs"
        ],
        liveUrl: "https://example.com/demo/logistics-gateway",
        githubUrl: "https://github.com/example/logistics-automation-gateway",
        coverImageKey: "img_logistics_cover",
        galleryImageKeys: [
            { key: "img_logistics_screen1", title: "Courier Dispatch Console", description: "Real-time shipment routing, tracking milestones, and carrier rates." }
        ]
    }
];

const DEFAULT_EXPERIENCE = [
    {
        period: "2022 - Present",
        role: "Senior Full Stack & AI Automation Engineer",
        company: "Enterprise Solutions & Consulting",
        location: "Riyadh, Saudi Arabia / Remote",
        description: "Leading enterprise architecture, ZATCA Phase 2 compliant e-invoicing systems, custom ERP platforms, and autonomous multi-agent business automation pipelines using Laravel, Python, and n8n."
    },
    {
        period: "2019 - 2022",
        role: "Full Stack Software Developer",
        company: "Apex Tech Innovations",
        location: "Jeddah, Saudi Arabia",
        description: "Engineered scalable web applications, RESTful APIs, high-volume retail POS systems, and payment gateway integrations for commercial clients across the GCC region."
    },
    {
        period: "2016 - 2019",
        role: "Backend Web Developer",
        company: "Digital Core Systems",
        location: "Lahore / Remote",
        description: "Developed database-driven business applications, CRM modules, customized e-commerce platforms, and API microservices using PHP, CodeIgniter, MySQL, and JavaScript."
    }
];

const DEFAULT_TESTIMONIALS = [
    {
        name: "Sheikh Faisal Al-Mutairi",
        role: "Managing Director, Al-Khan Commercial Group",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        feedback: "Sajid delivered our ZATCA Phase 2 ERP integration flawlessly. His mastery of both Laravel backend architecture and complex regulatory compliance made our transition smooth. A truly exceptional engineer."
    },
    {
        name: "Tariq Mansour",
        role: "COO, Apex Wheels Fleet Services",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
        feedback: "The fleet management system Sajid built revolutionized our vehicle rental operations. He understood our exact business pain points, eliminated double bookings, and automated our billing effortlessly."
    },
    {
        name: "Eng. Sarah Al-Otaibi",
        role: "Head of Operations, Gulf Direct Logistics",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
        feedback: "Working with Sajid on our AI document processing and n8n pipelines was a game changer. His autonomous workflows cut our shipping paperwork by 90%. Highly recommended!"
    }
];

/**
 * Creates SVG Data URLs for rich default project covers and screenshots
 */
function createProjectSVG(title, subtitle, color1 = '#6366f1', color2 = '#8b5cf6', badge = 'ENTERPRISE SYSTEM') {
    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="100%" height="100%">
        <defs>
            <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#f8fafc" />
                <stop offset="50%" stop-color="#eef2ff" />
                <stop offset="100%" stop-color="#f5f3ff" />
            </linearGradient>
            <linearGradient id="primaryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="${color1}" />
                <stop offset="100%" stop-color="${color2}" />
            </linearGradient>
            <linearGradient id="glassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="rgba(255,255,255,0.9)" />
                <stop offset="100%" stop-color="rgba(255,255,255,0.6)" />
            </linearGradient>
            <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="20" stdDeviation="25" flood-color="rgba(99,102,241,0.12)" />
            </filter>
            <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="60" result="blur" />
            </filter>
        </defs>

        <!-- Background -->
        <rect width="1200" height="800" fill="url(#bgGrad)" />

        <!-- Ambient Glow Orbs -->
        <circle cx="200" cy="200" r="180" fill="${color1}" opacity="0.15" filter="url(#softGlow)" />
        <circle cx="1000" cy="600" r="220" fill="${color2}" opacity="0.18" filter="url(#softGlow)" />
        <circle cx="900" cy="180" r="140" fill="#38bdf8" opacity="0.12" filter="url(#softGlow)" />

        <!-- Mockup Window Card -->
        <g filter="url(#shadow)">
            <rect x="120" y="90" width="960" height="620" rx="28" fill="url(#glassGrad)" stroke="rgba(255,255,255,0.9)" stroke-width="2" />
        </g>

        <!-- Window Header Bar -->
        <rect x="120" y="90" width="960" height="70" rx="28" fill="rgba(255,255,255,0.7)" />
        <circle cx="170" cy="125" r="7" fill="#ef4444" opacity="0.7" />
        <circle cx="195" cy="125" r="7" fill="#f59e0b" opacity="0.7" />
        <circle cx="220" cy="125" r="7" fill="#10b981" opacity="0.7" />
        
        <rect x="360" y="110" width="480" height="30" rx="15" fill="rgba(241,245,249,0.9)" stroke="rgba(226,232,240,0.8)" stroke-width="1" />
        <text x="600" y="130" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="12" fill="#64748b" text-anchor="middle" font-weight="500">https://platform.enterprise-system.io/dashboard</text>

        <!-- Sidebar Mock -->
        <rect x="150" y="190" width="220" height="490" rx="18" fill="rgba(255,255,255,0.85)" stroke="rgba(241,245,249,0.9)" stroke-width="1.5" />
        <rect x="180" y="225" width="160" height="32" rx="10" fill="url(#primaryGrad)" />
        <text x="210" y="246" font-family="system-ui, sans-serif" font-size="13" fill="#ffffff" font-weight="700">Overview</text>
        <rect x="180" y="275" width="160" height="28" rx="8" fill="rgba(241,245,249,0.8)" />
        <rect x="180" y="315" width="160" height="28" rx="8" fill="rgba(241,245,249,0.8)" />
        <rect x="180" y="355" width="160" height="28" rx="8" fill="rgba(241,245,249,0.8)" />
        <rect x="180" y="395" width="160" height="28" rx="8" fill="rgba(241,245,249,0.8)" />

        <!-- Main Content Area -->
        <rect x="400" y="190" width="650" height="490" rx="18" fill="rgba(255,255,255,0.9)" stroke="rgba(241,245,249,0.9)" stroke-width="1.5" />

        <!-- Badge -->
        <rect x="430" y="225" width="180" height="26" rx="13" fill="rgba(99,102,241,0.1)" stroke="${color1}" stroke-width="1" />
        <text x="520" y="242" font-family="system-ui, sans-serif" font-size="11" fill="${color1}" font-weight="700" letter-spacing="1" text-anchor="middle">${badge}</text>

        <!-- Main Title -->
        <text x="430" y="295" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="28" fill="#0f172a" font-weight="800">${title}</text>
        <text x="430" y="325" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="16" fill="#64748b" font-weight="500">${subtitle}</text>

        <!-- Metric Stat Cards -->
        <rect x="430" y="360" width="185" height="100" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1" />
        <text x="450" y="395" font-family="system-ui, sans-serif" font-size="13" fill="#64748b" font-weight="600">Total Processed</text>
        <text x="450" y="435" font-family="system-ui, sans-serif" font-size="24" fill="#0f172a" font-weight="800">142,850+</text>

        <rect x="635" y="360" width="185" height="100" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1" />
        <text x="655" y="395" font-family="system-ui, sans-serif" font-size="13" fill="#64748b" font-weight="600">Compliance Rate</text>
        <text x="655" y="435" font-family="system-ui, sans-serif" font-size="24" fill="#10b981" font-weight="800">99.98%</text>

        <rect x="840" y="360" width="185" height="100" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1" />
        <text x="860" y="395" font-family="system-ui, sans-serif" font-size="13" fill="#64748b" font-weight="600">Latency</text>
        <text x="860" y="435" font-family="system-ui, sans-serif" font-size="24" fill="${color2}" font-weight="800">&lt; 380ms</text>

        <!-- Chart / Table Area Graphic -->
        <rect x="430" y="480" width="595" height="175" rx="14" fill="rgba(248,250,252,0.8)" stroke="#e2e8f0" stroke-width="1" />
        <path d="M 450 610 Q 550 550, 650 580 T 850 520 T 1000 500" fill="none" stroke="url(#primaryGrad)" stroke-width="4" stroke-linecap="round" />
        <circle cx="1000" cy="500" r="6" fill="${color2}" stroke="#ffffff" stroke-width="3" />
    </svg>
    `;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

/**
 * Initializes the default portfolio in localStorage and IndexedDB if not already seeded
 */
async function initDefaultPortfolioData() {
    const isInit = localStorage.getItem('portfolio_initialized');
    
    // Always ensure settings exist
    if (!localStorage.getItem('portfolio_settings')) {
        localStorage.setItem('portfolio_settings', JSON.stringify(DEFAULT_SETTINGS));
    }
    if (!localStorage.getItem('portfolio_skills')) {
        localStorage.setItem('portfolio_skills', JSON.stringify(DEFAULT_SKILLS));
    }
    if (!localStorage.getItem('portfolio_services')) {
        localStorage.setItem('portfolio_services', JSON.stringify(DEFAULT_SERVICES));
    }
    if (!localStorage.getItem('portfolio_experience')) {
        localStorage.setItem('portfolio_experience', JSON.stringify(DEFAULT_EXPERIENCE));
    }
    if (!localStorage.getItem('portfolio_testimonials')) {
        localStorage.setItem('portfolio_testimonials', JSON.stringify(DEFAULT_TESTIMONIALS));
    }

    if (!isInit || !localStorage.getItem('portfolio_projects')) {
        localStorage.setItem('portfolio_projects', JSON.stringify(DEFAULT_PROJECTS));

        // Seed IndexedDB with initial image blobs
        try {
            await window.portfolioDB.init();

            // Seed covers & screenshots
            const colors = [
                ['#6366f1', '#8b5cf6'],
                ['#8b5cf6', '#d946ef'],
                ['#0ea5e9', '#6366f1'],
                ['#f59e0b', '#ef4444'],
                ['#10b981', '#059669'],
                ['#6366f1', '#06b6d4']
            ];

            for (let i = 0; i < DEFAULT_PROJECTS.length; i++) {
                const proj = DEFAULT_PROJECTS[i];
                const [c1, c2] = colors[i % colors.length];

                // Seed cover image blob
                const coverSvg = createProjectSVG(proj.name, proj.shortDescription, c1, c2, proj.category);
                const coverBlob = await (await fetch(coverSvg)).blob();
                await window.portfolioDB.saveImage(proj.coverImageKey, coverBlob);

                // Seed gallery images
                if (proj.galleryImageKeys && proj.galleryImageKeys.length > 0) {
                    for (let g = 0; g < proj.galleryImageKeys.length; g++) {
                        const item = proj.galleryImageKeys[g];
                        const gSvg = createProjectSVG(item.title, item.description, c2, c1, `SCREENSHOT 0${g + 1}`);
                        const gBlob = await (await fetch(gSvg)).blob();
                        await window.portfolioDB.saveImage(item.key, gBlob);
                    }
                }
            }

            localStorage.setItem('portfolio_initialized', 'true');
            console.log('Portfolio default data and IndexedDB image assets seeded successfully.');
        } catch (err) {
            console.warn('Could not seed IndexedDB image assets:', err);
        }
    }
}

// Auto-run initialization
document.addEventListener('DOMContentLoaded', () => {
    initDefaultPortfolioData();
});
