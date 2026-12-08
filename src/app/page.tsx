import { experience, projects, site, skills } from "@/content/site";

const nav = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

function SectionHeading({ id, label, title }: { id: string; label: string; title: string }) {
  return (
    <div className="mb-10">
      <p className="font-mono text-sm text-accent">{label}</p>
      <h2 id={id} className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}

function ArrowIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-subtle bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <a href="#top" className="font-semibold tracking-tight">
            {site.name}
          </a>
          <nav aria-label="Main" className="flex gap-5 text-sm text-muted sm:gap-8">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`transition-colors hover:text-foreground ${item.href === "#experience" ? "hidden sm:inline" : ""}`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto w-full max-w-5xl flex-1 px-6">
        {/* Hero */}
        <section className="py-24 sm:py-32">
          <p className="inline-flex items-center gap-2 rounded-full border border-subtle px-3 py-1 text-sm text-muted">
            <span className="size-2 rounded-full bg-emerald-500" aria-hidden />
            {site.availability}
          </p>
          <h1 className="mt-8 text-5xl font-semibold tracking-tight sm:text-7xl">
            {site.name}
          </h1>
          <p className="mt-3 text-xl text-muted sm:text-2xl">
            {site.role} · {site.location}
          </p>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed sm:text-xl">{site.tagline}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85"
            >
              See my work
            </a>
            <a
              href={`mailto:${site.email}`}
              className="rounded-full border border-subtle px-6 py-3 text-sm font-medium transition-colors hover:border-foreground"
            >
              Get in touch
            </a>
            {site.resumeUrl && (
              <a
                href={site.resumeUrl}
                className="rounded-full border border-subtle px-6 py-3 text-sm font-medium transition-colors hover:border-foreground"
              >
                Résumé
              </a>
            )}
          </div>
        </section>

        {/* About */}
        <section aria-labelledby="about" className="border-t border-subtle py-20">
          <SectionHeading id="about" label="01 — About" title="A bit about me" />
          <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
            <div className="space-y-5 text-lg leading-relaxed text-muted">
              {site.about.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-6">
              {skills.map((s) => (
                <div key={s.group}>
                  <h3 className="font-mono text-xs uppercase tracking-wider text-muted">{s.group}</h3>
                  <ul className="mt-3 space-y-1.5 text-sm">
                    {s.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section aria-labelledby="projects" className="border-t border-subtle py-20">
          <SectionHeading id="projects" label="02 — Projects" title="Selected work" />
          <div className="grid gap-6 md:grid-cols-2">
            {featured.map((p) => (
              <article
                key={p.title}
                className="flex flex-col rounded-2xl border border-subtle bg-card p-7 transition-colors hover:border-muted"
              >
                <h3 className="text-xl font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{p.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li key={t} className="rounded-full bg-subtle px-2.5 py-1 font-mono text-xs">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex gap-5 text-sm font-medium">
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-accent hover:underline">
                      Live site <ArrowIcon />
                    </a>
                  )}
                  {p.codeUrl && (
                    <a href={p.codeUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-accent hover:underline">
                      Source <ArrowIcon />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          {others.length > 0 && (
            <>
              <h3 className="mt-14 font-mono text-xs uppercase tracking-wider text-muted">More projects</h3>
              <ul className="mt-4 divide-y divide-subtle border-y border-subtle">
                {others.map((p) => {
                  const href = p.liveUrl ?? p.codeUrl;
                  return (
                    <li key={p.title} className="grid gap-2 py-5 sm:grid-cols-[12rem_1fr_auto] sm:items-baseline sm:gap-6">
                      <span className="font-medium">{p.title}</span>
                      <span className="text-muted">{p.description}</span>
                      {href && (
                        <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
                          View <ArrowIcon />
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </section>

        {/* Experience */}
        <section aria-labelledby="experience" className="border-t border-subtle py-20">
          <SectionHeading id="experience" label="03 — Experience" title="Where I've worked" />
          <ol className="space-y-10">
            {experience.map((job) => (
              <li key={job.role + job.company} className="grid gap-2 sm:grid-cols-[12rem_1fr] sm:gap-6">
                <span className="font-mono text-sm text-muted">{job.period}</span>
                <div>
                  <h3 className="text-lg font-semibold">
                    {job.role} <span className="font-normal text-muted">· {job.company}</span>
                  </h3>
                  <p className="mt-2 max-w-2xl leading-relaxed text-muted">{job.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Contact */}
        <section aria-labelledby="contact" className="border-t border-subtle py-24 text-center">
          <p className="font-mono text-sm text-accent">04 — Contact</p>
          <h2 id="contact" className="mx-auto mt-2 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Let&apos;s build something together.
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-lg text-muted">
            Have a project, a role, or just want to say hi? My inbox is open.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-10 inline-block rounded-full bg-foreground px-8 py-4 font-medium text-background transition-opacity hover:opacity-85"
          >
            {site.email}
          </a>
          <ul className="mt-10 flex justify-center gap-8 text-sm text-muted">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="hover:text-foreground">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="border-t border-subtle">
        <div className="mx-auto flex max-w-5xl flex-col justify-between gap-2 px-6 py-8 text-sm text-muted sm:flex-row">
          <p>
            © {site.year} {site.name}
          </p>
          <p>Built with Next.js · Deployed on Vercel</p>
        </div>
      </footer>
    </>
  );
}
