import Reveal from './Reveal'
import { Highlights, OutLink, Stack, Status } from './Pieces'
import { rfh } from '../../content/work'

export default function Rfh() {
    return (
        <article id="rfh" className="scroll-mt-24 border-t border-line pt-14 sm:pt-20">
            <Reveal className="flex flex-wrap items-baseline justify-between gap-4">
                <div className="flex items-baseline gap-5">
                    <span className="font-mono text-[12px] text-faint">{rfh.index}</span>
                    <h3 className="font-serif text-6xl leading-none tracking-tight sm:text-7xl">{rfh.name}</h3>
                </div>
                <div className="flex items-center gap-3">
                    <span className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-muted">{rfh.kicker}</span>
                    <Status>{rfh.status}</Status>
                </div>
            </Reveal>

            <Reveal delay={0.05}>
                <p className="mt-6 max-w-3xl font-serif text-[1.9rem] leading-[1.15] text-ink-2 sm:text-[2.3rem]">
                    {rfh.tagline}
                </p>
            </Reveal>

            <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
                <Reveal className="min-w-0 space-y-5 text-[16px] leading-relaxed text-ink-2">
                    {rfh.body.map((p) => (
                        <p key={p.slice(0, 24)}>{p}</p>
                    ))}
                    <div className="pt-4">
                        <Highlights items={rfh.highlights} />
                    </div>
                    <div className="flex flex-wrap items-center gap-6 pt-5">
                        <OutLink href={rfh.url}>Read the overview</OutLink>
                        <OutLink href={rfh.spec} subtle>Spec</OutLink>
                        <OutLink href={rfh.source} subtle>Source</OutLink>
                    </div>
                    <div className="pt-3">
                        <Stack items={rfh.stack} />
                    </div>
                </Reveal>

                <Reveal delay={0.1} className="min-w-0">
                    <ol className="relative space-y-0">
                        {rfh.lifecycle.map((item, i) => (
                            <li key={item.step} className="group relative grid grid-cols-[2.25rem_1fr] gap-4 pb-6 last:pb-0">
                                {i < rfh.lifecycle.length - 1 && (
                                    <span className="absolute left-[1.06rem] top-9 bottom-0 w-px bg-line" aria-hidden="true" />
                                )}
                                <span className="relative z-10 flex h-[2.15rem] w-[2.15rem] items-center justify-center rounded-full border border-line bg-card font-mono text-[11px] text-ink-2 transition-colors group-hover:border-signal group-hover:text-signal">
                                    {i + 1}
                                </span>
                                <div className="pt-1">
                                    <div className="font-serif text-[1.6rem] leading-none">{item.step}</div>
                                    <p className="mt-2 text-[14px] leading-snug text-muted">{item.detail}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </Reveal>
            </div>
        </article>
    )
}
