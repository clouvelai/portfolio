import { ArrowUpRight, Mail } from 'lucide-react'
import Reveal from './Reveal'
import { SectionLabel } from './Pieces'
import { profile } from '../../content/work'

const links = [
    { label: 'LinkedIn', href: profile.linkedin },
    { label: 'GitHub', href: profile.github },
    { label: 'Résumé', href: profile.resume },
]

export default function Contact() {
    return (
        <section id="contact" className="scroll-mt-20 border-t border-line px-6 py-24 sm:py-36">
            <div className="mx-auto max-w-[1200px]">
                <Reveal>
                    <SectionLabel index="§4">Contact</SectionLabel>
                    <h2 className="mt-8 max-w-5xl font-serif text-[clamp(3rem,7.5vw,6.5rem)] leading-[0.95] tracking-[-0.02em]">
                        Building agents, evals, or the infrastructure under them?{' '}
                        <em className="text-signal">Let&rsquo;s talk.</em>
                    </h2>
                </Reveal>
                <Reveal delay={0.08} className="mt-12 flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="max-w-md text-[16px] leading-relaxed text-ink-2">
                            I like comparing notes with people building in this space. Email is the fastest way to reach me.
                        </p>
                        <a
                            href={`mailto:${profile.email}`}
                            className="group mt-7 inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 text-[15px] font-medium text-paper transition-colors hover:bg-ink-2"
                        >
                            <Mail size={16} />
                            {profile.email}
                        </a>
                    </div>
                    <ul className="flex flex-wrap gap-x-7 gap-y-3">
                        {links.map((link) => (
                            <li key={link.label}>
                                <a
                                    href={link.href}
                                    target={link.href.startsWith('http') ? '_blank' : undefined}
                                    rel="noopener noreferrer"
                                    className="group inline-flex items-center gap-1 text-[15px] text-muted transition-colors hover:text-ink"
                                >
                                    {link.label}
                                    <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </div>
        </section>
    )
}
