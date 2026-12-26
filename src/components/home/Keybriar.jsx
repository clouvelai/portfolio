import Reveal from './Reveal'
import KeybriarChain from './KeybriarChain'
import { Highlights, OutLink, Stack, Status } from './Pieces'
import { keybriar } from '../../content/work'

// The picture is drawn with the key on the right, open sky on the left and hedge below. Wide screens
// set the chain card in the sky. Phones zoom in on the key and set the card over the hedge.
function Scene() {
    const { art, chain } = keybriar
    return (
        <div className="relative overflow-hidden rounded-2xl border border-line bg-[#2a6b47] md:flex md:min-h-[500px] md:items-center md:p-5 lg:min-h-[540px] lg:p-8 xl:min-h-[620px] xl:p-12">
            <img
                src={art.src}
                alt={art.alt}
                width="1440"
                height="900"
                loading="lazy"
                decoding="async"
                className="absolute right-0 top-0 h-auto w-[200%] max-w-none sm:w-[150%] md:h-full md:w-full md:object-cover md:object-[100%_15%]"
            />
            <div className="relative px-2 pb-2 pt-[96%] sm:px-8 sm:pb-8 sm:pt-[72%] md:p-0">
                <KeybriarChain chain={chain} className="md:w-[352px] lg:w-[410px] xl:w-[460px]" />
            </div>
        </div>
    )
}

// The frame sets the size, not the file, so a new screenshot can be any shape. The column is
// widest between the sm and lg breakpoints, which is where the wide screenshot is readable.
function Board() {
    const { shot } = keybriar
    return (
        <figure>
            <div className="relative overflow-hidden rounded-2xl border border-line bg-paper-2 px-4 pt-4 sm:px-6 sm:pt-6 lg:px-14 lg:pt-12 xl:px-20">
                <picture className="block aspect-[4/5] overflow-hidden rounded-t-lg shadow-[0_18px_50px_-20px_rgba(22,20,15,0.45)] ring-1 ring-ink/10 sm:aspect-[2/1] lg:aspect-[6/7] xl:aspect-[13/14]">
                    <source media="(min-width: 640px) and (max-width: 1023px)" srcSet={shot.src} />
                    <img src={shot.narrowSrc} alt={shot.alt} loading="lazy" decoding="async" className="h-full w-full object-cover object-left-top" />
                </picture>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-paper-2 to-transparent" aria-hidden="true" />
            </div>
            <figcaption className="mt-4 max-w-2xl text-[14px] leading-snug text-muted">{shot.caption}</figcaption>
        </figure>
    )
}

function Roadmap() {
    const groups = ['Today', 'Next']
        .map((when) => ({ when, items: keybriar.roadmap.filter((item) => item.when === when) }))
        .filter((group) => group.items.length > 0)

    return (
        <div className="divide-y divide-line rounded-2xl border border-line bg-card/70 px-6 sm:px-8">
            {groups.map(({ when, items }) => (
                <section key={when} className="grid gap-x-8 gap-y-4 py-6 sm:py-7 lg:grid-cols-[8rem_1fr]">
                    <h4 className="flex items-center gap-2.5 self-start font-mono text-[11.5px] uppercase tracking-[0.16em] text-muted lg:pt-1.5">
                        <span className={`h-1.5 w-1.5 rounded-full ${when === 'Today' ? 'bg-ok' : 'ring-1 ring-signal'}`} />
                        {when}
                    </h4>
                    <ul className="space-y-4 sm:space-y-3">
                        {items.map((item) => (
                            <li key={item.title} className="grid gap-x-8 gap-y-1 sm:grid-cols-[13rem_1fr] sm:items-baseline">
                                <span className="font-serif text-[1.45rem] leading-tight">{item.title}</span>
                                <span className="text-[14px] leading-snug text-muted">{item.detail}</span>
                            </li>
                        ))}
                    </ul>
                </section>
            ))}
        </div>
    )
}

export default function Keybriar() {
    return (
        <article id="keybriar" className="scroll-mt-24 border-t border-line pt-14 sm:pt-20">
            <Reveal className="flex flex-wrap items-baseline justify-between gap-4">
                <div className="flex items-baseline gap-5">
                    <span className="font-mono text-[12px] text-faint">{keybriar.index}</span>
                    <h3 className="font-serif text-6xl leading-none tracking-tight sm:text-7xl">{keybriar.name}</h3>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-muted">{keybriar.kicker}</span>
                    <Status>{keybriar.status}</Status>
                </div>
            </Reveal>

            <Reveal delay={0.05}>
                <p className="mt-6 max-w-3xl font-serif text-[1.9rem] leading-[1.15] text-ink-2 sm:text-[2.3rem]">
                    {keybriar.tagline}
                </p>
            </Reveal>

            <Reveal className="mt-12">
                <Scene />
            </Reveal>

            <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
                <Reveal className="min-w-0 space-y-5 text-[16px] leading-relaxed text-ink-2">
                    {keybriar.body.map((p) => (
                        <p key={p.slice(0, 24)}>{p}</p>
                    ))}
                    <div className="pt-4">
                        <Highlights items={keybriar.highlights} />
                    </div>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-5">
                        {keybriar.links.map((link, i) => (
                            <OutLink key={link.href} href={link.href} subtle={i > 0}>{link.label}</OutLink>
                        ))}
                    </div>
                    <div className="pt-3">
                        <Stack items={keybriar.stack} />
                    </div>
                </Reveal>

                <Reveal delay={0.1} className="min-w-0">
                    <Board />
                </Reveal>
            </div>

            <Reveal className="mt-14">
                <Roadmap />
            </Reveal>
        </article>
    )
}
