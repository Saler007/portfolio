import Link from "next/link";

const footerLinks = [
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/tools", label: "Tools" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const socials = [
  ["GitHub", "https://github.com/HexagonDigitalServices"],
  ["LinkedIn", "https://www.linkedin.com/company/hexagondigtial-services/"],
  ["Instagram", "https://www.instagram.com/hexagondigitalservices/"],
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto max-w-[1280px] px-6 pb-10 pt-20 md:px-12 lg:px-20">
      <div className="border-t border-[#cbc8bf] pt-5">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#77756f]">
              Get in touch / 03
            </p>
            <h2 className="mt-6 text-[40px] leading-[1.05] tracking-[-0.04em] md:text-[64px]">
              Have an idea?
              <br />
              Let’s make it real.
            </h2>
            <Link
              href="/contact"
              className="mt-8 inline-block text-sm uppercase tracking-[0.14em] underline underline-offset-8"
            >
              Start a conversation ↗
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-10 md:justify-items-end md:text-right">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#77756f]">
                Explore
              </p>
              <ul className="mt-5 space-y-3">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#171717] transition hover:text-[#77756f]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#77756f]">
                Connect
              </p>
              <ul className="mt-5 space-y-3">
                {socials.map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#171717] transition hover:text-[#77756f]"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-[#cbc8bf] pt-5 text-[11px] uppercase tracking-[0.14em] text-[#77756f] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Chhun Pichpisal</p>
          <p>Designer / Developer — Based in Cambodia</p>
        </div>
      </div>
    </footer>
  );
}
