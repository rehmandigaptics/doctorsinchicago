import { Crumbs, Kicker } from "./bits";

export type LegalSection = { id: string; title: string; body: string[] };

export function Legal({ title, intro, updated, sections }: { title: string; intro: string; updated: string; sections: LegalSection[] }) {
  return (
    <>
      <section className="bg-navy-900 pt-[72px] text-white">
        <div className="container-x py-14 lg:py-20" data-reveal="left">
          <Crumbs light trail={[{ label: title }]} /><Kicker light>Legal</Kicker>
          <h1 className="font-display text-[clamp(3rem,6.6vw,6.2rem)] leading-[0.95] text-white">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/65">{intro}</p>
          <p className="mt-4 text-sm text-white/50">Last updated {updated}</p>
        </div>
      </section>
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[260px_1fr] lg:py-24">
        <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-mute">On this page</p>
          <ol className="mt-4 border-t border-navy-900">{sections.map((s, i) => <li key={s.id} className="border-b border-line"><a href={`#${s.id}`} className="flex gap-3 py-3 text-sm text-mute transition hover:text-navy-900"><span className="tabular-nums text-clay">{String(i + 1).padStart(2, "0")}</span>{s.title}</a></li>)}</ol>
        </nav>
        <div className="max-w-3xl space-y-14">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-28">
              <h2 className="font-display text-4xl text-navy-900"><span className="mr-3 text-clay">{String(i + 1).padStart(2, "0")}</span>{s.title}</h2>
              {s.body.map((p, n) => <p key={n} className="mt-5 leading-relaxed text-mute">{p}</p>)}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
