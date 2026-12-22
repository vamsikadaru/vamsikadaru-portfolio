import { Brain, Code, Database, Layers, Server, Terminal } from "lucide-react"

export const personalDetails = {
    name: "Vamsi Kadaru",
    title: "Backend Engineer",
    titles: ["Backend Engineer", "Software Engineer", "AI Engineer"],
    tagline: "AI-Native Engineer building resilient distributed systems, scalable microservices, and intelligent applications at scale.",
    headline: "I turn complex problems into elegant solutions.",
    // Same headline, broken where the hero sets its three lines
    headlineLines: ["I turn complex", "problems into", "elegant solutions."],
    // Captions shown while the hero particles morph: chaos -> neural net -> </> -> HIRE ME
    heroPhases: [
        { tag: "01 / The problem", line: "Every system starts as chaos — tangled requirements, unknowns everywhere." },
        { tag: "02 / The thinking", line: "I bring AI and systems thinking to find the pattern inside the noise." },
        { tag: "03 / The craft", line: "Then I ship it — clean, scalable, production-ready backends." },
        { tag: "04 / Your move", line: "The particles said it, not me." },
    ],
    location: "Cincinnati, OH",
    facts: [
        { label: "Role", value: "Full-stack AI Engineer · prev. CRED" },
        { label: "Education", value: "MEng CS — University of Cincinnati" },
        { label: "Location", value: "Cincinnati, OH, USA" },
        { label: "Focus", value: "Java · Distributed Systems · AI" },
    ],
    values: ["Clean Code", "Scalable Systems", "Test Coverage", "Observability", "AI-Assisted Engineering"],
    principles: [
        {
            title: "Ship fast.",
            body: "Small, reviewable PRs that land every sprint. CI/CD does the heavy lifting so features reach production while they still matter.",
        },
        {
            title: "Build right.",
            body: "Typed contracts, clean service boundaries, tests that catch real regressions. Good backends are invisible — they just scale.",
        },
        {
            title: "Think deep.",
            body: "Designing for failure from day one: idempotency, retries, observability. Systems that survive production, not just the demo.",
        },
    ],
    bio: `Hey! I’m Vamsi, an AI-Native Backend Engineer who loves building real systems that make users’ lives smoother. I spend most of my time designing Spring Boot microservices, tuning databases, automating workflows, and debugging tricky production issues. I care about writing clean, maintainable code and building systems that scale effortlessly. Alongside backend engineering, I leverage AI tools and modern machine learning techniques to accelerate development, improve decision-making, and build smarter applications. Whether it’s optimizing an API, improving user experience, integrating AI capabilities, or digging into MongoDB to solve an edge case, I enjoy turning complex problems into elegant solutions. Always learning, always improving, always building.`,
    socials: {
        github: "https://github.com/vamsikadaru",
        linkedin: "https://www.linkedin.com/in/vamsi-kadaru/",
        email: "vamsikadaru7@gmail.com",
        other: [],
    },
}

export const skills = [
    {
        category: "Languages",
        items: ["Java", "Python", "TypeScript", "JavaScript", "SQL", "C", "C++", "C#", "HTML", "CSS"],
        icon: Code,
    },
    {
        category: "Frameworks & Libraries",
        items: ["Spring Boot", "Hibernate", "JPA", "Node.js", "React.js", "Vite", "Tailwind CSS", "ASP.NET", "Deno", "Apache Kafka"],
        icon: Server,
    },
    {
        category: "Databases",
        items: ["PostgreSQL", "MongoDB", "SQL Server", "MySQL", "Oracle", "Redis"],
        icon: Database,
    },
    {
        category: "DevOps & Cloud",
        items: ["AWS (EC2, S3, Lambda)", "Azure", "Supabase", "Docker", "Kubernetes", "Jenkins", "CI/CD", "Grafana", "Prometheus", "New Relic"],
        icon: Layers,
    },
    {
        category: "Tools & Practices",
        items: ["Git", "GitHub", "Postman", "Swagger", "JUnit", "Mockito", "Vitest", "Jira", "Confluence", "Claude Code", "GitHub Copilot", "Codex", "Agile/Scrum"],
        icon: Terminal,
    },
    {
        category: "Core CS Foundations",
        items: ["Data Structures & Algorithms (DSA)", "System Design", "Design Patterns", "RESTful APIs", "Microservices", "Webhooks", "Event-Driven Architecture", "Row-Level Security", "OAuth2", "JWT", "OOP"],
        icon: Brain,
    },
]

export const experience = [
    {
        company: "Vessel Investment Group, LLC",
        role: "Full-stack AI Engineer Intern",
        logo: "/logos/vessel.png",
        logoMono: true,
        duration: "Nov 2026 – Present",
        location: "Columbus, OH",
        description: [
            "Built and deployed an event-driven meeting-ingestion pipeline integrating the Granola API, using Supabase Edge Functions, PostgreSQL, Cron Jobs, TypeScript, REST Webhooks, and the Claude API, automating CRM activity logging and follow-up task generation, reducing manual post-meeting data entry by (≈ 80–90%) with notes logged within 5 minutes of recording.",
            "Implemented secure multi-user API key management (Supabase Vault), idempotent processing, row-level security, privacy controls, and scheduled batch jobs, validated with 135 automated unit and integration tests across 3 serverless functions.",
        ],
        tech: ["TypeScript", "Supabase", "Deno", "Granola API", "PostgreSQL", "Claude API", "Webhooks", "Cron Jobs", "Row-Level Security"],
    },
    {
        company: "Innominds Software Pvt. Ltd. (Deputed to CRED)",
        role: "Software Engineer",
        logo: "/logos/cred.png",
        logoMono: true,
        duration: "Oct 2023 – Jul 2025",
        location: "Hyderabad, India",
        description: [
            "Designed and deployed a KYC microservice using Java, Spring Boot, MongoDB, and PostgreSQL, integrating third-party identity verification APIs that reduced onboarding time from 2 days to under 4 hours (90%), eliminated 20+ manual verification steps per user, and improved database performance by reducing query latency by 40% and increasing API throughput by 50%.",
            "Built and scaled event-driven backend systems using Apache Kafka, AWS (EC2, S3, Lambda), Docker, Kubernetes, and CI/CD pipelines, enabling real-time data synchronization for thousands of requests per minute, delivering secure Google Pay integrations, reducing deployment times from hours to minutes, and increasing test coverage from 55% to 85%, resulting in 35% fewer production incidents.",
        ],
        tech: ["Java", "Spring Boot", "Microservices", "MongoDB", "Apache Kafka", "AWS", "Docker", "Kubernetes", "JUnit", "Mockito"],
    },
    {
        company: "Soul AI",
        role: "Gen AI Model Trainer (Freelance)",
        logo: "/logos/soul-ai.png",
        logoMono: true,
        duration: "Nov 2024 – May 2025",
        location: "Remote",
        description: [
            "Enhanced model precision and reduced hallucination rates by 30% through Reinforcement Learning from Human Feedback (RLHF) and fine-tuned NLP pipelines.",
            "Collaborated cross-functionally to monitor and fine-tune model performance, contributing to faster and more consistent production releases.",
        ],
        tech: ["Python", "NLP", "RLHF", "LLMs"],
    },
    {
        company: "Virtusa Consulting Services Pvt. Ltd.",
        role: "Software Engineer",
        logo: "/logos/virtusa.png",
        duration: "Jul 2022 – Sept 2023",
        location: "Remote",
        description: [
            "Built file-driven ingestion services using Node.js and TypeScript to process files from SFTP, parse large payloads into individual records, and route them dynamically to backend workflows, monitored throughput and failures via Splunk and New Relic.",
            "Designed transactional backend workflows with multiple processing steps, external API integrations, and SQL persistence & enabled traceability, automated recovery, and observed execution time (≈3s/record) and <0.1% failure rate via New Relic metrics and distributed tracing.",
            "Implemented human-in-the-loop pause/resume via a React.js operational UI, allowing decision review and workflow resumption, reducing manual intervention by (≈70%).",
        ],
        tech: ["Node.js", "TypeScript", "React.js", "SQL", "Splunk", "New Relic"],
    },
]

export const projects = [
    {
        title: "ChadWallet",
        category: "Web3 · Trading",
        image: "/chadwallet.jpg",
        tech: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "Privy", "Jupiter API", "BirdEye", "Alchemy", "Supabase", "Solana"],
        description: "A premium, non-custodial Solana trading terminal. Sign in with Google, Apple, or email, get an embedded wallet instantly, and trade trending SPL tokens with live market data.",
        links: {
            github: "https://github.com/vamsikadaru/ChadWallet",
            demo: "https://my-chadwallet.vercel.app",
        },
    },
    {
        title: "In-Krypt",
        category: "Blockchain · FinTech",
        tech: ["JavaScript", "ASP.NET", "c#", "Ethereum", "Smart Contracts", "Blockchain", "Solidity"],
        description: "In-Krypt is a decentralized peer-to-peer (P2P) money lending platform that utilizes blockchain technology, specifically Ethereum, as collateral.",
        links: {
            github: "https://github.com/vamsikadaru/In-Krypt",
            demo: "#",
        },
    },
    {
        title: "Farm2Home",
        category: "Marketplace",
        tech: ["PHP", "CSS", "Hack", "JavaScript"],
        description: "Farm2Home is a socially relevant project aimed at eliminating the barriers between farmers and consumers. This platform allows consumers to purchase fresh farm products directly from farmers.",
        links: {
            github: "https://github.com/vamsikadaru/Farm2Home",
            demo: "#",
        },
    },
    {
        title: "The-IT-Portal",
        category: "Web Platform",
        tech: ["HTML", "CSS", "JavaScript"],
        description: "The IT PORTAL is a web-based platform designed specifically for the IT Department of a university.",
        links: {
            github: "https://github.com/vamsikadaru/The-IT-Portal",
            demo: "#",
        },
    },
]

export const publications = [
    {
        title: "in-Krypt",
        year: "2023",
        conference: "International Conference on Science, Technology, Engineering, and Management (ICRASTEM-2K23)",
        description: "Co-authored research paper on blockchain security and encryption mechanisms. In-Krypt is a decentralized peer-to-peer (P2P) money lending platform that utilizes blockchain technology, specifically Ethereum, as collateral. This project aims to create a transparent, secure, and efficient lending environment by leveraging the immutable nature of blockchain.",
        link: "https://www.ijiemr.org/downloads/Volume-12/Issue-4",
    },
]

export const education = [
    {
        degree: "MEng, Computer Science",
        school: "University of Cincinnati",
        logo: "/logos/cincinnati.png",
        details: "GPA: 3.83",
        duration: "Aug 2025 - Apr 2027",
        location: "Cincinnati, OH, USA",
    },
    {
        degree: "BTech, Information Technology",
        school: "Vasireddy Venkatadri International Technological University",
        logo: "/logos/vvit.png",
        details: "GPA: 8.74",
        duration: "Aug 2019 - Apr 2023",
        location: "Nambur, AP, India",
    },
]
