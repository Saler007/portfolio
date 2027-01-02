"use client";

export default function ContactForm() {
  return (
    <form
      action="mailto:pisalkhun1@gmail.com"
      method="post"
      encType="text/plain"
      className="flex flex-col gap-6 border border-[#d5d4ce] bg-[#f2f1ec] p-6 md:p-8"
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <label className="flex flex-col gap-2 font-mono text-[12px] uppercase tracking-[0.6px] text-[#525250]">
          Name
          <input
            name="name"
            required
            autoComplete="name"
            placeholder="Your name"
            className="w-full border border-[#d5d4ce] bg-[#f7f6f2] px-4 py-3 font-sans text-[15px] normal-case tracking-normal text-[#171717] outline-none transition-colors placeholder:text-[#525250]/60 focus:border-[#171717]"
          />
        </label>

        <label className="flex flex-col gap-2 font-mono text-[12px] uppercase tracking-[0.6px] text-[#525250]">
          Email
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className="w-full border border-[#d5d4ce] bg-[#f7f6f2] px-4 py-3 font-sans text-[15px] normal-case tracking-normal text-[#171717] outline-none transition-colors placeholder:text-[#525250]/60 focus:border-[#171717]"
          />
        </label>
      </div>

      <label className="flex flex-col gap-2 font-mono text-[12px] uppercase tracking-[0.6px] text-[#525250]">
        Message
        <textarea
          name="message"
          rows={5}
          required
          placeholder="Tell me about your project..."
          className="w-full resize-none border border-[#d5d4ce] bg-[#f7f6f2] px-4 py-3 font-sans text-[15px] normal-case tracking-normal text-[#171717] outline-none transition-colors placeholder:text-[#525250]/60 focus:border-[#171717]"
        />
      </label>

      <div className="pt-2">
        <button
          type="submit"
          className="group inline-flex w-full items-center justify-center gap-2 border border-[#171717] bg-[#171717] px-6 py-4 font-mono text-[12px] uppercase tracking-[0.6px] text-white transition-colors hover:bg-[#252525] md:w-auto"
        >
          <span>SEND MESSAGE</span>
          <img
            src="/figma/icon-arrow-light.svg"
            alt=""
            width={15}
            height={15}
            className="h-[15px] w-[15px] shrink-0 transition-transform group-hover:translate-x-1"
          />
        </button>
      </div>
    </form>
  );
}
