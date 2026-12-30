"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { TypingAnimation } from "@/app/components/ui/typing-animation";

type IconProps = { className?: string };

function Icon({ name, className = "h-5 w-5" }: IconProps & { name: "home" | "projects" | "experience" | "tools" | "about" | "contact" }) {
  const paths: Record<typeof name, ReactNode> = {
    home: <path d="M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-5H9v5H4a1 1 0 0 1-1-1z" />,
    projects: <path d="M4 6h10v8H4zm6 8h10v6H10zm4-10h6v6h-6z" />,
    experience: <><path d="M7 3h10l3 4v14H4V7z" /><path d="M14 3v4h4M8 13h8M8 17h8" /></>,
    tools: <><path d="M14 7a4 4 0 0 1 0 8l6 6-2 2-6-6a4 4 0 1 1 2-10z" /><path d="m13 8 3 3" /></>,
    about: <><circle cx="12" cy="8" r="4" /><path d="M4 20a8 8 0 0 1 16 0" /></>,
    contact: <><path d="M3 7h18v12H3z" /><path d="m3 7 9 7 9-7" /></>,
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

const navItems = [
  { href: "/", label: "Home", icon: "home" as const },
  { href: "/projects", label: "Projects", icon: "projects" as const },
  { href: "/experience", label: "Experience", icon: "experience" as const },
  { href: "/tools", label: "Tools", icon: "tools" as const },
  { href: "/about", label: "About", icon: "about" as const },
  { href: "/contact", label: "Contact", icon: "contact" as const },
];

const socials = [
  ["GitHub", "https://github.com/HexagonDigitalServices"],
  ["LinkedIn", "https://www.linkedin.com/company/hexagondigtial-services/"],
  ["Instagram", "https://www.instagram.com/hexagondigitalservices/"],
];

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-40 flex h-16 items-center justify-between border-b border-zinc-900 bg-zinc-950/90 px-4 backdrop-blur md:hidden">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/Hexagon.png" alt="Chhun Pichpisal" width={40} height={40} className="rounded-full ring-1 ring-zinc-800" priority />
          <div>
            <p className="text-sm font-semibold text-zinc-100">Chhun Pichpisal</p>
            <TypingAnimation className="text-xs text-zinc-400" words={["Design", "Build", "Ship"]} loop />
          </div>
        </Link>
        <button type="button" onClick={() => setOpen(true)} className="rounded-lg p-2 text-zinc-300 hover:bg-zinc-900" aria-label="Open navigation">
          <Icon name="projects" className="h-5 w-5" />
        </button>
      </header>

      <aside className="fixed left-0 top-0 z-50 hidden h-screen w-[260px] flex-col border-r border-zinc-800 bg-zinc-950 px-5 py-8 md:flex">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/Hexagon.png" alt="Chhun Pichpisal" width={48} height={48} className="rounded-full ring-1 ring-zinc-800" priority />
          <div>
            <p className="font-semibold text-zinc-100">Chhun Pichpisal</p>
            <TypingAnimation className="text-xs text-zinc-400" words={["Design", "Build", "Ship"]} loop />
          </div>
        </Link>
        <nav className="mt-8" aria-label="Primary">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${pathname === item.href ? "bg-zinc-800 text-zinc-50" : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100"}`} aria-current={pathname === item.href ? "page" : undefined}>
                  <Icon name={item.icon} className="h-4 w-4" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto">
          <p className="mb-3 text-xs uppercase tracking-widest text-zinc-600">Connect</p>
          <div className="space-y-2">
            {socials.map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="block text-sm text-zinc-400 transition hover:text-zinc-100">{label}</a>
            ))}
          </div>
        </div>
      </aside>

      {open && (
        <div className="fixed inset-0 z-[70] md:hidden">
          <button type="button" className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} aria-label="Close navigation" />
          <aside className="absolute right-0 top-0 h-full w-[320px] border-l border-zinc-800 bg-zinc-950 p-6">
            <div className="mb-8 flex items-center justify-between">
              <p className="font-semibold text-zinc-100">Navigation</p>
              <button type="button" onClick={() => setOpen(false)} className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-900" aria-label="Close navigation">×</button>
            </div>
            <nav aria-label="Mobile">
              <ul className="space-y-1">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} onClick={() => setOpen(false)} className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm ${pathname === item.href ? "bg-zinc-800 text-zinc-50" : "text-zinc-300"}`}>
                      <Icon name={item.icon} />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
