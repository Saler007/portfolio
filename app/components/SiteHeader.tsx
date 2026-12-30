"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="mx-auto flex max-w-[1280px] items-center justify-between bg-[#f4f2ed] px-6 py-7 text-[#171717] md:px-12 lg:px-20">
      <Link href="/" className="text-[13px] font-semibold uppercase tracking-[0.08em]">
        Chhun Pichpisal
      </Link>
      <nav className="flex items-center gap-5 text-[11px] uppercase tracking-[0.14em] md:gap-8" aria-label="Primary navigation">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`border-b pb-1 transition ${
              pathname === link.href
                ? "border-[#171717]"
                : "border-transparent hover:border-[#171717]"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
