import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import { SectionLabel } from './Pieces'
import { experience, profile } from '../../content/work'

export default function Experience() {
    return (
        <section id="experience" className="scroll-mt-20 border-t border-line px-6 py-24 sm:py-32">
            <div className="mx-auto grid max-w-[1200px] gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                <Reveal className="lg:sticky lg:top-28 lg:self-start">
                    <SectionLabel index="§3">Experience</SectionLabel>
                    <h2 className="mt-6 font-serif text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.02] tracking-[-0.01em]">
                        A decade of putting models into production.
                    </h2>
                    <p className="mt-6 max-w-sm text-[15.5px] leading-relaxed text-muted">
                        Ten years at DataRobot on the unglamorous half of AI: governance, monitoring, drift and the data
                        systems that keep thousands of models honest at enterprise scale. Now I lead AI at Trivelta.
                    </p>
                    <a
                        href={profile.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group mt-8 inline-flex items-center gap-1.5 text-[14.5px] font-medium text-ink underline decoration-line underline-offset-[6px] hover:decoration-signal"
                    >
                        Full history on LinkedIn
                        <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                </Reveal>

                <ol className="border-t border-line">
                    {experience.map((item, i) => (
                        <Reveal as="li" key={`${item.org}-${item.years}`} delay={i * 0.04} className="grid gap-2 border-b border-line py-7 sm:grid-cols-[8.5rem_1fr] sm:gap-8">
                            <span className="font-mono text-[12px] text-muted sm:pt-1.5">{item.years}</span>
                            <div>
                                <div className="flex flex-wrap items-baseline gap-x-3">
                                    <h3 className="font-serif text-[1.85rem] leading-none">{item.org}</h3>
                                    <span className="text-[14.5px] text-ink-2">{item.role}</span>
                                </div>
                                {item.roles && (
                                    <ol className="mt-5 space-y-5 border-l border-line pl-5">
                                        {item.roles.map((role) => (
                                            <li key={role.title} className="relative">
                                                <span className="absolute -left-[1.55rem] top-[0.5em] h-2 w-2 rounded-full border border-faint bg-paper" />
                                                <div className="flex flex-wrap items-baseline gap-x-3">
                                                    <span className="text-[15px] font-medium text-ink">{role.title}</span>
                                                    <span className="font-mono text-[11.5px] text-muted">{role.years}</span>
                                                </div>
                                                {role.points.length > 0 && (
                                                    <ul className="mt-2 space-y-1.5">
                                                        {role.points.map((point) => (
                                                            <li key={point.slice(0, 30)} className="text-[14.5px] leading-relaxed text-muted">{point}</li>
                                                        ))}
                                                    </ul>
                                                )}
                                            </li>
                                        ))}
                                    </ol>
                                )}
                                {item.points.length > 0 && (
                                    <ul className="mt-4 space-y-2">
                                        {item.points.map((point) => (
                                            <li key={point.slice(0, 30)} className="flex gap-3 text-[14.5px] leading-relaxed text-muted">
                                                <span className="mt-[0.7em] h-px w-3 shrink-0 bg-faint" />
                                                {point}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </Reveal>
                    ))}
                </ol>
            </div>
        </section>
    )
}
