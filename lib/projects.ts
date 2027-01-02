export type ProjectDiscipline = "web" | "robotics" | "design";

export type Project = {
  slug: string;
  title: string;
  category: string;
  discipline: ProjectDiscipline;
  year: string;
  status: "active" | "archived";
  description: string;
  image: string;
  tags: string[];
  role: string;
  timeline: string;
  overview: string;
  features: string[];
  learnings: string[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "fuelcontrol",
    title: "FUELCONTROL",
    category: "Web Application / Industrial Technology",
    discipline: "web",
    year: "2025",
    status: "active",
    description:
      "A VIN-based fuel filling management system connecting vehicle identification, filling programs, and operational workflows.",
    image: "/figma/fuelcontrol.png",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Industrial IoT"],
    role: "Design & Full-Stack Development",
    timeline: "2025 — 4 months",
    overview:
      "Fuelcontrol connects vehicle identification, filling programs, and day-to-day operational workflows into one interface. The system gives operators a single place to verify vehicles, run filling programs, and track every transaction in real time.",
    features: [
      "VIN-based vehicle verification and lookup",
      "Configurable filling programs per vehicle class",
      "Live operational dashboard with status tracking",
      "Role-based access for operators and supervisors",
    ],
    learnings: [
      "Designing for gloved, time-pressured operators",
      "Modeling industrial workflows in a relational schema",
      "Balancing real-time updates with reliable offline states",
    ],
    links: [{ label: "Visit project", href: "#" }],
  },
  {
    slug: "robot-control-system",
    title: "ROBOT CONTROL SYSTEM",
    category: "Software / Robotics",
    discipline: "robotics",
    year: "2025",
    status: "active",
    description:
      "A web-based robot control interface with real-time communication, monitoring, and task management.",
    image: "/figma/robot-control.png",
    tags: ["React", "WebSockets", "Robotics", "Data Viz"],
    role: "Product Design & Frontend",
    timeline: "2025 — 3 months",
    overview:
      "A connected control interface for advanced automation systems. It brings live telemetry, manual overrides, task queues, and system health into a single operator console designed for clarity under pressure.",
    features: [
      "Real-time telemetry with low-latency updates",
      "Manual override controls with confirmation states",
      "System health monitoring and alerting",
      "Session recording for operational review",
    ],
    learnings: [
      "Designing safety-critical control interfaces",
      "Handling high-frequency data without visual noise",
      "Building trust through predictable system feedback",
    ],
    links: [{ label: "Visit project", href: "#" }],
  },
  {
    slug: "e-commerce-platform",
    title: "E-COMMERCE PLATFORM",
    category: "Full-Stack Development",
    discipline: "web",
    year: "2024",
    status: "active",
    description:
      "A modern e-commerce platform with product management, customer workflows, and cloud-based services.",
    image: "/figma/ecommerce-platform.png",
    tags: ["Next.js", "Stripe", "E-commerce", "UI Design"],
    role: "Full-Stack Development",
    timeline: "2024 — 3 months",
    overview:
      "A modern digital storefront designed with a disciplined Swiss grid. The experience focuses on considered product presentation, fast discovery, customer workflows, and cloud-backed inventory management.",
    features: [
      "Curated catalog with editorial product pages",
      "Cart and checkout with Stripe integration",
      "Responsive collection filtering and search",
      "Order management for store operators",
    ],
    learnings: [
      "Balancing editorial presentation with conversion",
      "Designing a checkout that feels effortless",
      "Structuring a catalog for both beauty and scale",
    ],
    links: [{ label: "Visit project", href: "#" }],
  },
  {
    slug: "robotics-and-experiments",
    title: "ROBOTICS & EXPERIMENTS",
    category: "Engineering / Research",
    discipline: "robotics",
    year: "2024",
    status: "active",
    description:
      "Exploring robotics, Arduino, drones, electronics, and interactive systems.",
    image: "/figma/robotics-experiments.png",
    tags: ["Arduino", "PCBs", "Drones", "Embedded Systems"],
    role: "Hardware & Prototyping",
    timeline: "Ongoing — 2024",
    overview:
      "An ongoing research track investigating custom PCBs, microcontroller firmware, drone frames, and sensor-driven interactive systems built from scratch on the workbench.",
    features: [
      "Custom PCB schematics and bench testing",
      "Arduino and ESP microcontroller prototypes",
      "Drone airframe and flight controller experiments",
      "Sensor arrays for real-world automation",
    ],
    learnings: [
      "Bridging software logic with physical constraints",
      "Rapid iteration through hardware prototyping",
      "Debugging signal noise and power budgets",
    ],
    links: [],
  },
  {
    slug: "visual-and-brand-design",
    title: "VISUAL & BRAND DESIGN",
    category: "Graphic Design / Branding",
    discipline: "design",
    year: "2023",
    status: "archived",
    description:
      "Personal experiments in visual identity, typography, layout, and digital aesthetics.",
    image: "/figma/visual-brand-design.png",
    tags: ["Typography", "Identity", "Editorial", "Swiss Grid"],
    role: "Art Direction & Design",
    timeline: "2023 — 2 months",
    overview:
      "A collection of typographic studies, poster systems, and identity specimens rooted in Swiss grid discipline, restrained palettes, and expressive type hierarchy.",
    features: [
      "Modular poster and print grid studies",
      "Custom identity systems and wordmarks",
      "Typographic pairing and scale explorations",
      "Digital design token documentation",
    ],
    learnings: [
      "Building strong hierarchy with minimal color",
      "Translating print grid rigor to responsive web",
      "Refining negative space as a primary material",
    ],
    links: [],
  },
];

export const featuredProjects = projects.slice(0, 3);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
