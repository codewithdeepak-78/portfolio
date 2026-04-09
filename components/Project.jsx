const projects = [
  {
    title: "LuxeGlow Skincare",
    category: "Beauty Brand Growth",
    description:
      "Strengthened brand trust with elegant storytelling, landing-page polish, and paid campaign support.",
    primaryMetric: "75% Revenue Growth",
    secondaryMetric: "65% Organic Traffic Growth",
    accent: "from-stone-200 via-stone-300 to-neutral-700",
    panel: "skincare",
  },
  {
    title: "UrbanFit Gym",
    category: "Fitness Campaign",
    description:
      "Increased sign-ups through bold digital creatives, sharper messaging, and high-conversion promo pages.",
    primaryMetric: "88% Revenue Growth",
    secondaryMetric: "75% Organic Traffic Growth",
    accent: "from-slate-700 via-slate-900 to-black",
    panel: "fitness",
  },
  {
    title: "ChronoLux",
    category: "Luxury Product Launch",
    description:
      "Implemented a premium product narrative with stronger visibility and a conversion-focused showcase experience.",
    primaryMetric: "75% Revenue Growth",
    secondaryMetric: "70% Organic Traffic Growth",
    accent: "from-amber-100 via-stone-100 to-neutral-400",
    panel: "watch",
  },
  {
    title: "Aura Interiors",
    category: "Interior Design Studio",
    description:
      "Built a premium scrolling landing experience that improved project inquiries and brand presentation.",
    primaryMetric: "62% More Leads",
    secondaryMetric: "54% Longer Session Time",
    accent: "from-zinc-100 via-stone-200 to-slate-500",
    panel: "interior",
  },
  {
    title: "VoltCart Electronics",
    category: "E-commerce Revamp",
    description:
      "Refined catalog flow, product presentation, and mobile conversion paths for a faster buying journey.",
    primaryMetric: "41% Higher Conversion",
    secondaryMetric: "33% Faster Checkout",
    accent: "from-cyan-200 via-sky-300 to-slate-800",
    panel: "commerce",
  },
];

function ProjectVisual({ panel, accent }) {
  if (panel === "skincare") {
    return (
      <div
        className={`relative h-[15rem] overflow-hidden rounded-[1.45rem] bg-gradient-to-br sm:h-[17rem] ${accent}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.55),transparent_24%),radial-gradient(circle_at_80%_80%,rgba(0,0,0,0.18),transparent_26%)]" />
        <div className="absolute left-8 top-8 h-28 w-20 rounded-sm bg-[#d8d0c5]/90 shadow-[0_20px_40px_rgba(0,0,0,0.18)]" />
        <div className="absolute left-[7.2rem] top-5 h-36 w-16 rounded-sm bg-[#1f1f1b] shadow-[0_25px_45px_rgba(0,0,0,0.28)]" />
        <div className="absolute bottom-8 left-8 h-16 w-12 rounded-t-[1.4rem] rounded-b-md bg-[#55493c] shadow-[0_20px_35px_rgba(0,0,0,0.2)]" />
        <div className="absolute bottom-8 left-24 h-10 w-12 rounded-sm bg-[#3a3129] shadow-[0_20px_35px_rgba(0,0,0,0.2)]" />
        <div className="absolute bottom-8 left-4 h-12 w-12 rounded-full border border-white/20 bg-white/20 blur-[1px]" />
      </div>
    );
  }

  if (panel === "fitness") {
    return (
      <div
        className={`relative h-[15rem] overflow-hidden rounded-[1.45rem] bg-gradient-to-br sm:h-[17rem] ${accent}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(96,165,250,0.28),transparent_18%),linear-gradient(to_top,rgba(0,0,0,0.5),transparent)]" />
        <div className="absolute left-1/2 top-10 h-40 w-20 -translate-x-1/2 rounded-t-[2rem] rounded-b-[1rem] bg-[linear-gradient(180deg,#1f2937,#0f172a)] shadow-[0_28px_55px_rgba(0,0,0,0.4)]" />
        <div className="absolute left-1/2 top-6 h-12 w-12 -translate-x-1/2 rounded-full bg-[#263142]" />
        <div className="absolute left-[20%] top-[45%] h-14 w-14 rounded-full border-[6px] border-zinc-700/80" />
        <div className="absolute right-[20%] top-[45%] h-14 w-14 rounded-full border-[6px] border-zinc-700/80" />
        <div className="absolute left-[24%] top-[52%] h-1 w-16 bg-zinc-600/80" />
        <div className="absolute right-[24%] top-[52%] h-1 w-16 bg-zinc-600/80" />
      </div>
    );
  }

  if (panel === "interior") {
    return (
      <div
        className={`relative h-[15rem] overflow-hidden rounded-[1.45rem] bg-gradient-to-br sm:h-[17rem] ${accent}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.55),transparent_22%),linear-gradient(to_top,rgba(15,23,42,0.34),transparent)]" />
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-[#6b5b52]/60" />
        <div className="absolute left-10 top-9 h-24 w-28 rounded-[1.2rem] bg-[#f4ece2]/90 shadow-[0_18px_40px_rgba(0,0,0,0.16)]" />
        <div className="absolute left-14 top-14 h-14 w-20 rounded-[999px] bg-[#d8c6b6]" />
        <div className="absolute right-10 top-8 h-36 w-20 rounded-[1.3rem] bg-[#a98f7b]/90 shadow-[0_18px_40px_rgba(0,0,0,0.22)]" />
        <div className="absolute right-20 top-20 h-20 w-8 rounded-full bg-[#6d5647]" />
      </div>
    );
  }

  if (panel === "commerce") {
    return (
      <div
        className={`relative h-[15rem] overflow-hidden rounded-[1.45rem] bg-gradient-to-br sm:h-[17rem] ${accent}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.38),transparent_18%),linear-gradient(to_bottom,rgba(15,23,42,0.14),transparent)]" />
        <div className="absolute left-7 top-8 h-28 w-36 rounded-[1.2rem] border border-white/30 bg-[#eaf6ff]/80 shadow-[0_18px_45px_rgba(0,0,0,0.16)]" />
        <div className="absolute left-11 top-12 h-8 w-20 rounded-full bg-cyan-300/70" />
        <div className="absolute left-11 top-24 h-3 w-24 rounded-full bg-slate-300/70" />
        <div className="absolute right-10 top-10 h-32 w-20 rounded-[1.2rem] bg-[#0f172a]/85 shadow-[0_22px_50px_rgba(0,0,0,0.3)]" />
        <div className="absolute right-[4.6rem] top-14 h-14 w-10 rounded-lg bg-cyan-300/65" />
      </div>
    );
  }

  return (
    <div
      className={`relative h-[15rem] overflow-hidden rounded-[1.45rem] bg-gradient-to-br sm:h-[17rem] ${accent}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_35%,rgba(255,255,255,0.6),transparent_24%),linear-gradient(to_bottom,rgba(255,255,255,0.28),transparent_36%)]" />
      <div className="absolute left-1/2 top-[5.3rem] h-24 w-40 -translate-x-1/2 rounded-[999px] bg-[#171717] shadow-[0_30px_50px_rgba(0,0,0,0.28)]" />
      <div className="absolute left-1/2 top-[4.1rem] h-28 w-28 -translate-x-1/2 rounded-full border-[8px] border-[#a97433] bg-[#111827]" />
      <div className="absolute left-1/2 top-[4.9rem] h-12 w-12 -translate-x-1/2 rounded-full border border-[#b98a47]/70" />
      <div className="absolute left-[27%] top-[8.4rem] h-3 w-3 rounded-full bg-[#cba56b]" />
      <div className="absolute right-[27%] top-[8.4rem] h-3 w-3 rounded-full bg-[#cba56b]" />
    </div>
  );
}

export default function Project() {
  return (
    <section
      id="projects"
      className="theme-section relative scroll-mt-24 overflow-hidden px-4 py-14 sm:px-6 sm:py-20 lg:py-24"
    >
      <div className="theme-grid-overlay absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(34,211,238,0.12),transparent_24%),radial-gradient(circle_at_85%_18%,rgba(59,130,246,0.08),transparent_24%),linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:auto,auto,40px_40px,40px_40px]" />
      <div className="theme-vignette absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(5,5,5,0.96)_100%)]" />

      <div className="theme-card relative z-10 mx-auto max-w-7xl overflow-hidden rounded-[1.8rem] border px-4 py-8 shadow-[0_30px_90px_rgba(2,8,23,0.4)] backdrop-blur-xl sm:rounded-[2.2rem] sm:px-8 sm:py-12 lg:px-10 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-10">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="theme-pill inline-flex items-center gap-3 rounded-full border px-4 py-2 backdrop-blur-md">
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.8)]" />
              <span className="theme-text-soft text-xs font-medium uppercase tracking-[0.28em]">
                Projects
              </span>
            </div>

            <h2 className="theme-text-heading mt-5 text-[2rem] font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Scroll and explore every project.
            </h2>
            <p className="theme-text-muted mt-4 text-sm leading-7 sm:text-base">
              Where ideas come to life. From pixel-perfect frontends to robust
              backend systems, swipe through my latest creations. Every card
              holds a story of problem-solving and innovation.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <span className="theme-pill rounded-full border px-4 py-2 text-sm">
                5 projects
              </span>
              <span className="theme-pill rounded-full border px-4 py-2 text-sm">
                Scroll showcase
              </span>
              <span className="theme-pill rounded-full border px-4 py-2 text-sm">
                Premium cards
              </span>
            </div>
          </div>

          <div className="overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex w-max gap-4 pr-2 sm:gap-5">
              {projects.map((project, index) => (
                <article
                  key={project.title}
                  className="theme-card group w-[18.5rem] shrink-0 snap-start rounded-[1.55rem] border p-3 shadow-[0_24px_70px_rgba(2,8,23,0.35)] transition-transform duration-300 hover:-translate-y-1 sm:w-[22rem] sm:rounded-[1.85rem] sm:p-4"
                >
                  <div className="relative">
                    <ProjectVisual panel={project.panel} accent={project.accent} />

                    <div className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/35 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.22em] text-white backdrop-blur-md sm:left-4 sm:top-4">
                      0{index + 1}
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex flex-col gap-2 sm:bottom-4 sm:left-4 sm:right-4">
                      <span className="theme-pill theme-text-soft w-fit rounded-full border px-4 py-2 text-xs font-medium backdrop-blur-md">
                        {project.primaryMetric}
                      </span>
                      <span className="theme-pill theme-text-muted w-fit rounded-full border px-4 py-2 text-xs font-medium backdrop-blur-md">
                        {project.secondaryMetric}
                      </span>
                    </div>
                  </div>

                  <div className="px-1 pb-1 pt-4 sm:px-2 sm:pt-5">
                    <p className="text-sm font-medium uppercase tracking-[0.22em] text-cyan-300">
                      {project.category}
                    </p>
                    <h3 className="theme-text-heading mt-2.5 text-xl font-semibold tracking-tight sm:mt-3 sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="theme-text-muted mt-3 text-sm leading-7">
                      {project.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
