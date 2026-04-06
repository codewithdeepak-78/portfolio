const metrics = [
  { value: "03+", label: "Years building web UI" },
  { value: "20+", label: "Projects and landing pages" },
  { value: "100%", label: "Mobile-first focus" },
];

export default function About() {
  return (
    <section
      id="about"
      className="theme-section relative scroll-mt-24 overflow-hidden px-4 py-14 sm:px-6 sm:py-20 lg:py-24"
    >
      <div className="theme-grid-overlay absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.14),transparent_28%),radial-gradient(circle_at_85%_20%,rgba(59,130,246,0.1),transparent_24%),linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:auto,auto,40px_40px,40px_40px]" />
      <div className="theme-vignette absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_42%,rgba(5,5,5,0.96)_100%)]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)]">
          <div className="theme-card relative overflow-hidden rounded-[1.8rem] border p-5 shadow-[0_30px_90px_rgba(2,8,23,0.45)] backdrop-blur-xl sm:p-7 lg:rounded-[2.3rem] lg:p-9">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.18),transparent_30%),linear-gradient(135deg,rgba(255,255,255,0.05),transparent_46%)]" />
            <div className="relative">
              <div className="theme-card inline-flex items-center gap-3 rounded-full border px-4 py-2 backdrop-blur-md">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-500" />
                </span>
                <span className="text-xs font-medium uppercase tracking-[0.28em] text-zinc-300">
                  About Me
                </span>
              </div>

              <h2 className="theme-text-heading mt-6 max-w-4xl text-[2.2rem] font-extrabold leading-[1.02] tracking-tight sm:text-5xl lg:text-[1.5rem]">
                I’m Deepak, a Full Stack Developer who enjoys building modern, scalable web applications from end to end. I work with technologies like React, Node.js, and MongoDB to create fast, responsive, and user-friendly digital experiences.
              </h2>

              <p className="theme-text-muted mt-5 max-w-2xl text-sm leading-7 sm:text-base sm:leading-8 lg:text-lg">
                I enjoy building portfolio websites and frontend experiences
                that balance visual polish with practical structure. The focus
                is always on clarity, smooth responsiveness, and a premium look
                that still feels usable.
              </p>
            </div>
          </div>

          <div className="grid gap-5">
            <div className="theme-card-strong relative overflow-hidden rounded-[1.8rem] border bg-[linear-gradient(180deg,rgba(34,211,238,0.1),rgba(255,255,255,0.03))] p-5 shadow-[0_30px_90px_rgba(2,8,23,0.45)] backdrop-blur-xl sm:p-6">
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-cyan-400/15 blur-3xl" />
              <div className="relative">
                <p className="theme-text-muted text-xs font-mono uppercase tracking-[0.3em]">
                  Working Style
                </p>
                <h3 className="theme-text-heading mt-3 text-2xl font-semibold tracking-tight">
                  {/* Detail-led, fast-moving, and user-first. */}
                </h3>
                <p className="theme-text-soft mt-4 text-sm leading-7">
                 I believe in building products that are simple, fast, and user-focused. I pay attention to small details, optimize for performance, and ensure that every interface feels smooth and intuitive. Clean code and structured systems are always a priority.
                </p>
              </div>
            </div>

            <div className="theme-card rounded-[1.8rem] border p-5 shadow-[0_30px_90px_rgba(2,8,23,0.45)] backdrop-blur-xl sm:p-6">
              <p className="theme-text-muted text-xs font-mono uppercase tracking-[0.3em]">
                Quick Snapshot
              </p>
              <div className="mt-5 grid gap-3">
                {metrics.map((item) => (
                  <div
                    key={item.label}
                    className="theme-pill flex items-center justify-between rounded-[1.2rem] border px-4 py-3.5"
                  >
                    <span className="theme-text-heading text-xl font-bold tracking-tight">
                      {item.value}
                    </span>
                    <span className="theme-text-muted text-right text-sm leading-6">
                      {item.label}
                    </span>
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
