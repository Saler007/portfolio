import Image from "next/image";

const tools = [
  ["Cursor", "/cursor.webp", "Editor"],
  ["VS Code", "/vscode.webp", "Editor"],
  ["ChatGPT", "/chatgpt.webp", "AI"],
  ["Claude", "/claude.webp", "AI"],
  ["Gemini", "/gemini.webp", "AI"],
  ["Perplexity", "/perplexity.webp", "Research"],
  ["Notion", "/notion.webp", "Productivity"],
  ["Slack", "/slack.webp", "Communication"],
  ["Lovable", "/lovable.webp", "Development"],
  ["Windsurf", "/windsurf.webp", "Development"],
  ["PyCharm", "/pycharm.webp", "Editor"],
  ["Hugging Face", "/huggingface.webp", "AI"],
];

export default function Tools() {
  return (
    <main className="min-h-screen bg-[#f4f2ed]">
      <section className="mx-auto max-w-[1280px] px-6 pb-24 pt-14 md:px-12 lg:px-20">
        <header className="border-t border-[#cbc8bf] pt-5">
          <p className="text-[10px] uppercase leading-5 tracking-[0.18em] text-[#77756f]">From ideas to<br />websites / 02</p>
          <h1 className="mt-6 text-[52px] tracking-[-0.055em] md:text-[72px]">Tools I rely on</h1>
          <p className="mt-5 max-w-xl text-[15px] leading-7 text-[#77756f]">A practical toolkit for research, design, development, and shipping.</p>
        </header>
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map(([name, image, category]) => (
            <div key={name} className="flex items-center gap-4 border-t border-[#cbc8bf] pt-4">
              <div className="relative h-12 w-12 flex-none overflow-hidden rounded-md">
                <Image src={image} alt="" fill sizes="48px" className="object-cover" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-[14px] font-medium">{name}</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-[#77756f]">{category}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}