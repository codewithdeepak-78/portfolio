const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Node.js",
  "Tailwind CSS",
  "Bootstrap",
  "MySQL",
  "PHP",
];

const skillGroups = [
  {
    title: "Frontend Core",
    description:
      "Building responsive layouts, clean interfaces, and interactive web experiences.",
    items: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    title: "Styling & UI",
    description:
      "Creating polished sections with utility-first styling and flexible component systems.",
    items: ["Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Backend & Database",
    description:
      "Supporting full web solutions with server-side logic, data handling, and integrations.",
    items: ["Node.js", "MySQL", "PHP"],
  },
];

function Contact() {
  return (
    <section
      id="skills"
      className="theme-section relative scroll-mt-24 overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:py-20"
    >
      <div className="theme-grid-overlay absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.14),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.12),transparent_24%),linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:auto,auto,40px_40px,40px_40px]" />
      <div className="theme-vignette absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(5,5,5,0.94)_100%)]" />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-4 sm:gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="theme-card rounded-[1.45rem] border p-4.5 backdrop-blur-xl shadow-[0_30px_80px_rgba(2,8,23,0.45)] sm:rounded-[2rem] sm:p-6">
          <div className="theme-pill inline-flex items-center gap-3 rounded-full border px-4 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.8)]" />
            <span className="theme-text-soft text-xs font-medium uppercase tracking-[0.28em]">
              Skills
            </span>
          </div>

          <h2 className="theme-text-heading mt-4 text-[2rem] font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Technologies I use to build
            <span className="bg-gradient-to-r from-zinc-100 via-cyan-200 to-blue-400 bg-clip-text text-transparent">
              {" "}
              modern web experiences.
            </span>
          </h2>

          <p className="theme-text-muted mt-3.5 max-w-xl text-sm leading-7 sm:text-base sm:leading-8 lg:text-lg">
            My stack covers frontend design, responsive styling, backend logic,
            and database support so I can build practical and polished web
            projects from start to finish.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="theme-pill theme-text-soft rounded-full border px-3.5 py-1.5 text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="theme-card relative overflow-hidden rounded-[1.45rem] border p-4 backdrop-blur-xl shadow-[0_30px_80px_rgba(2,8,23,0.45)] sm:rounded-[1.75rem] sm:p-5"
            >
              <div className="absolute -right-10 -top-10 h-25 w-32 rounded-full bg-cyan-400/10 blur-3xl" />
              <div className="relative">
                <p className="theme-text-muted text-xs font-mono uppercase tracking-[0.28em]">
                  Stack Area
                </p>
                <h3 className="theme-text-heading mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
                  {group.title}
                </h3>
                <p className="theme-text-muted mt-2.5 text-sm leading-6">
                  {group.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="theme-pill theme-text-soft rounded-full border px-3 py-1.5 text-xs font-medium uppercase tracking-[0.16em]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;
