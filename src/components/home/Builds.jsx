import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import { Stack } from './Pieces'
import { builds } from '../../content/work'

export default function Builds() {
    return (
        <div className="border-t border-line pt-14 sm:pt-20">
            <Reveal className="flex flex-wrap items-baseline justify-between gap-4">
                <h3 className="font-serif text-4xl leading-none tracking-tight sm:text-5xl">More builds</h3>
                <p className="max-w-md text-[14.5px] text-muted">Smaller products and experiments: decision APIs, reinforcement learning, evolution and AI for kids.</p>
            </Reveal>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {builds.map((build, i) => (
                    <Reveal key={build.name} delay={i * 0.06}>
                        <a
                            href={build.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex h-full flex-col rounded-2xl border border-line bg-card/70 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink/25 hover:bg-card hover:shadow-[0_18px_40px_-24px_rgba(22,20,15,0.35)]"
                        >
                            <div className="flex items-start justify-between gap-4">
                                <h4 className="font-serif text-[2rem] leading-none">{build.name}</h4>
                                <ArrowUpRight size={17} className="mt-1 text-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                            </div>
                            <p className="mt-3 text-[14.5px] font-medium leading-snug text-ink">{build.tagline}</p>
                            <p className="mt-3 flex-1 text-[14px] leading-relaxed text-muted">{build.description}</p>
                            <div className="mt-6">
                                <Stack items={build.tags} />
                            </div>
                        </a>
                    </Reveal>
                ))}
            </div>
        </div>
    )
}
