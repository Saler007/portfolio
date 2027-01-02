"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navItems = [
  { href: "/#about", label: "ABOUT", count: "01", boxed: false },
  { href: "/#projects", label: "PROJECTS", count: "05", boxed: true },
  { href: "/#experiments", label: "EXPERIMENTS", count: "06", boxed: true },
  { href: "/#contact", label: "CONTACT", count: "05", boxed: false },
];

const socials = [
  { label: "GitHub", href: "https://github.com/HexagonDigitalServices" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/hexagondigtial-services/",
  },
  { label: "IG", href: "https://www.instagram.com/hexagondigitalservices/" },
];

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col justify-between gap-12 px-6 py-6">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2 border-b border-[#d5d4ce] pb-6">
          <Link
            href="/"
            onClick={onNavigate}
            className="font-display text-[26px] font-bold leading-[42px] tracking-[-0.9px] text-[#171717]"
          >
            CHHUN PICHPISAL
          </Link>
          <p className="font-mono text-[12px] uppercase leading-[18px] tracking-[1.2px] text-[#4a5d46]">
            DESIGN. CODE. BUILD.
          </p>
          <p className="pt-1 text-[13px] leading-[20px] text-[#525250]">
            Independent creative technologist turning ideas into digital and
            physical systems.
          </p>
        </div>

        <nav className="flex flex-col gap-1" aria-label="Primary">
          {navItems.map((item) => {
            const isProjectsRoute =
              item.label === "PROJECTS" && pathname.startsWith("/projects");
            const isAboutRoute =
              item.label === "ABOUT" && pathname === "/about";
            const isContactRoute =
              item.label === "CONTACT" && pathname === "/contact";
            const active = isProjectsRoute || isAboutRoute || isContactRoute;

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={`group flex items-center justify-between p-2 font-mono text-[12px] uppercase leading-[18px] tracking-[0.6px] transition-colors ${
                  active
                    ? "bg-[#e8e7e2] text-[#171717]"
                    : "text-[#525250] hover:bg-[#e8e7e2]/70 hover:text-[#171717]"
                }`}
              >
                <span>{item.label}</span>
                {item.boxed ? (
                  <span className="border border-[#d5d4ce] bg-[#f7f6f2] px-[5px] py-[2px] text-[12px] leading-[18px] tracking-[0.4px] text-[#525250]">
                    {item.count}
                  </span>
                ) : (
                  <span className="text-[12px] leading-[18px] tracking-[0.4px] text-[#525250]">
                    {item.count}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex flex-col gap-4 border-t border-[#d5d4ce] pt-6">
        <div className="flex items-center gap-2">
          <span
            className="h-2 w-2 shrink-0 rounded-full bg-[#4a5d46]"
            aria-hidden="true"
          />
          <p className="font-mono text-[12px] leading-[18px] tracking-[0.4px] text-[#252525]">
            Available for selected projects
          </p>
        </div>

        <Link
          href="/contact"
          onClick={onNavigate}
          className="flex w-full items-center justify-center gap-2 border border-[#171717] bg-[#171717] px-4 py-[9px] font-mono text-[12px] uppercase leading-[18px] tracking-[0.6px] text-white transition-colors hover:bg-[#252525]"
        >
          <img
            src="/figma/icon-start-project.svg"
            alt=""
            width={15}
            height={15}
            className="h-[15px] w-[15px] shrink-0"
          />
          <span>START A PROJECT</span>
        </Link>

        <div className="flex items-center justify-between pt-1">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[12px] leading-[18px] tracking-[0.4px] text-[#525250] transition-colors hover:text-[#171717]"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-40 flex h-16 items-center justify-between border-b border-[#d5d4ce] bg-[#f2f1ec]/95 px-6 backdrop-blur-sm lg:hidden">
        <Link
          href="/"
          className="font-display text-[26px] font-bold tracking-[-0.7px] text-[#171717]"
        >
          room.
        </Link>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="border border-[#d5d4ce] bg-[#f7f6f2] px-3 py-1.5 font-mono text-[12px] uppercase tracking-[0.6px] text-[#171717]"
          aria-label="Open navigation"
          aria-expanded={open}
        >
          MENU
        </button>
      </header>

      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-[260px] overflow-y-auto border-r border-[#d5d4ce] bg-[#f2f1ec] lg:block">
        <SidebarContent />
      </aside>

      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-[#171717]/40"
            onClick={() => setOpen(false)}
            aria-label="Close navigation"
          />
          <aside className="absolute right-0 top-0 h-full w-full max-w-[300px] overflow-y-auto border-l border-[#d5d4ce] bg-[#f2f1ec]">
            <div className="flex items-center justify-between border-b border-[#d5d4ce] px-6 py-4">
              <span className="font-mono text-[12px] uppercase tracking-[1.2px] text-[#525250]">
                [ INDEX ]
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="border border-[#d5d4ce] bg-[#f7f6f2] px-3 py-1 font-mono text-[12px] uppercase tracking-[0.6px] text-[#171717]"
                aria-label="Close navigation"
              >
                CLOSE
              </button>
            </div>
            <SidebarContent onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}
    </>
  );
}
