import ContactForm from "@/app/components/ContactForm";

export const metadata = {
  title: "Contact",
  description:
    "Get in touch with room. about design, development, and engineering collaborations.",
};

const contactLinks = [
  {
    label: "EMAIL",
    value: "pisalkhun1@gmail.com",
    href: "mailto:pisalkhun1@gmail.com",
  },
  {
    label: "GITHUB",
    value: "Saler007",
    href: "https://github.com/Saler007",
  },
  {
    label: "LINKEDIN",
    value: "Chhun Pichpisal",
    href: "https://www.linkedin.com/in/chhun-pichpisal/",
  },
  {
    label: "INSTAGRAM",
    value: "@chhun.pichpisal",
    href: "https://www.instagram.com/chhun.pichpisal/",
  },
];

export default function Contact() {
  return (
    <main className="min-h-screen bg-[#f7f6f2] text-[#171717]">
      <section className="mx-auto w-full max-w-[1440px] px-6 py-20 md:px-12 lg:py-24">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-8 lg:col-span-5">
            <div className="flex flex-col gap-4">
              <p className="font-mono text-[12px] uppercase tracking-[1.2px] text-[#525250]">
                [ 05 — CONTACT ]
              </p>
              <h1 className="font-display text-[40px] font-bold leading-[1.05] tracking-[-1.2px] text-[#171717] md:text-[52px]">
                Have an idea?
                <br />
                Let&apos;s make it real.
              </h1>
              <p className="text-[16px] leading-[26px] text-[#525250]">
                Always interested in creative collaborations, meaningful
                projects, and interesting problems to solve.
              </p>
            </div>

            <div className="border-t border-[#d5d4ce]">
              {contactLinks.map((link) => {
                const external = link.href.startsWith("http");
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="group flex items-center justify-between border-b border-[#d5d4ce] py-4 transition-colors hover:border-[#171717]"
                  >
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.8px] text-[#525250]">
                        {link.label}
                      </p>
                      <p className="mt-1 text-[15px] text-[#171717]">
                        {link.value}
                      </p>
                    </div>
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

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
