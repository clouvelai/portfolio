import Reveal from './Reveal'
import { SectionLabel } from './Pieces'
import { principles } from '../../content/work'

export default function Principles() {
    return (
        <section id="principles" className="scroll-mt-20 border-t border-line bg-paper-2/40 px-6 py-24 sm:py-32">
            <div className="mx-auto max-w-[1200px]">
                <Reveal>
                    <SectionLabel index="§2">How I build</SectionLabel>
                    <h2 className="mt-6 max-w-3xl font-serif text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.02] tracking-[-0.01em]">
                        Autonomy is only useful if people can trust it.
                    </h2>
                </Reveal>
                <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
                    {principles.map((item, i) => (
                        <Reveal key={item.title} delay={i * 0.05} className="bg-paper p-7 sm:p-10">
                            <span className="font-mono text-[11.5px] text-signal">{String(i + 1).padStart(2, '0')}</span>
                            <h3 className="mt-4 font-serif text-[2rem] leading-[1.05]">{item.title}</h3>
                            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">{item.body}</p>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
