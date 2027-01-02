import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <main className="min-h-screen bg-[#f7f6f2] text-[#171717]">
      <div className="mx-auto w-full max-w-[1440px] px-6 pb-24 pt-12 md:px-12 lg:pt-16">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.6px] text-[#525250] transition-colors hover:text-[#171717]"
        >
          <span>←</span>
          <span>Back to projects</span>
        </Link>

        <header className="mt-8 border-b border-[#d5d4ce] pb-12">
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[12px] uppercase tracking-[0.8px] text-[#525250]">
            <span>{project.category}</span>
            <span className="border border-[#d5d4ce] bg-[#f2f1ec] px-2.5 py-1 text-[#4a5d46]">
              {project.status === "active" ? "ACTIVE" : "ARCHIVED"} /{" "}
              {project.year}
            </span>
          </div>

          <h1 className="mt-6 font-display text-[40px] font-bold leading-[1.05] tracking-[-1.2px] text-[#171717] sm:text-[52px] lg:text-[60px]">
            {project.title}
          </h1>

          <p className="mt-6 max-w-3xl text-[17px] leading-[28px] text-[#525250] sm:text-[18px] sm:leading-[29px]">
            {project.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="inline-flex items-center gap-2 border border-[#171717] bg-[#171717] px-6 py-3 font-mono text-[12px] uppercase tracking-[0.6px] text-white transition-colors hover:bg-[#252525]"
              >
                <span>{link.label}</span>
                <img
                  src="/figma/icon-arrow-light.svg"
                  alt=""
                  width={15}
                  height={15}
                  className="h-[15px] w-[15px] shrink-0"
                />
              </a>
            ))}
            <Link
              href="/contact"
              className="inline-flex items-center justify-center border border-[#d5d4ce] bg-[#f7f6f2] px-6 py-3 font-mono text-[12px] uppercase tracking-[0.6px] text-[#171717] transition-colors hover:border-[#171717]"
            >
              Discuss a similar project
            </Link>
          </div>
        </header>

        <figure className="mt-12 border-b border-[#d5d4ce] pb-12">
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#d5d4ce] bg-[#e8e7e2]">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover"
              priority
            />
          </div>
        </figure>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="flex flex-col gap-12 lg:col-span-8">
            <section>
              <p className="font-mono text-[12px] uppercase tracking-[1.2px] text-[#525250]">
                [ OVERVIEW ]
              </p>
              <p className="mt-4 max-w-2xl text-[16px] leading-[27px] text-[#252525]">
                {project.overview}
              </p>
            </section>

            <section>
              <p className="font-mono text-[12px] uppercase tracking-[1.2px] text-[#525250]">
                [ KEY FEATURES ]
              </p>
              <div className="mt-6 grid grid-cols-1 border-l border-t border-[#d5d4ce] sm:grid-cols-2">
                {project.features.map((feature, index) => (
                  <div
                    key={feature}
                    className="border-b border-r border-[#d5d4ce] bg-[#f7f6f2] p-6"
                  >
                    <p className="font-mono text-[12px] text-[#4a5d46]">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <p className="mt-3 text-[15px] leading-[24px] text-[#252525]">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <p className="font-mono text-[12px] uppercase tracking-[1.2px] text-[#525250]">
                [ WHAT I LEARNED ]
              </p>
              <div className="mt-6 border-t border-[#d5d4ce]">
                {project.learnings.map((learning, index) => (
                  <div
                    key={learning}
                    className="flex items-baseline gap-6 border-b border-[#d5d4ce] py-5"
                  >
                    <span className="font-mono text-[12px] text-[#4a5d46]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[15px] leading-[24px] text-[#252525]">
                      {learning}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="flex flex-col gap-8 lg:col-span-4">
            <section className="border border-[#d5d4ce] bg-[#f2f1ec] p-6">
              <p className="font-mono text-[12px] uppercase tracking-[1.2px] text-[#525250]">
                [ PROJECT INFO ]
              </p>
              <dl className="mt-6 divide-y divide-[#d5d4ce]">
                <div className="py-3">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.8px] text-[#525250]">
                    Role
                  </dt>
                  <dd className="mt-1 text-[14px] text-[#171717]">
                    {project.role}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.8px] text-[#525250]">
                    Timeline
                  </dt>
                  <dd className="mt-1 text-[14px] text-[#171717]">
                    {project.timeline}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.8px] text-[#525250]">
                    Year
                  </dt>
                  <dd className="mt-1 font-mono text-[14px] text-[#171717]">
                    {project.year}
                  </dd>
                </div>
              </dl>
            </section>

            <section className="border border-[#d5d4ce] bg-[#f2f1ec] p-6">
              <p className="font-mono text-[12px] uppercase tracking-[1.2px] text-[#525250]">
                [ STACK &amp; TOOLS ]
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-[#d5d4ce] bg-[#f7f6f2] px-2.5 py-1 font-mono text-[12px] text-[#252525]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}
