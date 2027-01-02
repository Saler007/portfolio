export const metadata = {
  title: "About",
  description:
    "About room. — independent creative technologist turning ideas into digital and physical systems.",
};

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

const principles = [
  ["Clarity first", "Every screen should make the next step obvious."],
  ["Built to last", "Maintainable code and reusable systems over quick fixes."],
  ["Ship and learn", "Real feedback from real products beats assumptions."],
];

export default function About() {
  return (
    <main className="min-h-screen bg-[#f7f6f2] text-[#171717]">
      <section className="mx-auto w-full max-w-[1440px] border-b border-[#d5d4ce] px-6 py-20 md:px-12 lg:py-24">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <p className="font-mono text-[12px] uppercase tracking-[1.2px] text-[#525250]">
              [ 01 — ABOUT ]
            </p>
            <h1 className="font-display text-[40px] font-bold leading-[1.05] tracking-[-1.2px] text-[#171717] md:text-[52px]">
              A little about
              <br />
              what I do.
            </h1>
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
                <p className="font-mono text-[12px] tracking-[0.4px] text-[#4a5d46]">
                  {item.label}
                </p>
                <h2 className="font-display text-[18px] font-medium leading-[24px] tracking-[-0.1px] text-[#171717]">
                  {item.title}
                </h2>
                <p className="text-[13px] leading-[20px] text-[#525250]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-6 py-20 md:px-12 lg:py-24">
        <p className="font-mono text-[12px] uppercase tracking-[1.2px] text-[#525250]">
          [ PRINCIPLES ]
        </p>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {principles.map(([title, text], index) => (
            <article
              key={title}
              className="flex flex-col gap-3 border-t border-[#171717] pt-6"
            >
              <p className="font-mono text-[12px] text-[#4a5d46]">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="font-display text-[24px] font-medium tracking-[-0.3px] text-[#171717]">
                {title}
              </h2>
              <p className="text-[15px] leading-[24px] text-[#525250]">{text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
