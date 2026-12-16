import { Band, Stack } from "@/components/Band";
import { Bullet } from "@/components/Bullet";
import { SystemMap } from "@/components/SystemMap";
import { education, jobs, lines, person, projects, repos, skills } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";

const nav = [
  ["Work", "#work"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  jobTitle: person.role,
  url: siteUrl,
  email: `mailto:${person.email}`,
  sameAs: [person.linkedin, person.github],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-20 focus:bg-paper focus:p-3 focus:text-ink"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <Projects />
        <Skills />
        <Education />
      </main>
      <Contact />
    </>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-10 bg-sign text-white">
      <div className="gutter flex h-14 items-center justify-between gap-4">
        <a href="#main" className="font-bold max-sm:hidden">
          {person.name}
        </a>
        <nav
          aria-label="Sections"
          className="flex flex-1 items-center gap-4 text-[0.9375rem] font-medium sm:justify-end sm:gap-7"
        >
          {nav.map(([label, href]) => (
            <a key={href} href={href} className="py-3 underline-offset-4 hover:underline">
              {label}
            </a>
          ))}
        </nav>
        <a
          href={person.resume}
          target="_blank"
          className="rounded-full bg-white px-4 py-1.5 text-[0.9375rem] font-semibold text-sign hover:bg-[#f5b800]"
        >
          Resume
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section>
      <div className="bg-sign pt-8 pb-9 text-white lg:pt-9">
        <div className="gutter grid items-end gap-x-12 gap-y-5 lg:grid-cols-[auto_minmax(0,34rem)] lg:justify-between">
          <h1 className="text-[clamp(3.25rem,9vw,6.5rem)] leading-[0.92] tracking-[-0.045em]">
            {person.name}
          </h1>
          <div>
            <p className="text-xl font-semibold">{person.role}</p>
            <p className="mt-1 text-[#c9cbd0]">{person.intro}</p>
          </div>
        </div>
      </div>
      <div className="gutter pt-4 pb-10">
        <SystemMap />
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" aria-labelledby="work-title">
      <h2 id="work-title" className="gutter pt-10 pb-8 text-4xl sm:text-5xl">
        Work
      </h2>
      {jobs.map((job) => (
        <Band key={job.id} id={job.id} line={job.line} className="py-12 sm:py-16">
          <div className="gutter">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Bullet id={job.line} size="lg" invert />
              <div className="flex-1">
                <h3 className="text-4xl sm:text-5xl">{job.title}</h3>
                <p className="mt-2 font-medium">{job.role}</p>
              </div>
              <p className="font-medium sm:text-right">
                {job.dates}
                <br />
                {job.place}
              </p>
            </div>
            <p className="mt-9 max-w-4xl text-2xl leading-snug font-medium sm:text-[1.75rem]">
              {job.lead}
            </p>
            <dl
              className={`mt-10 grid grid-cols-2 gap-x-6 gap-y-8 ${
                job.figures.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-[1fr_1fr_2fr]"
              }`}
            >
              {job.figures.map((f) => (
                <div
                  key={f.value}
                  className="flex flex-col-reverse justify-end border-t-2 border-current pt-3 last:odd:col-span-2 lg:last:odd:col-span-1"
                >
                  <dt className="mt-1 max-w-64 text-base leading-snug">{f.label}</dt>
                  <dd className="text-[clamp(2.25rem,5vw,4rem)] leading-none font-bold tracking-[-0.04em] whitespace-nowrap">
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>
            <ul className="mt-10 grid gap-x-12 gap-y-4 md:grid-cols-2">
              {job.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </Band>
      ))}
    </section>
  );
}

function Projects() {
  const { mediassist, supportDesk, activity } = projects;
  return (
    <section id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title" className="gutter pt-16 pb-8 text-4xl sm:text-5xl">
        Projects
      </h2>

      <Band id="mediassist" line={mediassist.line} className="py-12 sm:py-16">
        <div className="gutter grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <div className="flex items-center gap-5">
              <Bullet id={mediassist.line} size="lg" invert />
              <h3 className="text-4xl sm:text-5xl">{mediassist.title}</h3>
            </div>
            <p className="mt-8 text-2xl leading-snug font-medium">{mediassist.lead}</p>
            <ul className="mt-7 space-y-3">
              {mediassist.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <div className="mt-8">
              <Stack items={mediassist.stack} />
            </div>
          </div>
          <figure className="flex flex-col">
            <figcaption className="text-lg font-semibold">{mediassist.chart.title}</figcaption>
            <div className="mt-6 space-y-6">
              {mediassist.chart.bars.map((bar, i) => (
                <div key={bar.label}>
                  <div className="flex items-baseline justify-between">
                    <span className="font-medium">{bar.label}</span>
                    <span
                      className={`text-6xl font-bold tracking-[-0.04em] tabular-nums sm:text-7xl ${i === 0 ? "opacity-75" : ""}`}
                    >
                      {bar.value}
                    </span>
                  </div>
                  <div className="mt-2 h-6 rounded-full bg-black/25">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${bar.value * 100}%`,
                        background: i === 0 ? "#c9a6ea" : "#fff",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[0.9375rem]">{mediassist.chart.note}</p>
          </figure>
        </div>
      </Band>

      <div className="grid lg:grid-cols-2">
        {[
          { ...supportDesk, id: "support-desk", repo: undefined },
          { ...activity, id: "activity-recognition" },
        ].map((p, i) => (
          <Band
            key={p.id}
            id={p.id}
            line={p.line}
            className={`flex flex-col px-[max(1rem,4vw)] py-12 sm:py-16 ${
              i === 0
                ? "lg:pr-14 lg:pl-[max(4vw,calc((100vw-82rem)/2+4vw))]"
                : "lg:pl-14 lg:pr-[max(4vw,calc((100vw-82rem)/2+4vw))]"
            }`}
          >
            <div className="flex items-center gap-5">
              <Bullet id={p.line} size="lg" invert />
              <h3 className="text-3xl sm:text-4xl">{p.title}</h3>
            </div>
            <p className="mt-7 text-xl leading-snug font-medium">{p.lead}</p>
            {p.points.map((point) => (
              <p key={point} className="mt-4">
                {point}
              </p>
            ))}
            {p.repo && (
              <p className="mt-4">
                <a href={p.repo} className="font-semibold underline underline-offset-4">
                  View the code on GitHub
                </a>
              </p>
            )}
            <div className="mt-auto pt-8">
              <Stack items={p.stack} />
            </div>
          </Band>
        ))}
      </div>

      <div className="gutter py-16">
        <h3 className="text-3xl">More on GitHub</h3>
        <ul className="mt-6 border-t-2 border-ink">
          {repos.map((r) => (
            <li key={r.url} className="border-b border-rule">
              <a
                href={r.url}
                className="group grid gap-x-8 gap-y-1 py-4 lg:grid-cols-[17rem_minmax(0,1fr)_14rem] lg:items-baseline"
              >
                <span className="text-lg font-semibold underline-offset-4 group-hover:underline">
                  {r.name}
                </span>
                <span>{r.text}</span>
                <span className="text-[0.9375rem] text-muted lg:text-right">{r.tech}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="gutter pb-16">
      <h2 id="skills-title" className="text-4xl sm:text-5xl">
        Skills
      </h2>
      <p className="mt-3 max-w-2xl text-muted">
        The badges show which of the systems above used each skill.
      </p>
      <div className="mt-8 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g) => (
          <div key={g.group} className="border-t-2 border-ink">
            <h3 className="py-3 text-xl tracking-[-0.015em]">{g.group}</h3>
            <ul>
              {g.items.map((s) => (
                <li
                  key={s.name}
                  className="flex min-h-10 items-center justify-between border-t border-rule"
                >
                  {s.name}
                  {s.on && (
                    <span className="flex gap-1">
                      {s.on.map((id) => (
                        <Bullet key={id} id={id} size="sm" />
                      ))}
                      <span className="sr-only">
                        Used in {s.on.map((id) => lines.find((l) => l.id === id)?.name).join(", ")}
                      </span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="gutter pb-20">
      <h2 id="education-title" className="text-4xl sm:text-5xl">
        Education
      </h2>
      <ul className="mt-8 border-t-2 border-ink">
        {education.map((e) => (
          <li
            key={e.degree}
            className="grid gap-x-8 gap-y-1 border-b border-rule py-5 md:grid-cols-[minmax(0,1fr)_13rem_8rem] md:items-baseline"
          >
            <div>
              <h3 className="text-xl tracking-[-0.015em]">{e.degree}</h3>
              <p className="mt-1">{e.school}</p>
              {e.note && <p className="mt-2 max-w-2xl text-base text-muted">{e.note}</p>}
            </div>
            <p>{e.dates}</p>
            <p className="md:text-right">
              GPA <strong>{e.gpa}</strong>/10
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contact() {
  return (
    <footer id="contact" className="bg-sign text-white">
      <div className="gutter py-16 sm:py-24">
        <h2 className="text-4xl sm:text-5xl">Contact</h2>
        <a
          href={`mailto:${person.email}`}
          className="mt-8 inline-block text-[clamp(1.4rem,5.4vw,4.25rem)] leading-tight font-bold tracking-[-0.035em] underline decoration-[#f5b800] decoration-[0.08em] underline-offset-[0.16em] hover:text-[#f5b800]"
        >
          {person.email}
        </a>
        <div className="mt-12 flex flex-wrap justify-between gap-x-12 gap-y-6">
          <nav aria-label="Profiles" className="flex flex-wrap gap-x-8 text-lg font-semibold">
            {[
              ["LinkedIn", person.linkedin],
              ["GitHub", person.github],
              ["Resume (PDF)", person.resume],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="py-2 underline underline-offset-4 hover:text-[#f5b800]"
              >
                {label}
              </a>
            ))}
          </nav>
          <p className="py-2 text-[#c9cbd0]">
            {person.location}. {person.status}.
          </p>
        </div>
      </div>
      <div aria-hidden className="grid grid-cols-5">
        {["#d2311a", "#0a5bd3", "#7427b8", "#f5b800", "#5c5f67"].map((c) => (
          <span key={c} className="h-3" style={{ background: c }} />
        ))}
      </div>
    </footer>
  );
}
