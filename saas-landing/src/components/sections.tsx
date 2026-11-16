import { site } from "@/lib/site";
import { Button } from "./button";
import { Arrow, Check, LogoMark } from "./icons";

/* ---------------- Spotlights (zig-zag features) ---------------- */
export function Spotlights() {
  return (
    <section id="features" className="scroll-mt-24 py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-3xl">
          <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] md:text-6xl">
            Less admin.
            <br />
            <span className="text-sage">More of the work you were hired to do.</span>
          </h2>
        </div>

        <div className="mt-20 space-y-24 md:space-y-32">
          {site.spotlights.map((s, i) => (
            <article key={s.title} className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16">
              <div className={`min-w-0 ${i % 2 === 1 ? "md:order-2" : ""}`}>
                <p className="flex items-center gap-3 text-sm font-semibold text-forest-2">
                  <span className="font-display text-2xl text-ink/25">0{i + 1}</span>
                  {s.eyebrow}
                </p>
                <h3 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight md:text-4xl">{s.title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-sage">{s.body}</p>
                <ul className="mt-6 space-y-2.5">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-3 font-medium">
                      <span className="flex h-5 w-5 items-center justify-center rounded-md bg-lime">
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
              <SpotlightVisual kind={s.visual} />
            </article>
          ))}
        </div>

        <div className="mt-28 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {site.extras.map((e) => (
            <div key={e.title} className="bg-cream p-6">
              <p className="font-display text-lg font-bold">{e.title}</p>
              <p className="mt-1 text-sm text-sage">{e.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SpotlightVisual({ kind }: { kind: "rules" | "checkin" | "report" }) {
  const frame = "relative min-w-0 rounded-[32px] p-5 sm:p-10";

  if (kind === "rules") {
    const rules: [string, string, boolean][] = [
      ["Invoice is overdue", "Send a friendly reminder", true],
      ["Task moves to Review", "Notify the reviewer", true],
      ["New hire starts", "Create onboarding checklist", false],
    ];
    return (
      <div className={`${frame} bg-lilac`}>
        <div className="space-y-3">
          {rules.map(([trigger, action, on]) => (
            <div key={trigger} className="flex items-center justify-between gap-4 rounded-2xl bg-cream p-4 shadow-sm">
              <div className="min-w-0 text-sm">
                <p className="font-semibold">{trigger}</p>
                <p className="text-sage">→ {action}</p>
              </div>
              <span className={`relative h-6 w-11 shrink-0 rounded-full ${on ? "bg-forest" : "bg-line"}`} aria-hidden>
                <span className={`absolute top-1 h-4 w-4 rounded-full ${on ? "left-6 bg-lime" : "left-1 bg-cream"}`} />
              </span>
            </div>
          ))}
        </div>
        <p className="mt-5 text-center text-sm font-medium text-ink/70">+ Add a rule</p>
      </div>
    );
  }

  if (kind === "checkin") {
    return (
      <div className={`${frame} bg-forest text-cream`}>
        <div className="space-y-3">
          <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-white/10 p-4 text-sm">
            <p className="text-xs font-semibold text-lime">{site.name} · 9:00</p>
            <p className="mt-1">Morning Sam! What are you focusing on today?</p>
          </div>
          <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-lime p-4 text-sm text-ink">
            Finishing the checkout redesign, then reviewing Ana&apos;s pull request.
          </div>
          <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-white/10 p-4 text-sm">
            <p>Anything blocking you?</p>
          </div>
          <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-lime p-4 text-sm text-ink">
            Waiting on final copy from marketing.
          </div>
          <div className="flex items-center gap-2 pt-2 text-xs text-cream/60">
            <span className="h-2 w-2 rounded-full bg-[#f2b8a0]" /> Blocker flagged and shared with marketing
          </div>
        </div>
      </div>
    );
  }

  const bars = [38, 62, 45, 80, 55, 92, 70];
  return (
    <div className={`${frame} bg-cream-2`}>
      <div className="rounded-2xl bg-cream p-5 shadow-sm">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm text-sage">Time saved this month</p>
            <p className="font-display text-4xl font-extrabold">186 hrs</p>
          </div>
          <span className="rounded-lg bg-lime px-2 py-1 text-xs font-bold">+24%</span>
        </div>
        <div className="mt-6 flex h-36 items-end gap-2.5">
          {bars.map((b, i) => (
            <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
              <div className={`w-full rounded-t-lg ${i === 5 ? "bg-forest" : "bg-lilac"}`} style={{ height: `${b}%` }} />
              <span className="text-[10px] text-sage">{"MTWTFSS"[i]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- How it works + stats ---------------- */
export function Process() {
  return (
    <section id="how" className="scroll-mt-24 bg-ink py-24 text-cream md:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16 px-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="text-sm font-semibold text-lime">How it works</p>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] md:text-6xl">
            Three steps.
            <br />
            About ten minutes.
          </h2>
          <Button href="#pricing" variant="lime" className="mt-10">
            Start building <Arrow className="h-4 w-4" />
          </Button>
        </div>

        <ol className="divide-y divide-white/10 border-y border-white/10">
          {site.steps.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-5 py-10 md:grid-cols-[4rem_1fr] md:gap-6">
              <span className="font-display text-6xl font-extrabold leading-none text-lime/90 md:text-7xl">{i + 1}</span>
              <div>
                <h3 className="font-display text-2xl font-bold">{s.title}</h3>
                <p className="mt-2 max-w-md text-cream/60">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mx-auto mt-24 grid max-w-6xl grid-cols-1 gap-8 px-5 md:grid-cols-3">
        {site.stats.map((s) => (
          <div key={s.label} className="border-l-2 border-lime pl-6">
            <p className="font-display text-5xl font-extrabold tracking-tight md:text-[2.75rem] lg:text-6xl">{s.value}</p>
            <p className="mt-2 text-cream/60">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Testimonials ---------------- */
export function Testimonials() {
  const [first, ...rest] = site.testimonials;
  const initials = (n: string) => n.split(" ").map((p) => p[0]).join("");

  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 px-5 lg:grid-cols-[1.4fr_1fr]">
        <figure className="flex flex-col justify-between rounded-[32px] bg-lime p-8 md:p-12">
          <blockquote className="font-display text-2xl font-bold leading-snug tracking-tight sm:text-3xl md:text-4xl">
            &ldquo;{first.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-10 flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest font-bold text-lime">{initials(first.name)}</span>
            <span>
              <span className="block font-semibold">{first.name}</span>
              <span className="block text-sm text-ink/70">{first.role}</span>
            </span>
          </figcaption>
        </figure>

        <div className="grid gap-5">
          {rest.map((t) => (
            <figure key={t.name} className="rounded-[32px] border border-line p-8">
              <blockquote className="text-lg leading-relaxed">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-lilac text-sm font-bold">{initials(t.name)}</span>
                <span>
                  <span className="block text-sm font-semibold">{t.name}</span>
                  <span className="block text-sm text-sage">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-5">
        <h2 className="text-center font-display text-4xl font-extrabold tracking-[-0.03em] md:text-5xl">Good questions</h2>
        <div className="mt-12 space-y-3">
          {site.faq.map((item) => (
            <details key={item.q} className="group rounded-2xl bg-cream-2 px-6 open:bg-lilac-soft">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-semibold [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="relative h-4 w-4 shrink-0" aria-hidden>
                  <span className="absolute left-0 top-1/2 h-0.5 w-4 -translate-y-1/2 bg-ink" />
                  <span className="absolute left-1/2 top-0 h-4 w-0.5 -translate-x-1/2 bg-ink transition group-open:rotate-90 group-open:opacity-0" />
                </span>
              </summary>
              <p className="pb-6 leading-relaxed text-sage">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Final CTA ---------------- */
export function Cta() {
  return (
    <section className="px-5 pb-24">
      {/* Centered on phones & tablets, two columns from 1024px up */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 rounded-[40px] bg-lilac px-6 py-12 text-center sm:px-10 md:py-16 lg:grid-cols-[1.4fr_1fr] lg:gap-10 lg:p-14 lg:text-left">
        <h2 className="mx-auto max-w-xl text-balance font-display text-4xl font-extrabold leading-[1] tracking-[-0.03em] sm:text-5xl lg:mx-0 lg:max-w-none lg:text-6xl">
          Your first automation is on us.
        </h2>
        <div>
          <p className="mx-auto max-w-md text-pretty text-lg text-ink/75 lg:mx-0">Free forever on the Solo plan. Upgrade only when your team is ready.</p>
          <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
            <Button href="#pricing">Create free account</Button>
            <Button href="#" variant="ghost">Book a demo</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
export function Footer() {
  return (
    <footer className="overflow-hidden rounded-t-[48px] bg-forest text-cream">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-5 pt-20 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div className="col-span-2 md:col-span-1">
          <LogoMark className="h-9 w-9 text-cream" />
          <p className="mt-5 max-w-xs text-sm text-cream/60">{site.description}</p>
        </div>
        {site.footer.columns.map((col) => (
          <div key={col.title}>
            <p className="text-sm font-semibold text-lime">{col.title}</p>
            <ul className="mt-4 space-y-3">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-cream/70 transition hover:text-cream">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-16 flex max-w-6xl flex-col justify-between gap-3 px-5 text-sm text-cream/50 sm:flex-row">
        <p>© {site.year} {site.name}. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-cream">Privacy</a>
          <a href="#" className="hover:text-cream">Terms</a>
        </div>
      </div>

      <p className="mt-6 select-none text-center font-display text-[22vw] font-extrabold leading-[0.75] tracking-[-0.06em] text-forest-2" aria-hidden>
        {site.name.toLowerCase()}
      </p>
    </footer>
  );
}
