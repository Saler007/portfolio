import Image from "next/image";

export const metadata = {
  title: "Tools",
  description:
    "The practical toolkit Chhun Pichpisal uses for research, design, development, and shipping.",
};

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
    <main className="flex min-h-screen w-full justify-center bg-zinc-950 px-6 py-12 md:px-12 md:py-20 lg:px-16">
      <div className="w-full">
        <header className="mb-12">
          <h1 className="mb-2 text-4xl font-bold leading-none tracking-tight text-zinc-100 md:text-5xl">
            Tools I rely on
          </h1>
          <p className="text-md text-zinc-400">
            A practical toolkit for research, design, development, and shipping.
          </p>
        </header>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {tools.map(([name, image, category]) => (
            <div
              key={name}
              className="group flex w-full cursor-pointer items-center gap-4 rounded-xl p-4 transition-all duration-300 hover:bg-zinc-900/30"
            >
              <div className="relative h-12 w-12 flex-shrink-0">
                <Image
                  src={image}
                  alt=""
                  width={48}
                  height={48}
                  className="h-full w-full rounded-lg object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-base font-medium text-zinc-100 group-hover:text-zinc-50">
                  {name}
                </p>
                <p className="text-xs text-zinc-500 group-hover:text-zinc-400">
                  {category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
