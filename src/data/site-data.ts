export const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "Reviews", href: "#reviews" },
];

export const heroStats = [
    { value: "250+", label: "Projects Finished" },
    { value: "38+", label: "Years Experience" },
];

export const marqueeItems = [
    { text: "Planning", highlighted: false },
    { text: "Consultation", highlighted: false },
    { text: "Construction", highlighted: true },
    { text: "Design", highlighted: false },
    { text: "Project Management", highlighted: true },
    { text: "Site Analysis", highlighted: false },
    { text: "Renovation", highlighted: false },
    { text: "Landscape Design", highlighted: true },
];

export const services = [
    {
        id: 1,
        title: "Architecture Consultation",
        description:
            "We provide expert advice and strategic recommendations to clients regarding their architectural vision, ensuring every design decision aligns with both aesthetics and structural integrity.",
        image: "/images/architecture-consultant.png",
        icon: "compass" as const,
    },
    {
        id: 2,
        title: "Interior Design",
        description:
            "We craft the layout and atmosphere of interior spaces, blending form with function to create environments that feel both beautiful and deeply personal.",
        image: "/images/interior-design.png",
        icon: "palette" as const,
    },
    {
        id: 3,
        title: "Urban Planning",
        description:
            "We design and organize urban landscapes to create sustainable, aesthetically harmonious communities that enhance the quality of life for generations.",
        image: "/images/project-showcase.png",
        icon: "layers" as const,
    },
    {
        id: 4,
        title: "Construction Management",
        description:
            "From groundbreaking to final handover, we oversee every phase of construction with meticulous precision — coordinating teams, timelines, and budgets to deliver flawless results.",
        image: "/images/construction.png",
        icon: "hardHat" as const,
    },
    {
        id: 5,
        title: "Renovation & Restoration",
        description:
            "We breathe new life into existing structures, blending heritage charm with modern functionality. Every restoration honours the original character while meeting contemporary standards.",
        image: "/images/renovation.png",
        icon: "wrench" as const,
    },
    {
        id: 6,
        title: "Landscape Design",
        description:
            "We shape outdoor environments into living works of art — integrating natural elements, sustainable materials, and thoughtful spatial flow to extend your vision beyond four walls.",
        image: "/images/landscape-design.png",
        icon: "trees" as const,
    },
];

export const projects = [
    {
        id: 1,
        title: "8 Lloyd DeBurce",
        architect: "Le Corbusier",
        location: "Paris, France",
        year: "2023",
        category: "Residential",
        description:
            "A contemporary residence that redefines luxury living through organic forms and natural materials. 8 Lloyd DeBurce stands as one of our finest residential commissions, blending privacy with panoramic openness.",
        images: [
            "/images/project-1a-hq.png",
            "/images/project-1b-hq.png",
            "/images/project-1c-hq.png",
        ],
    },
    {
        id: 2,
        title: "The Meridian Tower",
        architect: "Zaha Hadid",
        location: "London, UK",
        year: "2024",
        category: "Commercial",
        description:
            "An iconic skyscraper redefining the London skyline. The Meridian Tower features a fluid, organic form that challenges conventional architectural norms with cutting-edge structural engineering.",
        images: [
            "/images/project-2a-hq.png",
            "/images/project-2b-hq.png",
            "/images/project-2c-hq.png",
        ],
    },
    {
        id: 3,
        title: "Casa Solara",
        architect: "Tadao Ando",
        location: "Barcelona, Spain",
        year: "2022",
        category: "Residential",
        description:
            "A residential masterpiece blending Mediterranean warmth with minimalist Japanese design philosophy. Casa Solara creates harmonious living spaces through natural light and clean geometries.",
        images: [
            "/images/project-3a-hq.png",
            "/images/project-3b-hq.png",
            "/images/project-3c-hq.png",
        ],
    },
    {
        id: 4,
        title: "Villa Elara",
        architect: "Peter Zumthor",
        location: "Zurich, Switzerland",
        year: "2023",
        category: "Residential",
        description:
            "Nestled into a forested hillside, Villa Elara is a study in restraint and materiality. Exposed concrete, timber screens, and floor-to-ceiling glass dissolve the boundary between interior and landscape.",
        images: [
            "/images/project-4a-hq.png",
            "/images/project-4b.jpg",
            "/images/project-4c.jpg",
        ],
    },
    {
        id: 5,
        title: "The Whitmore Residence",
        architect: "Norman Foster",
        location: "Sydney, Australia",
        year: "2024",
        category: "Residential",
        description:
            "A coastal retreat designed for a family of four, The Whitmore Residence captures ocean views from every room while maintaining an intimate, grounded connection to its subtropical garden.",
        images: [
            "/images/project-5a.jpg",
            "/images/project-5b.jpg",
            "/images/project-5c.jpg",
        ],
    },
];

export const reviews = [
    {
        id: 1,
        name: "Isabelle Moreau",
        role: "CEO, Lumière Interiors",
        avatar: "/images/avatar-isabelle.png",
        rating: 5,
        text: "SOMA transformed our corporate headquarters into a space that truly reflects our brand identity. Their attention to detail and understanding of light and material is unparalleled. Every corner tells a story.",
    },
    {
        id: 2,
        name: "Jonathan Hartwell",
        role: "Private Residential Client",
        avatar: "/images/avatar-jonathan.png",
        rating: 5,
        text: "Working with SOMA felt less like hiring architects and more like collaborating with artists who happen to understand engineering. Our home is now our sanctuary — warm, elegant, and timeless.",
    },
    {
        id: 3,
        name: "Camille Durand",
        role: "Director, Atelier Nouveau",
        avatar: "/images/avatar-camille.png",
        rating: 5,
        text: "From the initial consultation to the final walkthrough, the SOMA team demonstrated an extraordinary level of craft and professionalism. They delivered beyond our highest expectations.",
    },
    {
        id: 4,
        name: "Marcus Chen",
        role: "Founder, Horizon Developments",
        avatar: "/images/avatar-marcus.png",
        rating: 5,
        text: "SOMA's urban planning vision for our mixed-use development was nothing short of revolutionary. They created spaces that breathe, connect communities, and stand the test of time.",
    },
];

export const faqItems = [
    {
        id: 1,
        question:
            "How long does it usually take to complete a typical architecture project?",
        answer:
            "The timeline for an architecture project varies significantly based on its scope and complexity. A small residential project typically takes 6-12 months, while larger commercial projects can take 2-5 years from concept to completion. We work closely with our clients to establish realistic timelines and milestones.",
    },
    {
        id: 2,
        question:
            "How does the company ensure client input shapes the final design?",
        answer:
            "Our company believes in close collaboration with clients throughout the design process. We actively listen to your ideas, preferences, and requirements, incorporating them into the design concept and seeking your feedback at every stage to ensure that the final design reflects your vision and needs.",
    },
    {
        id: 3,
        question:
            "Can the company assist in obtaining permits and approvals from authorities?",
        answer:
            "Absolutely. We have extensive experience in navigating the permitting process and work closely with local authorities to ensure all necessary approvals are obtained. Our team handles all documentation, submissions, and follow-ups to streamline the approval process for you.",
    },
    {
        id: 4,
        question:
            "What is the company's process from start to finish for our building project?",
        answer:
            "Our process begins with an initial consultation to understand your vision. We then move through concept design, schematic design, design development, construction documents, and finally construction administration. At each phase, we ensure transparent communication and client approval before proceeding.",
    },
    {
        id: 5,
        question:
            "How does the company handle our building project from start to finish?",
        answer:
            "We take a holistic approach to project management. From the initial site analysis and feasibility study through to the final walkthrough, our dedicated team manages every aspect including design, engineering coordination, contractor selection, and quality control.",
    },
];
