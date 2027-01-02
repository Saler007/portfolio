import ProjectsShowcase from "@/app/components/ProjectsShowcase";
import { projects } from "@/lib/projects";

export const metadata = {
  title: "Experience",
  description:
    "Work experience and career history of Chhun Pichpisal, full-stack designer and developer.",
};

type Role = {
  period: string;
  title: string;
  company: string;
  description: string;
  color: "blue" | "purple" | "green";
  highlights: string[];
  technologies: string[];
};

const roles: Role[] = [
  {
    period: "2024 — Present",
    title: "Full-Stack Developer",
    company: "Independent",
    description:
      "Building responsive web products, design systems, and scalable application features for clients across industries.",
    color: "blue",
    highlights: [
      "Shipped client products from first sketch to production",
      "Built reusable interface systems and shared components",
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind"],
  },
  {
    period: "2022 — 2024",
    title: "Frontend Developer",
    company: "Digital Services",
    description:
      "Delivered accessible interfaces and collaborated across design and engineering on customer-facing products.",
    color: "purple",
    highlights: [
      "Improved accessibility across core user flows",
      "Partnered with designers on a shared component library",
    ],
    technologies: ["React", "TypeScript", "Accessibility", "Design Systems"],
  },
  {
    period: "2020 — 2022",
    title: "Web Developer",
    company: "Projects & Clients",
    description:
      "Created modern websites, dashboards, and commerce experiences from concept to launch.",
    color: "green",
    highlights: [
      "Delivered marketing sites and internal dashboards",
      "Integrated payments and third-party services",
    ],
    technologies: ["JavaScript", "Node.js", "APIs", "E-commerce"],
  },
];

const iconColors = {
  blue: "bg-blue-900/20 text-blue-400",
  purple: "bg-purple-900/20 text-purple-400",
  green: "bg-green-900/20 text-green-400",
};

const dotColors = {
  blue: "bg-blue-500",
  purple: "bg-purple-500",
  green: "bg-green-500",
};

export default function Experience() {
  return (
    <main className="min-h-screen bg-zinc-950 p-4 pt-8 md:p-8">
      <div className="mx-auto max-w-5xl">
        <span className="inline-block rounded-full bg-blue-900/20 px-4 py-1.5">
          <span className="text-sm font-medium text-blue-400">Career</span>
        </span>
        <h1 className="mt-4 text-4xl font-bold text-white md:text-5xl">
          Experience
        </h1>
        <p className="mt-4 text-lg text-zinc-400">
          A few chapters of designing, building, and shipping digital products.
        </p>

        <div className="mt-10 space-y-4">
          {roles.map((role) => (
            <article key={role.period} className="flex items-start gap-3">
              <span className={`mt-1 rounded-lg p-2 ${iconColors[role.color]}`}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M7 3h10l3 4v14H4V7z" />
                  <path d="M14 3v4h4M8 13h8M8 17h8" />
                </svg>
              </span>
              <div className="flex-1">
                <p className="text-sm text-zinc-500">{role.period}</p>
                <h2 className="mt-1 text-lg font-semibold text-white">
                  {role.title}
                </h2>
                <p className="mt-1 text-sm text-zinc-400">{role.company}</p>
                <p className="mt-2 text-sm text-zinc-300">{role.description}</p>

                <ul className="mt-3 space-y-2">
                  {role.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-sm text-zinc-300"
                    >
                      <span
                        className={`mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full ${dotColors[role.color]}`}
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>

                <div className="mt-3 flex flex-wrap gap-2">
                  {role.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full bg-zinc-800/50 px-3 py-1 text-xs text-zinc-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-xl bg-zinc-900/50 p-6 md:p-8">
          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-zinc-800 p-3">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6 text-zinc-300"
                aria-hidden="true"
              >
                <path d="M14 7a4 4 0 0 1 0 8l6 6-2 2-6-6a4 4 0 1 1 2-10z" />
                <path d="m13 8 3 3" />
              </svg>
            </span>
            <div>
              <h2 className="text-xl font-semibold text-white">
                Core technologies
              </h2>
              <p className="text-sm text-zinc-400">
                Tools I reach for to design, build, and ship.
              </p>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {[
              ["React", "text-blue-400"],
              ["Next.js", "text-zinc-100"],
              ["TypeScript", "text-blue-400"],
              ["Node.js", "text-green-400"],
              ["PostgreSQL", "text-cyan-400"],
              ["Tailwind", "text-emerald-400"],
            ].map(([name, color]) => (
              <div
                key={name}
                className="rounded-lg bg-zinc-800/30 p-4 text-center"
              >
                <p className={`text-sm font-semibold ${color}`}>{name}</p>
                <p className="mt-2 text-xs text-zinc-300">Daily driver</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ProjectsShowcase projects={projects} />
    </main>
  );
}
