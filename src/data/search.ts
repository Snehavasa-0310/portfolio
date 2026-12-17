import {
  education,
  highlights,
  jobs,
  lines,
  moreSkills,
  person,
  projects,
  repos,
  skills,
} from "./portfolio";

// Everything the site search can find, built from the same content as the page.

export type Entry = {
  group: string;
  title: string;
  text: string;
  href: string;
  /** Extra words that should find this entry. */
  words?: string;
};

const flowWords = (id: string) => {
  const line = lines.find((l) => l.id === id);
  return line ? [line.headline, ...line.steps.map((s) => `${s.title} ${s.text}`)].join(" ") : "";
};

const jobWords = (line: string) => {
  const job = jobs.find((j) => j.line === line);
  return job ? [job.lead, ...job.points, ...job.figures.map((f) => f.label)].join(" ") : "";
};

const { mediassist, supportDesk, activity } = projects;

export const entries: Entry[] = [
  ...highlights.map((h) => ({
    group: "Projects",
    title: h.name,
    text: h.kind,
    href: h.href,
    words: [
      h.text,
      h.tech,
      flowWords(h.line),
      jobWords(h.line),
      ...(h.line === mediassist.line
        ? ["AI LLM RAG Python", mediassist.lead, ...mediassist.points, ...mediassist.stack]
        : []),
    ].join(" "),
  })),
  ...[
    { id: "support-desk", p: supportDesk, text: "AI agent for customer support" },
    { id: "activity-recognition", p: activity, text: "Machine learning on phone sensor data" },
  ].map(({ id, p, text }) => ({
    group: "Projects",
    title: p.title,
    text,
    href: `#${id}`,
    words: [p.lead, ...p.points, ...p.stack, flowWords(p.line)].join(" "),
  })),
  ...jobs.map((j) => ({
    group: "Experience",
    title: j.role,
    text: `${j.title}, ${j.dates}`,
    href: `#${j.id}`,
    words: `work job ${j.place} ${jobWords(j.line)}`,
  })),
  ...skills.map((s) => ({ group: "Skills", title: s.name, text: s.text, href: "#skills" })),
  ...moreSkills.map((s) => ({ group: "Skills", title: s, text: "In my toolkit", href: "#skills" })),
  ...repos.map((r) => ({
    group: "GitHub",
    title: r.name,
    text: r.tech,
    href: r.url,
    words: `code repository ${r.text}`,
  })),
  ...education.map((e) => ({
    group: "Education",
    title: e.degree,
    text: `${e.school}, ${e.dates}`,
    href: "#education",
    words: `degree university study ${e.note ?? ""}`,
  })),
  {
    group: "Links",
    title: "Resume",
    text: "Open the PDF",
    href: person.resume,
    words: "cv download",
  },
  {
    group: "Links",
    title: "Contact",
    text: person.email,
    href: "#contact",
    words: `email hire message location ${person.location}`,
  },
  {
    group: "About",
    title: "Work authorization",
    text: person.status,
    href: "#facts",
    words: "visa status sponsorship permanent resident immigration eligible",
  },
  { group: "Links", title: "LinkedIn", text: "Profile", href: person.linkedin, words: "contact" },
  { group: "Links", title: "GitHub", text: "All my code", href: person.github, words: "contact" },
];

/** Shown before anything is typed. On small screens this also serves as the menu. */
const sections: Entry[] = [
  ["How my projects work", "Step-by-step pictures", "#overview"],
  ["Experience", "Two backend roles", "#work"],
  ["Skills & Technologies", "Tools I use", "#skills"],
  ["Education", "Degrees", "#education"],
].map(([title, text, href]) => ({ group: "Go to", title, text, href }));

export const suggestions: Entry[] = [
  ...entries.filter((e) => e.group === "Projects").slice(0, 3),
  ...sections,
  ...entries.filter((e) => e.group === "Links").slice(0, 2),
];

const clean = (s: string) => s.toLowerCase().replace(/[.\-/]/g, "");

/** 4: whole title, 3: start of a title word, 2: start of any other word, 1: inside the title. */
function score(entry: Entry, term: string): number {
  const title = clean(entry.title);
  const starts = (text: string) => text.split(/[\s,&()+]+/).some((w) => w.startsWith(term));
  if (title === term) return 4;
  if (title.startsWith(term) || starts(title)) return 3;
  if (starts(clean(`${entry.text} ${entry.group} ${entry.words ?? ""}`))) return 2;
  return term.length > 2 && title.includes(term) ? 1 : 0;
}

/** Entries that match every word typed, grouped, with the best group first. */
export function search(query: string): Entry[] {
  const terms = clean(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return suggestions;
  const found = entries
    .map((entry) => {
      const scores = terms.map((t) => score(entry, t));
      return { entry, score: scores.includes(0) ? 0 : scores.reduce((a, b) => a + b, 0) };
    })
    .filter((f) => f.score)
    .sort((a, b) => b.score - a.score);
  const groups = [...new Set(found.map((f) => f.entry.group))];
  return groups.flatMap((g) =>
    found
      .filter((f) => f.entry.group === g)
      .slice(0, 5)
      .map((f) => f.entry),
  );
}
