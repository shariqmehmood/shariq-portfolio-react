import React, { useState } from 'react';

const projectsData = [
    // ─── MOBILE APPS ───────────────────────────────────────────────
    {
        title: "TeamTrack – Team Management App",
        category: "mobile",
        badge: "Mobile App",
        desc: "A localized workforce management app for teams on the field. Handles employee clock-in/out, permit management, daily expense tracking, installation order management, and consumables entry per vehicle.",
        features: [
            "Employee clocking in/out with geolocation",
            "Permit & compliance management",
            "Daily expense & consumables tracking",
            "Installation order management"
        ],
        tech: ["React Native", "Node.js", "MongoDB", "Google Maps API"],
        links: [
            { type: "Play Store", url: "https://play.google.com/store/apps/details?id=com.timemanagementapp", icon: "fab fa-google-play" },
            { type: "App Store", url: "https://apps.apple.com/pk/app/teamtrack-app/id6756656649", icon: "fab fa-app-store-ios" },
            { type: "Web App", url: "https://teamtrack.elmecelettronica.com/login", icon: "fas fa-globe" }
        ]
    },
    {
        title: "STI Team Management",
        category: "mobile",
        badge: "Mobile App",
        desc: "Enterprise-grade team management solution for STI. Covers localized employee clocking, permit workflows, daily expenses, installation order tracking, and consumables used per vehicle.",
        features: [
            "Localized employee attendance system",
            "Permit & documentation management",
            "Installation order workflow",
            "Consumables & vehicle usage logging"
        ],
        tech: ["React Native", "Node.js", "MongoDB", "REST APIs"],
        links: [
            { type: "Play Store", url: "https://play.google.com/store/apps/details?id=com.stiteammanagement", icon: "fab fa-google-play" },
            { type: "App Store", url: "https://apps.apple.com/pk/app/sti-team-management/id6767519019", icon: "fab fa-app-store-ios" },
            { type: "Web App", url: "https://stiteamtrack.elmecelettronica.com/login", icon: "fas fa-globe" }
        ]
    },
    {
        title: "BoaTrack – Boat Tracking App",
        category: "mobile",
        badge: "Mobile App",
        desc: "A powerful GPS & geofencing mobile app for monitoring boats and maritime assets in real time. Define safe zones, track vessel locations, and manage fleets with precision and simplicity.",
        features: [
            "Real-time boat & router GPS tracking",
            "Custom geofence zone creation",
            "Fleet & vessel management",
            "Live location alerts & notifications"
        ],
        tech: ["React Native", "Google Maps API", "Node.js", "WebSockets"],
        links: [
            { type: "Play Store", url: "https://play.google.com/store/apps/details?id=com.boatrackapp", icon: "fab fa-google-play" },
            { type: "App Store", url: "https://apps.apple.com/pk/app/boatrackapp/id6758340750", icon: "fab fa-app-store-ios" },
            { type: "Web App", url: "https://boat-track-989212354221.europe-west1.run.app/login", icon: "fas fa-globe" }
        ]
    },
    {
        title: "Mobility Monitor – Fleet Management",
        category: "mobile",
        badge: "Mobile & Web",
        desc: "A comprehensive fleet and device management platform. Monitor vehicles in real time, manage tracking devices, visualize mobility data via maps & analytics dashboards, and control hardware components.",
        features: [
            "Real-time vehicle tracking on live maps",
            "Device & router management",
            "Dashboard analytics with charts",
            "LED & hardware component controls",
            "Secure account & fleet management"
        ],
        tech: ["React Native", "React.js", "Node.js", "Google Maps", "MongoDB"],
        links: [
            { type: "Play Store", url: "https://play.google.com/store/apps/details?id=com.mobilitymonitorapp", icon: "fab fa-google-play" },
            { type: "App Store", url: "https://apps.apple.com/pk/app/mobility/id6760183833", icon: "fab fa-app-store-ios" },
            { type: "Web App", url: "https://mobility-dev-989212354221.europe-west1.run.app/login", icon: "fas fa-globe" }
        ]
    },
    {
        title: "Houtly4u – Work Record & Invoicing",
        category: "mobile",
        badge: "Web & Mobile",
        desc: "Work-record keeper for workers and employers. Enables time-tracking, work diaries, and automatically generates professional daily, weekly, or monthly billing invoices in PDF format.",
        features: [
            "Worker time-tracking & shift diaries",
            "Employer work record management",
            "Auto-generated PDF invoices (daily/weekly/monthly)",
            "Multi-worker & multi-employer support"
        ],
        tech: ["React Native", "React.js", "PDF Kit", "Node.js", "MongoDB"],
        links: [
            { type: "Web App", url: "https://test.hourly4u.com/", icon: "fas fa-globe" }
        ]
    },


    // ─── WEB APPS ──────────────────────────────────────────────────
    {
        title: "Bike Shop System",
        category: "web",
        badge: "Web / SaaS",
        desc: "A multi-tenant bike shop reservation & subscription platform. Features a web scraper that maps global bike brands, custom product filters, and payment integrations with Mollie and Robo Bank.",
        features: [
            "Multi-tenant bike shop management",
            "Automated brand scraping & cataloging",
            "Reservation, booking & invoice system",
            "Mollie & Robo Bank payment integration",
            "Custom subscription management"
        ],
        tech: ["React.js", "Node.js", "Mollie Pay", "Web Scraper", "MongoDB"],
        links: [
            { type: "Live App", url: "https://bike-shop-dev-329134440222.europe-west4.run.app/", icon: "fas fa-external-link-alt" }
        ]
    },
    {
        title: "Camper Management System",
        category: "web",
        badge: "Web App",
        desc: "A complete camper van rental and management platform. Manage vehicle listings, bookings, customer accounts, and operational workflows for camper rental businesses.",
        features: [
            "Camper van listings & inventory",
            "Booking & reservation system",
            "Customer account management",
            "Operational dashboard & reporting"
        ],
        tech: ["React.js", "Node.js", "Express", "MongoDB"],
        links: [
            { type: "Live App", url: "https://camper-dev-329134440222.europe-west4.run.app/", icon: "fas fa-external-link-alt" }
        ]
    },
    {
        title: "Courts4U & FMS Platform",
        category: "web",
        badge: "Web / Sports",
        desc: "Courts4U is an online court booking platform for sports facilities. Paired with FMS (Facility Management System) to manage court scheduling, memberships, and operational workflows.",
        features: [
            "Sports court booking & scheduling",
            "Membership & subscription management",
            "Facility management dashboard (FMS)",
            "Admin panel & reporting tools"
        ],
        tech: ["React.js", "Node.js", "Express", "MongoDB"],
        links: [
            { type: "Courts4U", url: "https://courts4u.com/", icon: "fas fa-external-link-alt" },
            { type: "FMS Platform", url: "https://fms-bdqbukgwtq-ez.a.run.app/", icon: "fas fa-external-link-alt" },
            { type: "FMS v2", url: "https://fms-new-zk5zju52ca-ez.a.run.app/", icon: "fas fa-external-link-alt" }
        ]
    },
    {
        title: "WGP Plaza",
        category: "web",
        badge: "Web App",
        desc: "A modern commercial platform for WGP Plaza. Provides a rich web experience for plaza management, tenant listings, and visitor engagement with a clean, responsive design.",
        features: [
            "Plaza & tenant management",
            "Visitor information & engagement",
            "Responsive multi-device design",
            "Admin content management"
        ],
        tech: ["React.js", "Node.js", "Express", "MongoDB"],
        links: [
            { type: "Live Website", url: "https://www.wgpplaza.com/", icon: "fas fa-external-link-alt" }
        ]
    },
    {
        title: "PokéDeck – Pokémon App",
        category: "web",
        badge: "Web App",
        desc: "An interactive Pokémon card deck application. Browse, search, and explore the complete Pokémon universe with detailed stats, types, abilities, and collection management tools.",
        features: [
            "Complete Pokédex browser with search",
            "Detailed Pokémon stats & abilities",
            "Type-based filtering & sorting",
            "Card deck collection management"
        ],
        tech: ["React.js", "PokéAPI", "Node.js", "Express"],
        links: [
            { type: "Live App", url: "https://pokedeck-814235293098.europe-west4.run.app/", icon: "fas fa-external-link-alt" }
        ]
    },
    {
        title: "Context Analytics Dashboard",
        category: "web",
        badge: "Web App",
        desc: "A comprehensive data analytics web dashboard with dynamic charts, graphs, real-time filters, and performance reports — engineered for lightning-fast data loading and rendering.",
        features: [
            "Dynamic charts & data visualization",
            "Real-time filters & custom reports",
            "Performance metrics dashboard",
            "Optimized data loading & rendering"
        ],
        tech: ["React.js", "D3.js", "Express", "MongoDB"],
        links: [
            { type: "Live App", url: "https://context-app-2my7afm7yq-ue.a.run.app/", icon: "fas fa-external-link-alt" }
        ]
    },
    {
        title: "Testally – Student & Teacher Portal",
        category: "web",
        badge: "Web App / EdTech",
        desc: "An EdTech platform connecting students and teachers online. Teachers create tests, question banks, and assignments. Students subscribe to teachers, practice exams, and track their progress.",
        features: [
            "Teacher test & question bank creation",
            "Student subscription & progress tracking",
            "Online exam practice & grading",
            "Multi-subject & multi-teacher support"
        ],
        tech: ["React.js", "Redux", "Node.js", "MongoDB"],
        links: [
            { type: "Live Website", url: "https://testally.com", icon: "fas fa-external-link-alt" }
        ]
    },
    {
        title: "ValueMarket Admin Portal",
        category: "web",
        badge: "Web / Admin",
        desc: "A golf tickets management admin platform for the Korean market. Robust dashboard for ticket creation, transaction management, automated sales metrics, and reporting.",
        features: [
            "Golf ticket creation & management",
            "Transaction & payment tracking",
            "Automated sales metrics & reports",
            "Korean market localization"
        ],
        tech: ["React.js", "Node.js", "Express", "MongoDB"],
        links: [
            { type: "Website", url: "https://vmvm.co.kr", icon: "fas fa-external-link-alt" },
            { type: "Admin Panel", url: "https://admin.vmvm.co.kr", icon: "fas fa-lock" }
        ]
    },
];

const CATEGORIES = [
    { key: 'all', label: 'All Projects', icon: 'fas fa-th' },
    { key: 'web', label: 'Web Apps', icon: 'fas fa-globe' },
    { key: 'mobile', label: 'Mobile Apps', icon: 'fas fa-mobile-alt' },
];

export default function Projects() {
    const [filter, setFilter] = useState('all');
    const [expanded, setExpanded] = useState({});

    const filteredProjects = filter === 'all'
        ? projectsData
        : projectsData.filter(p => p.category === filter);

    const toggleExpand = (idx) => {
        setExpanded(prev => ({ ...prev, [idx]: !prev[idx] }));
    };

    return (
        <section className="projects-section" id="projects">
            <div className="container">
                <div className="section-title-wrapper">
                    <h2 className="section-title">My Projects</h2>
                    <div className="title-underline"></div>
                    <p className="projects-subtitle">
                        {projectsData.length}+ real-world applications — web platforms, mobile apps &amp; SaaS products shipped to production.
                    </p>
                </div>

                {/* Category Filters */}
                <div className="project-filters">
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat.key}
                            className={`filter-btn ${filter === cat.key ? 'active' : ''}`}
                            onClick={() => setFilter(cat.key)}
                        >
                            <i className={cat.icon}></i> {cat.label}
                            {cat.key !== 'all' && (
                                <span className="filter-count">
                                    {projectsData.filter(p => p.category === cat.key).length}
                                </span>
                            )}
                        </button>
                    ))}
                </div>

                {/* Projects Grid */}
                <div className="projects-grid">
                    {filteredProjects.map((project, index) => (
                        <div className="project-card" key={`${project.title}-${index}`}>
                            {/* Top badge row */}
                            <div className="proj-card-header">
                                <span className="proj-badge">{project.badge}</span>
                                <div className="proj-card-icons">
                                    {project.links.some(l => l.icon === 'fab fa-google-play') && (
                                        <span className="platform-dot android" title="Android">
                                            <i className="fab fa-android"></i>
                                        </span>
                                    )}
                                    {project.links.some(l => l.icon === 'fab fa-app-store-ios') && (
                                        <span className="platform-dot ios" title="iOS">
                                            <i className="fab fa-apple"></i>
                                        </span>
                                    )}
                                    {project.links.some(l => l.icon === 'fas fa-globe' || l.icon === 'fas fa-external-link-alt') && (
                                        <span className="platform-dot web" title="Web">
                                            <i className="fas fa-globe"></i>
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="project-info">
                                <h3>{project.title}</h3>
                                <p className="proj-desc">{project.desc}</p>

                                {/* Key Features */}
                                {project.features && (
                                    <div className={`proj-features ${expanded[index] ? 'expanded' : ''}`}>
                                        <p className="features-label"><i className="fas fa-star"></i> Key Features</p>
                                        <ul>
                                            {project.features.map((f, i) => (
                                                <li key={i}><i className="fas fa-check-circle"></i> {f}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {project.features && project.features.length > 2 && (
                                    <button className="expand-btn" onClick={() => toggleExpand(index)}>
                                        {expanded[index] ? (
                                            <><i className="fas fa-chevron-up"></i> Show less</>
                                        ) : (
                                            <><i className="fas fa-chevron-down"></i> Show features</>
                                        )}
                                    </button>
                                )}

                                {/* Tech Stack */}
                                <div className="project-tech">
                                    {project.tech.map((t, i) => <span key={i}>{t}</span>)}
                                </div>

                                {/* Links */}
                                <div className="project-links">
                                    {project.links.map((link, i) =>
                                        link.disabled ? (
                                            <span className="proj-link-disabled" key={i}>
                                                <i className={link.icon}></i> {link.type}
                                            </span>
                                        ) : (
                                            <a
                                                href={link.url}
                                                target="_blank"
                                                rel="noreferrer"
                                                className={`proj-link ${link.icon === 'fab fa-google-play' ? 'link-android' : link.icon === 'fab fa-app-store-ios' ? 'link-ios' : ''}`}
                                                key={i}
                                            >
                                                <i className={link.icon}></i> {link.type}
                                            </a>
                                        )
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
