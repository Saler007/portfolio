import Image from "next/image";

const projects = [
  { title: "Fuelcontrol", category: "Web Application / Industrial Technology", year: "2025", description: "A VIN-based fuel filling management system connecting vehicle identification, filling programs, and operational workflows.", image: "/lms.jpg" },
  { title: "Robot Control System", category: "Software / Robotics", year: "2025", description: "A connected control interface for monitoring and operating advanced automation systems.", image: "/task.jpg" },
  { title: "E-Commerce Platform", category: "Full-Stack Development", year: "2024", description: "A refined digital storefront for curated furniture and considered living.", image: "/invoice.jpg" },
  { title: "Restaurant Ordering", category: "Product Design / Mobile", year: "2024", description: "A polished ordering experience built for speed, clarity, and everyday use.", image: "/food.jpg" },
  { title: "Movie Discovery", category: "Web Application", year: "2023", description: "A responsive media catalog for exploring films and discovering new favorites.", image: "/movie.jpg" },
  { title: "Portfolio Resume", category: "Design / Development", year: "2023", description: "A concise presentation of experience, skills, and selected work.", image: "/resume.jpg" },
];

export default function Projects() {
  return (
    <main className="min-h-screen bg-[#f4f2ed]">
      <section className="mx-auto max-w-[1280px] px-6 pb-24 pt-14 md:px-12 lg:px-20">
        <header className="mb-14 border-t border-[#cbc8bf] pt-5">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#77756f]">Selected work</p>
          <h1 className="mt-4 text-[52px] font-medium tracking-[-0.055em] md:text-[72px]">Projects</h1>
          <p className="mt-5 max-w-xl text-[15px] leading-7 text-[#77756f]">A collection of interfaces and products designed with attention to usability.</p>
        </header>

        <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
          {projects.map((project, index) => (
            <article key={project.title} className={index === 0 ? "md:col-span-2" : ""}>
              <div className={`relative overflow-hidden bg-[#dedbd4] ${index === 0 ? "aspect-[16/8]" : "aspect-[4/3]"}`}>
                <Image src={project.image} alt={project.title} fill sizes={index === 0 ? "100vw" : "(max-width: 768px) 100vw, 50vw"} className="object-cover transition duration-500 hover:scale-[1.02]" />
              </div>
              <div className="mt-4 border-t border-[#cbc8bf] pt-4">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#77756f]">{project.category}</p>
                    <h2 className="mt-3 text-2xl font-medium tracking-[-0.03em]">{project.title}</h2>
                    {index === 0 && <p className="mt-4 max-w-xl text-[14px] leading-7 text-[#77756f]">{project.description}</p>}
                  </div>
                  <p className="text-[10px] text-[#77756f]">{project.year}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}