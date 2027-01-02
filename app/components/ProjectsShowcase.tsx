"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Project, ProjectDiscipline } from "@/lib/projects";

type FilterValue = "all" | ProjectDiscipline;

const filters: { value: FilterValue; label: string }[] = [
  { value: "all", label: "ALL (05)" },
  { value: "web", label: "WEB & SOFTWARE" },
  { value: "robotics", label: "ROBOTICS & HARDWARE" },
  { value: "design", label: "DESIGN & BRAND" },
];

function ViewProjectLink({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="group/link inline-flex items-center gap-2 pt-1 font-mono text-[12px] uppercase leading-[18px] tracking-[0.6px] text-[#171717] transition-opacity hover:opacity-70"
    >
      <span>VIEW PROJECT</span>
      <img
        src="/figma/icon-arrow-project.svg"
        alt=""
        width={15}
        height={15}
        className="h-[15px] w-[15px] shrink-0 transition-transform group-hover/link:translate-x-1"
      />
    </Link>
  );
}

function ProjectCard({
  project,
  colSpanClass,
  imageHeightClass,
}: {
  project: Project;
  colSpanClass: string;
  imageHeightClass: string;
}) {
  return (
    <article className={`${colSpanClass} flex flex-col gap-4`}>
      <Link
        href={`/projects/${project.slug}`}
        className="group block overflow-hidden border border-[#d5d4ce] bg-[#e8e7e2]"
      >
        <div className={`relative w-full ${imageHeightClass}`}>
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      </Link>

      <div className="flex items-center justify-between pt-1 font-mono text-[12px] leading-[18px] tracking-[0.4px] text-[#525250]">
        <span>{project.category}</span>
        <span>{project.year}</span>
      </div>

      <h3 className="font-display text-[24px] font-medium leading-[30px] tracking-[-0.3px] text-[#171717]">
        <Link
          href={`/projects/${project.slug}`}
          className="transition-opacity hover:opacity-75"
        >
          {project.title}
        </Link>
      </h3>

      <p className="text-[15px] leading-[24px] text-[#525250]">
        {project.description}
      </p>

      <ViewProjectLink href={`/projects/${project.slug}`} />
    </article>
  );
}

export default function ProjectsShowcase({
  projects,
}: {
  projects: Project[];
}) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const visibleProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.discipline === activeFilter);

  const isAll = activeFilter === "all" && visibleProjects.length >= 5;

  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-[1440px] scroll-mt-16 border-b border-[#d5d4ce] px-6 py-20 md:px-12 lg:scroll-mt-0 lg:py-24"
    >
      <header className="flex flex-col gap-6 border-b border-[#d5d4ce] pb-8 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-[12px] uppercase leading-[18px] tracking-[1.2px] text-[#525250]">
            [ 02 — PROJECTS ]
          </p>
          <h2 className="font-display text-[40px] font-bold leading-[44px] tracking-[-1.2px] text-[#171717] md:text-[48px] md:leading-[52px] md:tracking-[-1.4px]">
            Projects
          </h2>
        </div>

        <div
          className="flex flex-wrap items-center gap-1"
          role="group"
          aria-label="Filter projects by discipline"
        >
          {filters.map((filter) => {
            const active = activeFilter === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
                aria-pressed={active}
                className={`border px-[9px] py-[5px] font-mono text-[12px] uppercase leading-[18px] tracking-[0.6px] transition-colors ${
                  active
                    ? "border-[#171717] bg-[#171717] text-white"
                    : "border-[#d5d4ce] bg-[#f7f6f2] text-[#525250] hover:border-[#171717] hover:text-[#171717]"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </header>

      {isAll ? (
        <div className="mt-16 flex flex-col gap-16">
          {/* Row 1: FUELCONTROL (Full-width Asymmetric Feature) */}
          <article className="grid grid-cols-1 items-center gap-8 border-b border-[#d5d4ce] pb-16 lg:grid-cols-12">
            <Link
              href={`/projects/${visibleProjects[0].slug}`}
              className="group block overflow-hidden border border-[#d5d4ce] bg-[#e8e7e2] lg:col-span-8"
            >
              <div className="relative h-[300px] w-full sm:h-[380px] lg:h-[480px]">
                <Image
                  src={visibleProjects[0].image}
                  alt={visibleProjects[0].title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  priority
                />
              </div>
            </Link>

            <div className="flex flex-col gap-6 lg:col-span-4">
              <div className="flex items-start justify-between gap-4 border-b border-[#d5d4ce] pb-2 font-mono text-[12px] leading-[18px] tracking-[0.4px] text-[#525250]">
                <span>{visibleProjects[0].category}</span>
                <span className="shrink-0">{visibleProjects[0].year}</span>
              </div>

              <h3 className="font-display text-[32px] font-bold leading-[38px] tracking-[-0.8px] text-[#171717] xl:text-[36px] xl:leading-[42px]">
                <Link
                  href={`/projects/${visibleProjects[0].slug}`}
                  className="transition-opacity hover:opacity-75"
                >
                  {visibleProjects[0].title}
                </Link>
              </h3>

              <p className="text-[15px] leading-[24px] text-[#525250]">
                {visibleProjects[0].description}
              </p>

              <ViewProjectLink href={`/projects/${visibleProjects[0].slug}`} />
            </div>
          </article>

          {/* Row 2: 7 cols + 5 cols */}
          <div className="grid grid-cols-1 gap-8 border-b border-[#d5d4ce] pb-16 lg:grid-cols-12">
            <ProjectCard
              project={visibleProjects[1]}
              colSpanClass="lg:col-span-7"
              imageHeightClass="h-[280px] sm:h-[340px] lg:h-[400px]"
            />
            <ProjectCard
              project={visibleProjects[2]}
              colSpanClass="lg:col-span-5"
              imageHeightClass="h-[280px] sm:h-[340px] lg:h-[400px]"
            />
          </div>

          {/* Row 3: 5 cols + 7 cols */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <ProjectCard
              project={visibleProjects[3]}
              colSpanClass="lg:col-span-5"
              imageHeightClass="h-[280px] sm:h-[340px] lg:h-[380px]"
            />
            <ProjectCard
              project={visibleProjects[4]}
              colSpanClass="lg:col-span-7"
              imageHeightClass="h-[280px] sm:h-[340px] lg:h-[380px]"
            />
          </div>
        </div>
      ) : (
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              colSpanClass=""
              imageHeightClass="h-[280px] sm:h-[340px] lg:h-[380px]"
            />
          ))}
        </div>
      )}
    </section>
  );
}
