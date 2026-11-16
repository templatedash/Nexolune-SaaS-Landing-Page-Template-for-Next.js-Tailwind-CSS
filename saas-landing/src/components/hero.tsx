import { site } from "@/lib/site";
import { Check, Clock, Filter, Mail } from "./icons";

export function Hero() {
  const h = site.hero;
  return (
    <section className="relative overflow-hidden rounded-b-[48px] bg-forest text-cream">
      <div className="bg-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden />
      <div className="absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-lime/10 blur-3xl" aria-hidden />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-5 pb-20 pt-36 lg:grid-cols-[1.1fr_1fr] lg:pb-28 lg:pt-44">
        {/* Copy — centered on phones & tablets, left-aligned from 1024px */}
        <div className="min-w-0 text-center lg:text-left">
          <p className="inline-flex items-center gap-2.5 text-sm font-medium text-lime">
            <span className="h-2 w-2 animate-pulse-dot rounded-full bg-lime" />
            {h.kicker}
          </p>
          <h1 className="mt-6 font-display text-[clamp(2.75rem,7vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
            {h.title[0]}
            <br />
            <span className="text-lime">{h.title[1]}</span>
          </h1>
          <p className="mx-auto mt-7 max-w-lg text-pretty text-lg leading-relaxed text-cream/70 lg:mx-0">{h.subtitle}</p>

          <form className="mx-auto mt-9 flex max-w-md flex-col gap-2 rounded-2xl bg-white/5 p-2 ring-1 ring-white/15 sm:flex-row lg:mx-0" action="#">
            <label htmlFor="hero-email" className="sr-only">Email address</label>
            <input
              id="hero-email"
              type="email"
              required
              placeholder={h.inputPlaceholder}
              className="min-w-0 flex-1 rounded-xl bg-transparent px-4 py-3 text-cream placeholder:text-cream/40 focus:outline-none"
            />
            <button type="submit" className="rounded-xl bg-lime px-5 py-3 text-sm font-semibold text-ink transition hover:bg-[#d6f78a]">
              {h.cta}
            </button>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm text-cream/60 lg:justify-start">
            <div className="flex -space-x-2">
              {["bg-lilac", "bg-lime", "bg-cream", "bg-[#f2b8a0]"].map((c, i) => (
                <span key={c} className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-forest text-[11px] font-bold text-ink ${c}`}>
                  {["AK", "JM", "SR", "TL"][i]}
                </span>
              ))}
            </div>
            {h.proof}
          </div>
        </div>

        {/* Visual: an automation "recipe" drawn with HTML/CSS */}
        <FlowVisual />
      </div>

      {/* Logo row */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-8 xl:flex-row xl:justify-between">
          <span className="shrink-0 text-xs uppercase tracking-[0.2em] text-cream/40">Teams running on {site.name}</span>
          <ul className="grid w-full grid-cols-2 gap-x-8 gap-y-4 text-center sm:grid-cols-3 lg:grid-cols-6 xl:w-auto xl:gap-x-12">
            {site.logos.map((name) => (
              <li key={name} className="font-display text-xl font-bold tracking-tight text-cream/45">{name}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function FlowVisual() {
  const nodes = [
    { label: "When", title: "A form is submitted", icon: Mail, tone: "bg-lilac text-ink" },
    { label: "If", title: "Budget is over $5,000", icon: Filter, tone: "bg-cream text-ink" },
    { label: "Then", title: "Assign to sales & reply", icon: Check, tone: "bg-lime text-ink" },
  ];

  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm sm:p-7">
        <div className="mb-6 flex items-center justify-between">
          <p className="font-display text-lg font-bold">New lead routing</p>
          <span className="flex items-center gap-1.5 rounded-full bg-lime/15 px-3 py-1 text-xs font-medium text-lime">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" /> Active
          </span>
        </div>

        <ol className="relative space-y-4">
          <span className="absolute bottom-8 left-[27px] top-8 w-px border-l-2 border-dotted border-white/20" aria-hidden />
          {nodes.map((n) => (
            <li key={n.label} className="relative flex items-center gap-4 rounded-2xl bg-forest-2/70 p-3 ring-1 ring-white/10">
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${n.tone}`}>
                <n.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-cream/45">{n.label}</p>
                <p className="font-medium">{n.title}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-2xl bg-ink/40 p-4">
            <p className="text-cream/50">Runs this week</p>
            <p className="mt-1 font-display text-3xl font-bold">1,284</p>
          </div>
          <div className="rounded-2xl bg-ink/40 p-4">
            <p className="text-cream/50">Hours saved</p>
            <p className="mt-1 font-display text-3xl font-bold text-lime">42.5</p>
          </div>
        </div>
      </div>

      {/* floating toast */}
      <div className="absolute -bottom-12 right-2 hidden xl:-right-4 animate-drift items-center gap-3 rounded-2xl bg-cream px-4 py-3 text-ink shadow-2xl [--r:2deg] sm:flex">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest text-lime">
          <Clock className="h-5 w-5" />
        </span>
        <div>
          <p className="text-sm font-semibold">Reply sent in 4 sec</p>
          <p className="text-xs text-sage">to Quillmoor · just now</p>
        </div>
      </div>
    </div>
  );
}
