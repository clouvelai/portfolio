import Reveal from './Reveal'
import { stats } from '../../content/work'

export default function Stats() {
    return (
        <section aria-label="At a glance" className="border-y border-line bg-paper-2/40 px-6">
            <div className="mx-auto grid max-w-[1200px] grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, i) => (
                    <Reveal
                        key={stat.value}
                        delay={i * 0.06}
                        className={`py-9 pr-6 sm:py-11 ${i % 2 === 1 ? 'pl-6 border-l border-line' : ''} ${i >= 2 ? 'border-t border-line lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l lg:pl-6' : ''}`}
                    >
                        <div className="font-serif text-[2.6rem] leading-none tracking-tight text-ink sm:text-5xl">{stat.value}</div>
                        <p className="mt-3 max-w-[16rem] text-[13.5px] leading-snug text-muted">{stat.label}</p>
                    </Reveal>
                ))}
            </div>
        </section>
    )
}
