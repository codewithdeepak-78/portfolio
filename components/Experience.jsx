const experiences = [
  {
    role: "Frontend Developer",
    company: "PixelCraft Technologies",
    location: "New Delhi, India",
    type: "Full-time",
    period: "2024 - Present",
    summary:
      "Working on modern business websites and frontend interfaces with a focus on responsive UI, smoother performance, and polished user journeys.",
  },
  {
    role: "Web Developer Intern",
    company: "BrightEdge Digital Solutions",
    location: "Noida, India",
    type: "Internship",
    period: "2023 - 2024",
    summary:
      "Supported client website development by building UI sections, maintaining clean code, and helping teams ship faster with better structure.",
  },
  {
    role: "Freelance Web Developer",
    company: "Independent Client Projects",
    location: "Remote",
    type: "Freelance",
    period: "2022 - 2023",
    summary:
      "Delivered portfolio websites, landing pages, and small business sites tailored to client goals, branding, and mobile-first presentation.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="theme-section relative scroll-mt-24 overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:py-24"
    >
      <div className="theme-grid-overlay absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.12),transparent_28%),radial-gradient(circle_at_80%_70%,rgba(59,130,246,0.12),transparent_24%),linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:auto,auto,40px_40px,40px_40px]" />
      <div className="theme-vignette absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(5,5,5,0.94)_100%)]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(280px,0.95fr)]">
          <div className="theme-card relative overflow-hidden rounded-[1.8rem] border p-5 shadow-[0_30px_90px_rgba(2,8,23,0.45)] backdrop-blur-xl sm:p-7 lg:rounded-[2.3rem] lg:p-9">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.16),transparent_28%),linear-gradient(135deg,rgba(255,255,255,0.05),transparent_46%)]" />

            <div className="relative">
              <div className="theme-card inline-flex items-center gap-3 rounded-full border px-4 py-2 backdrop-blur-md">
                <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.8)]" />
                <span className="theme-text-soft text-xs font-medium uppercase tracking-[0.28em]">
                  Experience
                </span>
              </div>

              <h2 className="theme-text-heading mt-6 max-w-4xl text-[2.2rem] font-extrabold leading-[1.02] tracking-tight sm:text-5xl lg:text-[4.2rem]">
                Real work experience with a clean, frontend-first approach.
              </h2>

              <p className="theme-text-muted mt-5 max-w-2xl text-sm leading-7 sm:text-base sm:leading-8 lg:text-lg">
                I have worked across studio teams, internship environments, and
                freelance projects with the same goal: build responsive,
                usable, and visually strong web experiences.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {experiences.map((item, index) => (
                  <div
                    key={`${item.role}-${item.company}`}
                    className="rounded-[1.35rem] border border-white/10 bg-white/5 px-4 py-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="theme-text-muted text-xs font-mono uppercase tracking-[0.24em]">
                        0{index + 1}
                      </span>
                      <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-[0.22em] text-cyan-200">
                        {item.type}
                      </span>
                    </div>

                    <p className="theme-text-heading mt-4 text-base font-semibold tracking-tight sm:text-lg">
                      {item.role}
                    </p>
                    <p className="mt-1 text-sm font-medium text-cyan-300">
                      {item.company}
                    </p>
                    <p className="theme-text-muted mt-1 text-sm">
                      {item.location}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-5">
            <div className="theme-card-strong relative overflow-hidden rounded-[1.8rem] border bg-[linear-gradient(180deg,rgba(34,211,238,0.1),rgba(255,255,255,0.03))] p-5 shadow-[0_30px_90px_rgba(2,8,23,0.45)] backdrop-blur-xl sm:p-6">
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-cyan-400/15 blur-3xl" />
              <div className="relative">
                <p className="theme-text-muted text-xs font-mono uppercase tracking-[0.3em]">
                  Work Style
                </p>
                <h3 className="theme-text-heading mt-3 text-2xl font-semibold tracking-tight">
                  Practical, collaborative, and focused on polished delivery.
                </h3>
                <p className="theme-text-soft mt-4 text-sm leading-7">
                  My work usually revolves around better structure, stronger UI
                  consistency, and smoother user journeys without making the
                  interface feel heavy.
                </p>
              </div>
            </div>

            <div className="theme-card rounded-[1.8rem] border p-5 shadow-[0_30px_90px_rgba(2,8,23,0.45)] backdrop-blur-xl sm:p-6">
              <p className="theme-text-muted text-xs font-mono uppercase tracking-[0.3em]">
                Timeline
              </p>
              <div className="mt-5 grid gap-3">
                {experiences.map((item) => (
                  <div
                    key={`${item.role}-${item.period}`}
                    className="theme-pill rounded-[1.2rem] border px-4 py-3.5"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="theme-text-heading text-sm font-semibold sm:text-base">
                          {item.role}
                        </p>
                        <p className="theme-text-muted mt-1 text-sm leading-6">
                          {item.summary}
                        </p>
                      </div>
                      <span className="whitespace-nowrap text-sm font-medium text-cyan-300">
                        {item.period}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
