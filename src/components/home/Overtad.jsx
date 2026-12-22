import Reveal from './Reveal'
import CodeCard from './CodeCard'
import { Highlights, OutLink, Stack, Status } from './Pieces'
import { overtad } from '../../content/work'

export default function Overtad() {
    return (
        <article id="overtad" className="scroll-mt-24 border-t border-line pt-14 sm:pt-20">
            <Reveal className="flex flex-wrap items-baseline justify-between gap-4">
                <div className="flex items-baseline gap-5">
                    <span className="font-mono text-[12px] text-faint">{overtad.index}</span>
                    <h3 className="font-serif text-6xl leading-none tracking-tight sm:text-7xl">{overtad.name}</h3>
                </div>
                <div className="flex items-center gap-3">
                    <span className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-muted">{overtad.kicker}</span>
                    <Status>{overtad.status}</Status>
                </div>
            </Reveal>

            <Reveal delay={0.05}>
                <p className="mt-6 max-w-3xl font-serif text-[1.9rem] leading-[1.15] text-ink-2 sm:text-[2.3rem]">
                    {overtad.tagline}
                </p>
            </Reveal>

            <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
                <Reveal className="min-w-0 space-y-5 text-[16px] leading-relaxed text-ink-2">
                    {overtad.body.map((p) => (
                        <p key={p.slice(0, 24)}>{p}</p>
                    ))}
                    <div className="pt-4">
                        <Highlights items={overtad.highlights} />
                    </div>
                    <div className="flex flex-wrap items-center gap-6 pt-5">
                        <OutLink href={overtad.url}>Visit overtad.com</OutLink>
                        <OutLink href="https://overtad.com/llms.txt" subtle>llms.txt</OutLink>
                        <OutLink href="https://overtad.com/.well-known/agent-ads.json" subtle>Rate card</OutLink>
                    </div>
                    <div className="pt-3">
                        <Stack items={overtad.stack} />
                    </div>
                </Reveal>

                <Reveal delay={0.1} className="min-w-0">
                    <CodeCard title="GET /api/v1/events" meta="what an agent receives" code={overtad.sample} />
                </Reveal>
            </div>

            <Reveal className="mt-14 rounded-2xl border border-line bg-card/70 p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h4 className="font-mono text-[11.5px] uppercase tracking-[0.16em] text-muted">The daily loop</h4>
                    <p className="max-w-xl text-[14px] leading-snug text-muted">{overtad.loopIntro}</p>
                </div>
                <ol className="mt-7 grid gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
                    {overtad.loop.map((item, i) => (
                        <li key={item.step} className="bg-card p-5">
                            <div className="flex items-center gap-2 font-mono text-[11px] text-faint">
                                <span className="text-signal">{String(i + 1).padStart(2, '0')}</span>
                                {i === overtad.loop.length - 1 && <span aria-hidden="true">↺</span>}
                            </div>
                            <div className="mt-3 font-serif text-2xl leading-none">{item.step}</div>
                            <p className="mt-2.5 text-[13.5px] leading-snug text-muted">{item.detail}</p>
                        </li>
                    ))}
                </ol>
            </Reveal>
        </article>
    )
}
