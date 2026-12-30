const experience = [
  { period: "2024 - Present", title: "Full-Stack Developer", company: "Independent", text: "Building responsive web products, design systems, and scalable application features." },
  { period: "2022 - 2024", title: "Frontend Developer", company: "Digital Services", text: "Delivered accessible interfaces and collaborated across design and engineering." },
  { period: "2020 - 2022", title: "Web Developer", company: "Projects & Clients", text: "Created modern websites, dashboards, and commerce experiences from concept to launch." },
];

export default function Experience() {
  return (
    <main className="min-h-screen bg-[#f4f2ed]">
      <section className="mx-auto max-w-[1280px] px-6 pb-24 pt-14 md:px-12 lg:px-20">
        <header className="border-t border-[#cbc8bf] pt-5">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#77756f]">Career</p>
          <h1 className="mt-4 text-[52px] tracking-[-0.055em] md:text-[72px]">Experience</h1>
        </header>
        <div className="mt-12">
          {experience.map((item) => (
            <article key={item.period} className="grid border-t border-[#cbc8bf] py-8 md:grid-cols-[0.32fr_0.68fr]">
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#77756f]">{item.period}</p>
              <div>
                <h2 className="text-2xl font-medium">{item.title}</h2>
                <p className="mt-1 text-[13px] text-[#77756f]">{item.company}</p>
                <p className="mt-5 max-w-2xl text-[15px] leading-7 text-[#77756f]">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}