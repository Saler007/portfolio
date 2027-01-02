import Image from "next/image";
import Link from "next/link";
import ProjectsShowcase from "./components/ProjectsShowcase";
import { projects } from "@/lib/projects";

const disciplines = [
  {
    label: "01 — DESIGN",
    title: "Visual & Spatial Systems",
    description:
      "Visual identity, graphic design, UI/UX, spatial thinking, and creative direction.",
  },
  {
    label: "02 — DEVELOPMENT",
    title: "Full-Stack Architecture",
    description:
      "Web applications, frontend development, backend systems, and mobile applications.",
  },
  {
    label: "03 — ENGINEERING",
    title: "Hardware & Automation",
    description:
      "Robotics, automation, electronics, embedded systems, and interactive technology.",
  },
  {
    label: "04 — CREATIVE THINKING",
    title: "Concept to Prototype",
    description:
      "Concept development, experimentation, problem-solving, and turning ideas into projects.",
  },
];

const experiments = [
  {
    id: "EXP.01",
    title: "Architectural sketches and spatial concepts",
    href: "/projects/visual-and-brand-design",
  },
  {
    id: "EXP.02",
    title: "Visual design experiments",
    href: "/projects/visual-and-brand-design",
  },
  {
    id: "EXP.03",
    title: "UI explorations",
    href: "/projects/fuelcontrol",
  },
  {
    id: "EXP.04",
    title: "Robotics and hardware experiments",
    href: "/projects/robotics-and-experiments",
  },
  {
    id: "EXP.05",
    title: "Creative coding",
    href: "/projects/robot-control-system",
  },
  {
    id: "EXP.06",
    title: "Product concepts and prototypes",
    href: "/projects/e-commerce-platform",
  },
];

const approachSteps = [
  {
    number: "01",
    title: "EXPLORE",
    description: "Research, observe, and understand the problem.",
  },
  {
    number: "02",
    title: "IMAGINE",
    description: "Develop concepts and explore possibilities.",
  },
  {
    number: "03",
    title: "CREATE",
    description: "Design, develop, experiment, and build.",
  },
  {
    number: "04",
    title: "REFINE",
    description: "Test, improve, and deliver meaningful results.",
  },
];

const contactLinks = [
  { label: "EMAIL", href: "mailto:chhunpichpisal096@gmail.com" },
  { label: "GITHUB", href: "https://github.com/Saler007" },
  {
    label: "LINKEDIN",
    href: "https://www.linkedin.com/in/pichpisal-chhun",
  },
  {
    label: "INSTAGRAM",
    href: "https://www.instagram.com/chhun.pichpisal/",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f6f2] text-[#171717]">
      {/* B. Hero Section */}
      <section className="mx-auto w-full max-w-[1440px] border-b border-[#d5d4ce] px-6 pb-20 pt-12 md:px-12 lg:pb-24 lg:pt-16">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-8 lg:col-span-7">
            <div className="flex flex-col gap-6">
              <p className="font-mono text-[12px] uppercase leading-[18px] tracking-[1.2px] text-[#525250]">
                [ A1 — INDEPENDENT CREATIVE TECHNOLOGIST ]
              </p>

              <h1 className="font-display text-[44px] font-bold leading-[1.03] tracking-[-1.6px] text-[#171717] sm:text-[56px] xl:text-[64px] xl:leading-[66px] xl:tracking-[-2px]">
                I design ideas.
                <br />
                I build{" "}
                <em className="font-serif text-[1.04em] font-normal italic text-[#4a5d46]">
                  possibilities.
                </em>
              </h1>

              <p className="max-w-[540px] text-[17px] leading-[28px] text-[#525250] sm:text-[18px] sm:leading-[29px]">
                Exploring the intersection of design, technology, and
                engineering. Turning creative ideas into digital experiences and
                real-world solutions.
              </p>
            </div>

            <div className="flex flex-col gap-8 pt-4">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 border border-[#171717] bg-[#171717] px-6 py-4 font-mono text-[12px] uppercase leading-[18px] tracking-[0.6px] text-white transition-colors hover:bg-[#252525]"
                >
                  <span>EXPLORE SELECTED WORKS</span>
                  <img
                    src="/figma/icon-arrow-light.svg"
                    alt=""
                    width={15}
                    height={15}
                    className="h-[15px] w-[15px] shrink-0 transition-transform group-hover:translate-x-1"
                  />
                </a>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center border border-[#d5d4ce] bg-[#f7f6f2] px-6 py-4 font-mono text-[12px] uppercase leading-[18px] tracking-[0.6px] text-[#171717] transition-colors hover:border-[#171717]"
                >
                  GET IN TOUCH
                </Link>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#d5d4ce] pt-6 font-mono text-[12px] uppercase leading-[18px]">
                <span className="tracking-[1.2px] text-[#252525]">
                  DESIGN. CODE. BUILD.
                </span>
                <span className="tracking-[0.4px] text-[#525250]">
                  DIGITAL &amp; PHYSICAL SYSTEMS
                </span>
              </div>
            </div>
          </div>

          <figure className="flex flex-col gap-2 lg:col-span-5">
            <div className="relative h-[380px] w-full overflow-hidden border border-[#d5d4ce] bg-[#e8e7e2] sm:h-[460px] lg:h-[520px]">
              <Image
                src="/figma/hero-architecture.png"
                alt="Minimalist architectural concrete geometry and diagonal sunlight study"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
                priority
              />
            </div>
            <figcaption className="flex flex-col gap-1 pt-1 font-mono text-[12px] leading-[18px] tracking-[0.4px] text-[#525250]">
              <span>[ FIG. 01 ] SPATIAL GEOMETRY — FORM STUDY</span>
              <span>2026</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* C. About Section */}
      <section
        id="about"
        className="mx-auto w-full max-w-[1440px] scroll-mt-16 border-b border-[#d5d4ce] px-6 py-20 md:px-12 lg:scroll-mt-0 lg:py-24"
      >
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <p className="font-mono text-[12px] uppercase leading-[18px] tracking-[1.2px] text-[#525250]">
              [ 01 — ABOUT ]
            </p>
            <h2 className="font-display text-[32px] font-bold leading-[38px] tracking-[-0.8px] text-[#171717] md:text-[36px] md:leading-[42px]">
              A little about
              <br />
              what I do.
            </h2>
            <div className="flex flex-col gap-4 text-[15px] leading-[24px] text-[#525250]">
              <p>
                I&apos;m someone who enjoys exploring how things look, work, and
                come together. From drawing and spatial design to programming
                and engineering, I find inspiration in the process of turning an
                idea into something real.
              </p>
              <p>
                I enjoy moving between creativity and logic — designing an
                experience, solving a technical problem, and building something
                that works.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 border-l border-t border-[#d5d4ce] sm:grid-cols-2 lg:col-span-7">
            {disciplines.map((item) => (
              <article
                key={item.label}
                className="flex flex-col gap-4 border-b border-r border-[#d5d4ce] bg-[#f7f6f2] p-8"
              >
                <p className="font-mono text-[12px] leading-[18px] tracking-[0.4px] text-[#4a5d46]">
                  {item.label}
                </p>
                <h3 className="font-display text-[18px] font-medium leading-[24px] tracking-[-0.1px] text-[#171717]">
                  {item.title}
                </h3>
                <p className="text-[13px] leading-[20px] text-[#525250]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* D. Projects Section (Interactive filter) */}
      <ProjectsShowcase projects={projects} />

      {/* E. Creative Experiments Section */}
      <section
        id="experiments"
        className="w-full scroll-mt-16 border-b border-[#d5d4ce] bg-[#f2f1ec] lg:scroll-mt-0"
      >
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-start gap-12 px-6 py-20 md:px-12 lg:grid-cols-12 lg:gap-16 lg:py-24">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <p className="font-mono text-[12px] uppercase leading-[18px] tracking-[1.2px] text-[#525250]">
              [ 03 — CREATIVE EXPERIMENTS ]
            </p>
            <h2 className="font-display text-[32px] font-bold leading-[38px] tracking-[-0.8px] text-[#171717] md:text-[36px] md:leading-[42px]">
              Curiosity has no
              <br />
              fixed direction.
            </h2>
            <p className="text-[15px] leading-[24px] text-[#525250]">
              A living digital sketchbook of personal explorations outside
              regular client or development work.
            </p>
            <figure className="flex flex-col gap-1 pt-2">
              <div className="relative h-[240px] w-full overflow-hidden border border-[#d5d4ce] bg-[#e8e7e2] sm:h-[256px]">
                <Image
                  src="/figma/experiments-sketchbook.png"
                  alt="Architectural axonometric sketches and technical geometry drawings on drafting paper"
                  fill
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="pt-1 font-mono text-[12px] leading-[18px] tracking-[0.4px] text-[#525250]">
                [ FIG. 07 ] ARCHIVE SKETCHBOOK — AXONOMETRIC STUDIES
              </figcaption>
            </figure>
          </div>

          <div className="border-b border-t border-[#d5d4ce] lg:col-span-7">
            {experiments.map((experiment, index) => (
              <Link
                key={experiment.id}
                href={experiment.href}
                className={`group flex items-center justify-between gap-4 py-6 transition-colors hover:bg-[#e8e7e2]/60 ${
                  index > 0 ? "border-t border-[#d5d4ce]" : ""
                }`}
              >
                <div className="flex min-w-0 items-baseline gap-6 px-2">
                  <span className="shrink-0 font-mono text-[12px] leading-[18px] tracking-[0.4px] text-[#4a5d46]">
                    {experiment.id}
                  </span>
                  <span className="truncate font-display text-[17px] font-medium leading-[24px] tracking-[-0.1px] text-[#171717] sm:text-[18px]">
                    {experiment.title}
                  </span>
                </div>
                <img
                  src="/figma/icon-arrow-experiment.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="mr-2 h-[18px] w-[18px] shrink-0 transition-transform group-hover:translate-x-1"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* F. My Approach Section */}
      <section className="mx-auto w-full max-w-[1440px] border-b border-[#d5d4ce] px-6 py-20 md:px-12 lg:py-24">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-[12px] uppercase leading-[18px] tracking-[1.2px] text-[#525250]">
              [ 04 — MY APPROACH ]
            </p>
            <h2 className="font-display text-[32px] font-bold leading-[38px] tracking-[-0.8px] text-[#171717] md:text-[36px] md:leading-[42px]">
              From idea to reality.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 pt-4 sm:grid-cols-2 lg:grid-cols-4">
            {approachSteps.map((step) => (
              <article
                key={step.number}
                className="flex flex-col gap-2 border-t border-[#171717] pt-6"
              >
                <p className="font-mono text-[12px] leading-[18px] tracking-[0.4px] text-[#4a5d46]">
                  {step.number}
                </p>
                <h3 className="font-display text-[24px] font-medium leading-[30px] tracking-[-0.3px] text-[#171717]">
                  {step.title}
                </h3>
                <p className="text-[15px] leading-[24px] text-[#525250]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* G. Contact Section & Minimal Footer */}
      <section
        id="contact"
        className="mx-auto w-full max-w-[1440px] scroll-mt-16 px-6 pb-8 pt-20 md:px-12 lg:scroll-mt-0 lg:pt-24"
      >
        <div className="grid grid-cols-1 items-end gap-12 border-b border-[#d5d4ce] pb-16 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col gap-6 lg:col-span-8">
            <p className="font-mono text-[12px] uppercase leading-[18px] tracking-[1.2px] text-[#525250]">
              [ 05 — CONTACT ]
            </p>
            <h2 className="font-display text-[40px] font-bold leading-[44px] tracking-[-1.2px] text-[#171717] md:text-[48px] md:leading-[52px] md:tracking-[-1.4px]">
              Have an idea?
              <br />
              Let&apos;s make it real.
            </h2>
            <p className="max-w-[560px] text-[17px] leading-[28px] text-[#525250] sm:text-[18px] sm:leading-[29px]">
              Always interested in creative collaborations, meaningful projects,
              and interesting problems to solve.
            </p>
          </div>

          <div className="flex flex-col gap-2 lg:col-span-4">
            {contactLinks.map((link) => {
              const external = link.href.startsWith("http");
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="group flex items-center justify-between border-b border-[#d5d4ce] py-2 font-mono text-[12px] uppercase leading-[18px] tracking-[0.6px] text-[#171717] transition-colors hover:border-[#171717]"
                >
                  <span>{link.label}</span>
                  <img
                    src="/figma/icon-arrow-contact.svg"
                    alt=""
                    width={15}
                    height={15}
                    className="h-[15px] w-[15px] shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              );
            })}
          </div>
        </div>

        <footer className="flex flex-col justify-between gap-4 pt-8 font-mono text-[12px] leading-[18px] tracking-[0.4px] text-[#525250] sm:flex-row sm:items-center">
          <p>Designed and built with curiosity.</p>
          <p>© 2026 CHHUN PICHPISAL</p>
        </footer>
      </section>
    </main>
  );
}
