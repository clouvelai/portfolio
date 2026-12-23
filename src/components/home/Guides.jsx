import { Link } from 'react-router-dom'
import { ArrowUpRight, Lock } from 'lucide-react'
import Reveal from './Reveal'
import ScaleDemo from './ScaleDemo'
import { guides } from '../../content/guides'
import { guidesFeature } from '../../content/work'

export default function Guides() {
    return (
        <article id="learn" className="scroll-mt-24">
            <div className="overflow-hidden rounded-3xl bg-night text-night-text">
                <div className="grid gap-12 p-7 sm:p-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
                    <Reveal className="min-w-0">
                        <div className="flex items-baseline gap-5">
                            <span className="font-mono text-[12px] text-night-muted">{guidesFeature.index}</span>
                            <h3 className="font-serif text-6xl leading-none tracking-tight sm:text-7xl">{guidesFeature.name}</h3>
                        </div>
                        <p className="mt-6 font-serif text-[1.75rem] leading-[1.18] text-night-text/90 sm:text-[2rem]">
                            {guidesFeature.tagline}
                        </p>
                        <p className="mt-6 max-w-md text-[15.5px] leading-relaxed text-night-muted">{guidesFeature.body}</p>
                        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                            <Link
                                to={guidesFeature.openHref}
                                className="group inline-flex items-center gap-2 rounded-full bg-night-text px-5 py-3 text-[14.5px] font-medium text-night transition-colors hover:bg-white"
                            >
                                Read chapter 01: Attention
                                <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </Link>
                            <Link to={guidesFeature.href} className="text-[14.5px] text-night-text underline decoration-night-line underline-offset-4 transition-colors hover:decoration-night-text">
                                All seven guides
                            </Link>
                        </div>
                        <p className="mt-4 flex items-center gap-2 font-mono text-[11px] text-night-muted">
                            <Lock size={12} />
                            {guidesFeature.status}
                        </p>
                    </Reveal>

                    <Reveal delay={0.08} className="min-w-0">
                        <ol className="border-t border-night-line">
                            {guides.map((guide) => (
                                <li key={guide.slug} className="grid grid-cols-[2.25rem_1fr] items-baseline gap-4 border-b border-night-line py-4">
                                    <span className="font-mono text-[12px] text-signal">{guide.number}</span>
                                    <span>
                                        <span className="block text-[1.15rem] font-medium tracking-tight">{guide.title}</span>
                                        <span className="mt-0.5 block text-[13.5px] text-night-muted">{guide.topic}</span>
                                    </span>
                                </li>
                            ))}
                        </ol>
                    </Reveal>
                </div>
                <Reveal className="px-4 pb-4 sm:px-6 sm:pb-6 lg:px-12 lg:pb-12">
                    <ScaleDemo />
                </Reveal>
            </div>
        </article>
    )
}
