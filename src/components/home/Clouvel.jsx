import Reveal from './Reveal'
import { OutLink, Stack, Status } from './Pieces'
import { clouvel } from '../../content/work'

export default function Clouvel() {
    return (
        <article id="clouvel" className="scroll-mt-24 border-t border-line pt-14 sm:pt-20">
            <Reveal className="flex flex-wrap items-baseline justify-between gap-4">
                <div className="flex items-baseline gap-5">
                    <span className="font-mono text-[12px] text-faint">{clouvel.index}</span>
                    <h3 className="font-serif text-6xl leading-none tracking-tight sm:text-7xl">{clouvel.name}</h3>
                </div>
                <div className="flex items-center gap-3">
                    <span className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-muted">{clouvel.kicker}</span>
                    <Status>{clouvel.status}</Status>
                </div>
            </Reveal>

            <Reveal delay={0.05}>
                <p className="mt-6 max-w-3xl font-serif text-[1.9rem] leading-[1.15] text-ink-2 sm:text-[2.3rem]">
                    {clouvel.tagline}
                </p>
            </Reveal>

            <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
                <Reveal className="min-w-0 space-y-5 text-[16px] leading-relaxed text-ink-2">
                    {clouvel.body.map((p) => (
                        <p key={p.slice(0, 24)}>{p}</p>
                    ))}

                    <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
                        {clouvel.stats.map((stat) => (
                            <div key={stat.label} className="bg-card px-4 py-4">
                                <dt className="sr-only">{stat.label}</dt>
                                <dd className="font-serif text-[1.9rem] leading-none text-ink">{stat.value}</dd>
                                <dd className="mt-2 text-[12.5px] leading-snug text-muted">{stat.label}</dd>
                            </div>
                        ))}
                    </dl>
                    <p className="font-mono text-[11px] text-faint">{clouvel.statsNote}</p>

                    <div className="flex flex-wrap items-center gap-6 pt-3">
                        <OutLink href={clouvel.url}>See the gallery</OutLink>
                        <OutLink href={clouvel.studio} subtle>Clouvel Studio</OutLink>
                    </div>
                    <div className="pt-3">
                        <Stack items={clouvel.stack} />
                    </div>
                </Reveal>

                <Reveal delay={0.1} className="min-w-0">
                    <div className="overflow-hidden rounded-2xl border border-night-line bg-night shadow-[0_24px_60px_-30px_rgba(22,20,15,0.5)]">
                        <div className="flex items-center justify-between gap-4 border-b border-night-line px-4 py-3 font-mono text-[11px]">
                            <span className="text-night-text">discovery agent · scoring</span>
                            <span className="text-night-muted">potential / 10</span>
                        </div>
                        <ul className="divide-y divide-night-line">
                            {clouvel.scored.map((row) => (
                                <li key={row.title} className="grid grid-cols-[1fr_auto] items-center gap-4 px-4 py-3">
                                    <div className="min-w-0">
                                        <div className="truncate text-[13.5px] text-night-text">{row.title}</div>
                                        <div className="mt-0.5 font-mono text-[11px] text-night-muted">{row.sub}</div>
                                    </div>
                                    <span className="rounded-md bg-night-2 px-2 py-1 font-mono text-[12px] text-ok">{row.potential}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                </Reveal>
            </div>

            <Reveal className="mt-14">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h4 className="font-mono text-[11.5px] uppercase tracking-[0.16em] text-muted">From the gallery</h4>
                    <span className="font-mono text-[11px] text-faint">Painted by Clouvel from the thread named under each piece</span>
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                    {clouvel.gallery.map((piece) => (
                        <figure key={piece.src} className="group overflow-hidden rounded-2xl border border-line bg-card">
                            <div className="aspect-square overflow-hidden bg-paper-2">
                                <img
                                    src={piece.src}
                                    alt={`${piece.title}, an impressionist-style painting by Clouvel`}
                                    width="720"
                                    height="720"
                                    loading="lazy"
                                    decoding="async"
                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                                />
                            </div>
                            <figcaption className="px-4 py-3.5">
                                <div className="font-serif text-[1.2rem] leading-tight">{piece.title}</div>
                                <div className="mt-1 font-mono text-[11px] text-muted">{piece.sub}</div>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </Reveal>

            <Reveal className="mt-10 rounded-2xl border border-line bg-card/70 p-6 sm:p-8">
                <h4 className="font-mono text-[11.5px] uppercase tracking-[0.16em] text-muted">The pipeline</h4>
                <ol className="mt-7 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
                    {clouvel.pipeline.map((item, i) => (
                        <li key={item.step} className="bg-card p-5">
                            <span className="font-mono text-[11px] text-signal">{String(i + 1).padStart(2, '0')}</span>
                            <div className="mt-3 font-serif text-2xl leading-none">{item.step}</div>
                            <p className="mt-2.5 text-[13.5px] leading-snug text-muted">{item.detail}</p>
                        </li>
                    ))}
                </ol>
            </Reveal>
        </article>
    )
}
