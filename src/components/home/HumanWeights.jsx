import Reveal from './Reveal'
import { OutLink, Stack, Status } from './Pieces'
import { humanWeights } from '../../content/work'

export default function HumanWeights() {
    return (
        <article id="human-weights" className="scroll-mt-24 border-t border-line pt-14 sm:pt-20">
            <Reveal className="flex flex-wrap items-baseline justify-between gap-4">
                <div className="flex items-baseline gap-5">
                    <span className="font-mono text-[12px] text-faint">{humanWeights.index}</span>
                    <h3 className="font-serif text-6xl leading-none tracking-tight sm:text-7xl">{humanWeights.name}</h3>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-muted">{humanWeights.kicker}</span>
                    <Status>{humanWeights.status}</Status>
                </div>
            </Reveal>

            <Reveal delay={0.05}>
                <p className="mt-6 max-w-3xl font-serif text-[1.9rem] leading-[1.15] text-ink-2 sm:text-[2.3rem]">
                    {humanWeights.tagline}
                </p>
            </Reveal>

            <Reveal className="mt-12">
                <figure>
                    <a
                        href={humanWeights.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Play Human Weights"
                        className="block overflow-hidden rounded-2xl border border-night-line bg-night shadow-[0_24px_60px_-30px_rgba(22,20,15,0.5)]"
                    >
                        <picture>
                            <source media="(max-width: 639px)" srcSet={humanWeights.shot.mobileSrc} width="804" height="1380" />
                            <img
                                src={humanWeights.shot.src}
                                alt={humanWeights.shot.alt}
                                width="2000"
                                height="1176"
                                loading="lazy"
                                decoding="async"
                                className="h-auto w-full"
                            />
                        </picture>
                    </a>
                    <figcaption className="mt-4 max-w-2xl text-[14px] leading-snug text-muted">{humanWeights.shot.caption}</figcaption>
                </figure>
            </Reveal>

            <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
                <Reveal className="min-w-0 space-y-5 text-[16px] leading-relaxed text-ink-2">
                    {humanWeights.body.map((p) => (
                        <p key={p.slice(0, 24)}>{p}</p>
                    ))}

                    <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
                        {humanWeights.stats.map((stat) => (
                            <div key={stat.label} className="bg-card px-4 py-4">
                                <dt className="sr-only">{stat.label}</dt>
                                <dd className="font-serif text-[1.9rem] leading-none text-ink">{stat.value}</dd>
                                <dd className="mt-2 text-[12.5px] leading-snug text-muted">{stat.label}</dd>
                            </div>
                        ))}
                    </dl>

                    <div className="flex flex-wrap items-center gap-6 pt-3">
                        <OutLink href={humanWeights.url}>Play a board</OutLink>
                        <OutLink href={humanWeights.benchmark} subtle>Benchmark</OutLink>
                    </div>
                    <div className="pt-3">
                        <Stack items={humanWeights.stack} />
                    </div>
                </Reveal>

                <Reveal delay={0.1} className="min-w-0">
                    <div className="overflow-hidden rounded-2xl border border-night-line bg-night shadow-[0_24px_60px_-30px_rgba(22,20,15,0.5)]">
                        <div className="flex items-center justify-between gap-4 border-b border-night-line px-4 py-3 font-mono text-[11px]">
                            <span className="text-night-text">{humanWeights.axesTitle}</span>
                            <span className="text-night-muted">{humanWeights.axesMeta}</span>
                        </div>
                        <ul className="divide-y divide-night-line">
                            {humanWeights.axes.map((axis) => (
                                <li key={axis.name} className="grid grid-cols-[1fr_auto] items-center gap-4 px-4 py-4">
                                    <div className="min-w-0">
                                        <div className="text-[14.5px] text-night-text">{axis.name}</div>
                                        <div className="mt-1 text-[13px] leading-snug text-night-muted">{axis.detail}</div>
                                    </div>
                                    <span className="rounded-md bg-night-2 px-2 py-1 font-mono text-[12px] text-ok">{axis.weight}%</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </Reveal>
            </div>
        </article>
    )
}
