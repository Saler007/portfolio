export default function Contact() {
  return (
    <main className="min-h-screen bg-[#f4f2ed]">
      <section className="mx-auto max-w-[1280px] px-6 pb-24 pt-14 md:px-12 lg:px-20">
        <header className="border-t border-[#cbc8bf] pt-5">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#77756f]">Contact / 03</p>
          <h1 className="mt-6 text-[52px] leading-[1.02] tracking-[-0.055em] md:text-[72px]">Have an idea?<br />Let&apos;s make it real.</h1>
        </header>

        <div className="mt-14 grid gap-12 md:grid-cols-[0.32fr_0.68fr]">
          <div className="space-y-6">
          <a href="mailto:hello@example.com" className="block border-t border-[#cbc8bf] pt-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.14em] text-[#77756f]">Email</p>
              <p className="mt-2 text-[14px]">hello@example.com</p>
            </div>
          </a>
          <a href="https://github.com/HexagonDigitalServices" target="_blank" rel="noopener noreferrer" className="block border-t border-[#cbc8bf] pt-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.14em] text-[#77756f]">GitHub</p>
              <p className="mt-2 text-[14px]">HexagonDigitalServices</p>
            </div>
          </a>
          </div>

          <form action="mailto:hello@example.com" method="post" encType="text/plain" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <label className="text-[11px] uppercase tracking-[0.12em] text-[#77756f]">
                Name
                <input name="name" required className="mt-3 w-full border-b border-[#aaa79f] bg-transparent px-0 py-3 text-[15px] text-[#171717] outline-none focus:border-[#171717]" />
              </label>
              <label className="text-[11px] uppercase tracking-[0.12em] text-[#77756f]">
                Email
                <input name="email" type="email" required className="mt-3 w-full border-b border-[#aaa79f] bg-transparent px-0 py-3 text-[15px] text-[#171717] outline-none focus:border-[#171717]" />
              </label>
            </div>
            <label className="block text-[11px] uppercase tracking-[0.12em] text-[#77756f]">
              Message
              <textarea name="message" rows={5} required className="mt-3 w-full resize-none border-b border-[#aaa79f] bg-transparent px-0 py-3 text-[15px] text-[#171717] outline-none focus:border-[#171717]" />
            </label>
            <button type="submit" className="rounded-[2px] bg-[#171717] px-6 py-3 text-[10px] font-medium uppercase tracking-[0.12em] text-white">
              Send message
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}