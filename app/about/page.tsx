export default function About() {
  return (
    <main className="min-h-screen bg-[#f4f2ed]">
      <section className="mx-auto max-w-[1280px] px-6 pb-24 pt-14 md:px-12 lg:px-20">
        <header className="border-t border-[#cbc8bf] pt-5">
          <p className="text-[10px] uppercase leading-5 tracking-[0.18em] text-[#77756f]">A little about<br />myself / 01</p>
          <h1 className="mt-6 max-w-4xl text-[52px] leading-[1.02] tracking-[-0.055em] md:text-[72px]">
            I turn complex problems into clear, thoughtful digital experiences.
          </h1>
        </header>

        <div className="mt-14 grid gap-12 md:grid-cols-[0.32fr_0.68fr]">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#77756f]">Designer / Developer</p>
          <div>
            <p className="max-w-2xl text-[17px] leading-8 text-[#77756f]">
              I&apos;m a product-minded developer with a focus on interface design, practical systems, and reliable products from first idea to final delivery.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {[
            ["01", "Visual Identity", "Building distinct systems, color, type, and structure."],
            ["02", "Product Design", "Turning user needs into clear and useful workflows."],
            ["03", "Development", "Creating responsive, accessible, and maintainable products."],
          ].map(([number, title, text]) => (
            <article key={number} className="border-t border-[#cbc8bf] pt-5">
              <p className="text-[10px] text-[#77756f]">{number}</p>
              <h2 className="mt-5 text-xl font-medium">{title}</h2>
              <p className="mt-3 max-w-xs text-[13px] leading-6 text-[#77756f]">{text}</p>
            </article>
          ))}
        </div>

        <div className="mt-20 grid gap-12 border-t border-[#cbc8bf] pt-5 md:grid-cols-2">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#77756f]">Capabilities</p>
            <h2 className="mt-4 text-[38px] tracking-[-0.04em]">What I do</h2>
          </div>
          <p className="text-[15px] leading-7 text-[#77756f]">
            I develop responsive websites and applications, create reusable interface systems, and collaborate from the first wireframe through production.
          </p>
        </div>
      </section>
    </main>
  );
}