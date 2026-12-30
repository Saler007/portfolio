import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const projects = [
    {
      title: "Fuelcontrol",
      category: "Web Application / Industrial Technology",
      year: "2025",
      description: "A VIN-based fuel filling management system connecting vehicle identification, filling programs, and operational workflows.",
      image: "/lms.jpg",
      wide: true,
    },
    {
      title: "Atlas Studio",
      category: "Software / Robotics",
      year: "2025",
      description: "A connected control interface for monitoring and operating advanced automation systems.",
      image: "/task.jpg",
    },
    {
      title: "Atelier Home",
      category: "Full-Stack Development",
      year: "2024",
      description: "A refined digital storefront for curated furniture and considered living.",
      image: "/invoice.jpg",
    },
  ];

  return (
    <main className="overflow-hidden bg-[#f4f2ed]">
      <section className="mx-auto grid min-h-[660px] max-w-[1280px] grid-cols-1 items-center px-6 pb-16 pt-12 md:px-12 lg:grid-cols-[1.08fr_0.92fr] lg:px-20">
        <div className="relative z-10">
          <p className="mb-7 text-[10px] uppercase leading-5 tracking-[0.18em] text-[#77756f]">
            Designer / Developer<br />Based in Cambodia
          </p>
          <h1 className="max-w-[760px] text-[52px] font-medium leading-[0.96] tracking-[-0.055em] text-[#171717] sm:text-[66px] lg:text-[76px] xl:text-[86px]">
            I design ideas.<br />
            <span>I build <em className="font-serif font-normal">possibilities.</em></span>
          </h1>
          <p className="mt-7 max-w-[520px] text-[15px] leading-7 text-[#77756f]">
            Transforming imagination into clear, functional, and scalable digital experiences.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects" className="rounded-[2px] bg-[#171717] px-5 py-3 text-[10px] font-medium uppercase tracking-[0.12em] text-white">
              Explore projects
            </Link>
            <Link href="/contact" className="rounded-[2px] border border-[#171717] px-5 py-3 text-[10px] font-medium uppercase tracking-[0.12em]">
              Let&apos;s talk
            </Link>
          </div>
        </div>
        <div className="relative mt-12 h-[420px] lg:mt-0 lg:h-[520px]">
          <div className="absolute right-0 top-0 h-[88%] w-[78%] overflow-hidden bg-[#d9d7d1]">
            <Image src="/lms.jpg" alt="Digital workspace" fill sizes="(max-width: 1024px) 80vw, 40vw" className="object-cover" priority />
          </div>
          <div className="absolute bottom-0 left-0 h-28 w-28 border border-[#b8b5ac] md:h-36 md:w-36" />
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] border-t border-[#cbc8bf] px-6 py-16 md:px-12 lg:px-20">
        <div className="grid gap-10 md:grid-cols-[0.32fr_0.68fr]">
          <p className="text-[10px] uppercase leading-5 tracking-[0.18em] text-[#77756f]">A little about<br />myself / 01</p>
          <div>
            <h2 className="max-w-3xl text-[32px] leading-[1.12] tracking-[-0.04em] md:text-[48px]">
              I turn complex problems into clear, thoughtful digital experiences.
            </h2>
            <p className="mt-6 max-w-2xl text-[15px] leading-7 text-[#77756f]">
              I&apos;m a product-minded developer with a focus on interface design, practical systems, and reliable products from first idea to final delivery.
            </p>
          </div>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {[
            ["01", "Visual Identity", "Building distinct systems, color, type, and structure."],
            ["02", "Product Design", "Turning user needs into clear and useful workflows."],
            ["03", "Development", "Creating responsive, accessible, and maintainable products."],
          ].map(([number, title, text]) => (
            <article key={number} className="border-t border-[#cbc8bf] pt-5">
              <p className="text-[10px] text-[#77756f]">{number}</p>
              <h3 className="mt-5 text-lg font-medium">{title}</h3>
              <p className="mt-3 max-w-xs text-[13px] leading-6 text-[#77756f]">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-6 pb-20 md:px-12 lg:px-20">
        <div className="mb-8 flex items-end justify-between border-t border-[#cbc8bf] pt-5">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#77756f]">Selected work</p>
            <h2 className="mt-2 text-[38px] tracking-[-0.04em]">Projects</h2>
          </div>
          <Link href="/projects" className="text-[10px] uppercase tracking-[0.14em] underline underline-offset-4">View all</Link>
        </div>

        <article className="grid border-t border-[#cbc8bf] pt-5 md:grid-cols-[1.55fr_0.45fr]">
          <div className="relative aspect-[16/9] overflow-hidden bg-[#dedbd4] md:mr-8">
            <Image src={projects[0].image} alt={projects[0].title} fill sizes="70vw" className="object-cover" priority />
          </div>
          <div className="flex flex-col justify-between py-6 md:py-0">
            <div>
              <p className="text-[11px] uppercase leading-5 tracking-[0.16em] text-[#77756f]">{projects[0].category}</p>
              <p className="mt-2 text-[11px] text-[#77756f]">{projects[0].year}</p>
              <h3 className="mt-8 text-4xl font-medium uppercase tracking-[-0.04em]">{projects[0].title}</h3>
              <p className="mt-5 max-w-sm leading-7 text-[#77756f]">{projects[0].description}</p>
            </div>
            <Link href="/projects" className="mt-8 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em]">
              View project <span className="text-lg">↗</span>
            </Link>
          </div>
        </article>

        <div className="mt-12 grid gap-12 md:grid-cols-2">
          {projects.slice(1).map((project) => (
            <article key={project.title}>
              <div className="relative aspect-[4/3] overflow-hidden bg-[#dedbd4]">
                <Image src={project.image} alt={project.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              </div>
              <div className="mt-4 flex items-start justify-between border-t border-[#cbc8bf] pt-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#77756f]">{project.category}</p>
                  <h3 className="mt-3 text-2xl font-medium tracking-[-0.03em]">{project.title}</h3>
                </div>
                <p className="text-[11px] text-[#77756f]">{project.year}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20 border-t border-[#cbc8bf] pt-5">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#77756f]">More case studies</p>
          <h2 className="mt-3 text-[38px] tracking-[-0.04em]">Outstanding projects</h2>
        </div>
        <div className="mt-8 grid gap-12 md:grid-cols-2">
          {[
            ["Robot Control System", "Design / Robotics", "2025", "/task.jpg"],
            ["E-Commerce Platform", "Full-Stack Development", "2024", "/invoice.jpg"],
          ].map(([title, category, year, image]) => (
            <article key={title}>
              <div className="relative aspect-[4/3] overflow-hidden bg-[#dedbd4]">
                <Image src={image} alt={title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              </div>
              <div className="mt-4 flex justify-between border-t border-[#cbc8bf] pt-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#77756f]">{category}</p>
                  <h3 className="mt-3 text-xl font-medium">{title}</h3>
                </div>
                <p className="text-[10px] text-[#77756f]">{year}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] border-t border-[#cbc8bf] px-6 py-16 md:px-12 lg:px-20">
        <div className="grid gap-10 md:grid-cols-[0.32fr_0.68fr]">
          <p className="text-[10px] uppercase leading-5 tracking-[0.18em] text-[#77756f]">From ideas to<br />websites / 02</p>
          <div>
            <h2 className="text-[32px] leading-[1.12] tracking-[-0.04em] md:text-[48px]">Tools I rely on</h2>
            <p className="mt-4 max-w-xl text-[15px] leading-7 text-[#77756f]">
              A practical toolkit for research, design, development, and shipping.
            </p>
          </div>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ["Cursor", "/cursor.webp"],
            ["VS Code", "/vscode.webp"],
            ["Figma", "/lovable.webp"],
            ["ChatGPT", "/chatgpt.webp"],
          ].map(([name, image]) => (
            <div key={name} className="flex items-center gap-3 border-t border-[#cbc8bf] pt-4">
              <div className="relative h-9 w-9 flex-none overflow-hidden rounded-md">
                <Image src={image} alt="" fill sizes="36px" className="object-cover" />
              </div>
              <p className="text-[13px]">{name}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="mx-auto max-w-[1280px] border-t border-[#cbc8bf] px-6 py-12 md:px-12 lg:px-20">
        <div className="grid gap-10 md:grid-cols-2">
          <h2 className="text-[40px] leading-[1.05] tracking-[-0.04em] md:text-[64px]">Have an idea?<br />Let&apos;s make it real.</h2>
          <div className="md:text-right">
            <Link href="/contact" className="text-sm uppercase tracking-[0.14em] underline underline-offset-8">Get in touch ↗</Link>
            <p className="mt-16 text-xs text-[#77756f]">© 2026 Chhun Pichpisal</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
