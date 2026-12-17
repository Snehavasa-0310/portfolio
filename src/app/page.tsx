import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { ProjectModel } from "@/components/ProjectModel";
import { Tilt } from "@/components/Tilt";
import { BadgeCheck, Download } from "lucide-react";
import { skillIcons } from "@/components/icons";
import { MiniFlow, ProjectFlow } from "@/components/ProjectFlow";
import { pictures } from "@/components/pictures";
import { Search } from "@/components/Search";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  education,
  facts,
  highlights,
  jobs,
  moreSkills,
  person,
  projects,
  repos,
  skills,
} from "@/data/portfolio";
import { siteUrl } from "@/lib/site";

const nav = [
  ["Overview", "#overview"],
  ["Experience", "#work"],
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
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-20 focus:rounded-full focus:bg-paper focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <Overview />
        <Work />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer className="border-t border-rule py-6 text-sm text-muted">
        <div className="gutter flex flex-wrap justify-between gap-x-8 gap-y-1">
          <p>{person.name}</p>
          <p>{person.location}</p>
        </div>
      </footer>
    </>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-rule/50 bg-paper/75 backdrop-blur-xl backdrop-saturate-150">
      <div className="gutter flex h-13 items-center justify-between gap-3">
        <a href="#main" className="font-semibold whitespace-nowrap sm:text-lg">
          {person.name}
        </a>
        {/* On small screens, search lists the sections instead. */}
        <nav
          aria-label="Sections"
          className="flex items-center gap-4 text-sm max-md:hidden lg:gap-8"
        >
          {nav.map(([label, href]) => (
            <a key={href} href={href} className="py-3 text-ink/80 transition-colors hover:text-ink">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-0.5 sm:gap-1.5">
          <Search />
          <ThemeToggle />
          <a
            href={person.resume}
            target="_blank"
            className="glow-button ml-1 px-3.5 py-1 text-sm font-semibold transition-opacity hover:opacity-85"
          >
            Resume
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="glow-band overflow-x-clip pt-10 pb-16 sm:pb-20 lg:pt-6">
      <div className="gutter">
        <div className="grid items-center gap-x-8 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
          <div>
            <h1 className="text-2xl sm:text-[1.75rem]">
              {person.name}
              <span className="mt-1 block text-base font-semibold text-link sm:text-lg">
                {person.role}
              </span>
            </h1>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-rule bg-soft py-1 pr-3.5 pl-2.5 text-sm font-semibold">
              <BadgeCheck aria-hidden className="size-4.5 text-icon" />
              {person.status}
            </p>
            <p className="mt-5 font-heading text-[clamp(2.5rem,4.45vw,4rem)] leading-[1.06] font-extrabold tracking-[-0.02em] text-balance">
              {person.headline}
            </p>
            <p className="mt-5 max-w-xl text-muted">{person.summary}</p>
            <div className="mt-7 flex flex-wrap items-center gap-2 xl:gap-3">
              <a
                href={person.resume}
                download
                className="glow-button inline-flex min-h-12 items-center gap-2.5 px-5 xl:px-6 font-semibold transition-opacity hover:opacity-85"
              >
                Download resume
                <Download aria-hidden className="size-5" />
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center rounded-full border border-muted/60 px-5 xl:px-6 font-semibold transition-colors hover:bg-ink/10"
              >
                Contact me
              </a>
              {[
                { label: "LinkedIn", href: person.linkedin, Icon: FaLinkedin },
                { label: "GitHub", href: person.github, Icon: FaGithub },
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="grid size-12 place-items-center rounded-full transition-colors hover:bg-ink/10"
                >
                  <Icon aria-hidden className="size-6" />
                </a>
              ))}
            </div>
          </div>
          <ProjectModel className="mx-auto w-full max-w-120 max-lg:mt-10 lg:max-w-none" />
        </div>
        <Highlights />
      </div>
    </section>
  );
}

/** For a recruiter in a hurry: four projects, each with a result, then the basics. */
function Highlights() {
  return (
    <>
      <h2 className="mt-14 text-[1.75rem] sm:text-4xl lg:mt-12">Projects I&apos;ve implemented</h2>
      <p className="mt-2 text-muted">
        Four systems I built or worked on, with the result of each. Select one to see how it was
        built.
      </p>
      <ul className="mt-7 grid gap-4 md:grid-cols-2 lg:gap-5">
        {highlights.map((h) => {
          const Picture = pictures[h.line][h.picture];
          return (
            <li key={h.line} data-project={h.line}>
              <Tilt className="h-full">
                <a
                  href={h.href}
                  className="tile group flex h-full flex-col bg-linear-to-b from-(--from) to-(--to)"
                >
                  {/* Text beside the picture on large screens, above it on small ones. */}
                  <div className="flex flex-1 flex-col lg:flex-row lg:items-start">
                    <div className="px-6 pt-6 lg:w-1/2 lg:py-7 lg:pr-0 lg:pl-7">
                      <h3 className="text-2xl sm:text-[1.75rem]">{h.name}</h3>
                      <p className="mt-0.5 font-semibold text-(--accent-text)">{h.kind}</p>
                      <p className="mt-3 text-[0.9375rem] leading-snug">{h.text}</p>
                      <p className="mt-3 text-sm text-(--accent-text)">Built with {h.tech}</p>
                    </div>
                    <svg
                      viewBox="0 0 320 240"
                      aria-hidden
                      className="mt-auto block h-auto w-full font-heading lg:my-auto lg:w-1/2"
                    >
                      <Picture />
                    </svg>
                  </div>
                  <p className="flex min-h-22 items-center gap-3.5 bg-(--accent) px-6 py-4 text-white lg:px-7">
                    <span className="text-4xl leading-none font-heading font-extrabold tracking-[-0.02em]">
                      {h.figure}
                    </span>
                    <span className="text-[0.9375rem] leading-tight">{h.label}</span>
                  </p>
                </a>
              </Tilt>
            </li>
          );
        })}
      </ul>
      <dl
        id="facts"
        className="glow-card mt-4 grid gap-x-8 gap-y-5 p-6 text-left sm:grid-cols-2 lg:mt-5 lg:grid-cols-5 lg:p-7"
      >
        {facts.map((f) => (
          <div key={f.label}>
            <dt className="text-sm text-muted">{f.label}</dt>
            <dd className="mt-1 leading-snug font-semibold">{f.value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

/** Centered section opening: small label, then a large headline. */
function Intro({
  id,
  label,
  title,
  text,
  as: Heading = "h2",
}: {
  id?: string;
  label?: string;
  title: string;
  text?: string;
  as?: "h2" | "h3";
}) {
  return (
    <div className="rise mx-auto max-w-4xl text-center">
      {label && <p className="mb-2 font-semibold text-(--accent-text)">{label}</p>}
      <Heading
        id={id}
        className={Heading === "h2" ? "title-xl" : "text-[clamp(1.625rem,3vw,2.25rem)]"}
      >
        {title}
      </Heading>
      {text && (
        <p className="mx-auto mt-4 max-w-2xl leading-snug text-muted sm:text-[1.0625rem]">{text}</p>
      )}
    </div>
  );
}

function Overview() {
  return (
    <section id="overview" aria-labelledby="overview-title" className="gutter py-16 sm:py-24">
      <Intro
        id="overview-title"
        title="How my projects work"
        text="Select a project to see how it works, from the first step to the final result."
      />
      <div className="mt-10">
        <ProjectFlow />
      </div>
    </section>
  );
}

function Figure({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col-reverse justify-end">
      <dt className="mt-2 max-w-72 text-muted">{label}</dt>
      <dd className="text-[clamp(1.875rem,3.4vw,2.75rem)] leading-none text-(--accent-text) font-heading font-extrabold tracking-[-0.02em] whitespace-nowrap">
        {value}
      </dd>
    </div>
  );
}

function Work() {
  return (
    <section id="work" aria-labelledby="work-title">
      {jobs.map((job, n) => {
        const [first, ...rest] = job.figures;
        return (
          <article
            key={job.id}
            id={job.id}
            data-project={job.line}
            className={`py-16 sm:py-24 ${n % 2 ? "" : "glow-band"}`}
          >
            <div className="gutter">
              {n === 0 && (
                <div className="mb-16 sm:mb-20">
                  <Intro
                    id="work-title"
                    title="Experience"
                    text="Two backend roles, in workflow software and healthcare."
                  />
                </div>
              )}
              <Intro as="h3" label={job.title} title={job.headline} text={job.lead} />
              <p className="rise mt-3 text-center text-[0.9375rem] text-muted">
                {job.role}, {job.place}. {job.dates}.
              </p>

              <dl className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
                <div className="tile rise col-span-2 flex flex-col justify-between bg-(--accent) p-7 text-white sm:p-9 lg:row-span-2 lg:min-h-96">
                  <MiniFlow id={job.line} onColor />
                  <div className="mt-14 flex flex-col-reverse">
                    <dt className="mt-2">{first.label}</dt>
                    <dd className="text-[clamp(3.5rem,6.500vw,5rem)] leading-none font-heading font-extrabold tracking-[-0.02em]">
                      {first.value}
                    </dd>
                  </div>
                </div>
                {rest.map((f, i) => (
                  <div
                    key={f.value}
                    className={`glow-card rise flex flex-col justify-end p-6 sm:p-8 ${rest.length === 2 || i === 2 ? "col-span-2" : ""}`}
                  >
                    <Figure {...f} />
                  </div>
                ))}
              </dl>

              <ul className="rise mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
                {job.points.map((p) => (
                  <li key={p} className="border-t border-rule pt-4 text-[0.9375rem]">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        );
      })}
    </section>
  );
}

function Projects() {
  const { mediassist, supportDesk, activity } = projects;
  return (
    <section id="projects" aria-label="Projects">
      <article id="mediassist" data-project="M" className="glow-band py-16 sm:py-24">
        <div className="gutter">
          <Intro label={mediassist.title} title={mediassist.headline} text={mediassist.lead} />

          <figure className="glow-panel rise mt-12 p-7 sm:p-12">
            <figcaption className="text-lg font-semibold sm:text-xl">
              {mediassist.chart.title}
            </figcaption>
            <div className="mt-8 space-y-7">
              {mediassist.chart.bars.map((bar, i) => (
                <div
                  key={bar.label}
                  className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 sm:grid-cols-[4rem_minmax(0,1fr)_9rem]"
                >
                  <span className="text-muted">{bar.label}</span>
                  <span className="text-right text-4xl leading-none font-heading font-extrabold tracking-[-0.02em] tabular-nums sm:order-last sm:text-5xl">
                    {bar.value}
                  </span>
                  <span className="col-span-2 h-4 rounded-full bg-rule sm:col-span-1">
                    <span
                      className="block h-full rounded-full"
                      style={{
                        width: `${bar.value * 100}%`,
                        background: i === 0 ? "#8f9bb8" : "var(--accent-mid)",
                      }}
                    />
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-7 text-sm text-muted">{mediassist.chart.note}</p>
          </figure>

          <ul className="rise mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-3">
            {mediassist.points.map((p) => (
              <li key={p} className="border-t border-rule pt-4 text-[0.9375rem]">
                {p}
              </li>
            ))}
          </ul>
          <BuiltWith items={mediassist.stack} />
        </div>
      </article>

      <div className="gutter grid gap-5 pt-16 sm:pt-24 lg:grid-cols-2">
        {[
          { ...supportDesk, id: "support-desk", repo: undefined },
          { ...activity, id: "activity-recognition" },
        ].map((p) => (
          <article
            key={p.id}
            id={p.id}
            data-project={p.line}
            className="glow-card flex flex-col px-6 pt-14 text-center sm:px-12"
          >
            <div className="rise">
              <p className="font-semibold text-(--accent-text)">{p.title}</p>
              <h3 className="mx-auto mt-2 max-w-lg text-[clamp(1.75rem,2.8vw,2.25rem)]">
                {p.headline}
              </h3>
              <p className="mx-auto mt-4 max-w-xl leading-snug">{p.lead}</p>
              {p.points.map((point) => (
                <p key={point} className="mx-auto mt-3 max-w-xl text-[0.9375rem] text-muted">
                  {point}
                </p>
              ))}
              {p.repo && (
                <p className="mt-3">
                  <a href={p.repo} className="text-link underline-offset-4 hover:underline">
                    View the code on GitHub&nbsp;›
                  </a>
                </p>
              )}
              <BuiltWith items={p.stack} />
            </div>
            <div className="mx-auto mt-auto w-full max-w-md pt-12 pb-14">
              <MiniFlow id={p.line} />
            </div>
          </article>
        ))}
      </div>

      <div className="gutter py-16 sm:py-24">
        <Intro title="More on GitHub" />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
          {repos.map((r, i) => (
            <li
              key={r.url}
              className={`rise ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} sm:first:col-span-2 lg:first:col-span-3`}
            >
              <Tilt className="h-full">
                <a href={r.url} className="glow-card group flex h-full flex-col p-7">
                  <h3 className="text-lg tracking-[-0.02em] sm:text-xl">{r.name}</h3>
                  <p className="mt-2 mb-6 text-[0.9375rem] text-muted">{r.text}</p>
                  <p className="mt-auto flex items-baseline justify-between gap-4 text-sm text-muted">
                    {r.tech}
                    <span className="text-base whitespace-nowrap text-link underline-offset-4 group-hover:underline">
                      View&nbsp;›
                    </span>
                  </p>
                </a>
              </Tilt>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function BuiltWith({ items }: { items: string[] }) {
  return <p className="mt-6 text-center text-sm text-muted">Built with {items.join(", ")}</p>;
}

/** Two-column rows, like a specification sheet. */
function Specs({ rows }: { rows: { term: string; detail: React.ReactNode }[] }) {
  return (
    <dl className="mx-auto mt-12 max-w-4xl">
      {rows.map((row) => (
        <div
          key={row.term}
          className="rise grid gap-x-10 gap-y-2 border-t border-rule py-5 sm:grid-cols-[15rem_minmax(0,1fr)]"
        >
          <dt className="font-semibold">{row.term}</dt>
          <dd>{row.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="border-t border-rule py-16 sm:py-24"
    >
      <div className="gutter">
        <Intro
          id="skills-title"
          title="Skills & Technologies"
          text="The tools I use to build secure, scalable backends and AI features, and what I've done with them."
        />
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {skills.map((skill) => {
            const Icon = skillIcons[skill.icon];
            return (
              <li key={skill.name} className="rise">
                <Tilt className="glow-card flex flex-col items-center px-3 py-6 text-center sm:px-6 sm:py-9 lg:px-8 h-full">
                  <Icon aria-hidden className="size-11 text-icon sm:size-14" />
                  <h3 className="mt-3 text-lg sm:mt-5 sm:text-[1.375rem]">{skill.name}</h3>
                  <p className="mt-2 text-[0.8125rem] leading-normal text-muted sm:mt-2.5 sm:text-[0.9375rem] sm:leading-relaxed">
                    {skill.text}
                  </p>
                </Tilt>
              </li>
            );
          })}
        </ul>
        <div className="rise mt-12 text-center">
          <h3 className="text-xl">Also in my toolkit</h3>
          <ul className="mx-auto mt-5 flex max-w-4xl flex-wrap justify-center gap-2.5">
            {moreSkills.map((name) => (
              <li
                key={name}
                className="rounded-full border border-rule bg-soft px-4 py-1.5 text-[0.9375rem]"
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="gutter py-16 sm:py-24">
      <Intro id="education-title" title="Education" />
      <Specs
        rows={education.map((e) => ({
          term: e.dates,
          detail: (
            <>
              <span className="block font-semibold">{e.degree}</span>
              <span className="block">
                {e.school}. GPA {e.gpa}/10.
              </span>
              {e.note && <span className="mt-1 block text-[0.9375rem] text-muted">{e.note}</span>}
            </>
          ),
        }))}
      />
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="glow-band py-20 text-center sm:py-28"
    >
      <div className="gutter rise">
        <h2 id="contact-title" className="title-xl">
          Get in touch
        </h2>
        <p className="mt-5">
          <a
            href={`mailto:${person.email}`}
            className="text-[clamp(1.35rem,3.4vw,2.25rem)] font-semibold text-link underline-offset-8 hover:underline"
          >
            {person.email}
          </a>
        </p>
        <nav aria-label="Profiles" className="mt-6 flex flex-wrap justify-center gap-x-8">
          {[
            ["LinkedIn", person.linkedin],
            ["GitHub", person.github],
            ["Resume (PDF)", person.resume],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="py-2.5 text-link underline-offset-4 hover:underline"
            >
              {label}&nbsp;›
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
