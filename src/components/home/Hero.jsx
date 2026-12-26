// eslint-disable-next-line no-unused-vars
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import RfhTrace from './RfhTrace'
import { profile } from '../../content/work'

const ease = [0.22, 1, 0.36, 1]

export default function Hero() {
    const reduce = useReducedMotion()
    const rise = (delay) => ({
        initial: reduce ? false : { opacity: 0, y: 22 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.9, delay, ease },
    })

    return (
        <section id="top" className="relative overflow-hidden px-6 pt-28 pb-20 sm:pt-36 lg:pb-24">
            <div className="rule-grid pointer-events-none absolute inset-0 -z-10" />

            <div className="mx-auto grid w-full max-w-[1200px] items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
                <div className="min-w-0">
                    <motion.div {...rise(0)} className="mb-8 flex items-center gap-3">
                        <img
                            src="/headshot.webp"
                            alt="Samuel Clark"
                            width="44"
                            height="44"
                            className="h-11 w-11 rounded-full object-cover ring-1 ring-line"
                            style={{ objectPosition: 'center 15%' }}
                        />
                        <div className="font-mono text-[12px] leading-tight text-muted">
                            <div className="text-ink">{profile.name}</div>
                            <div>{profile.role} · {profile.location}</div>
                        </div>
                    </motion.div>

                    <motion.h1
                        {...rise(0.08)}
                        className="font-serif text-[clamp(2.75rem,5.6vw,5.1rem)] leading-[0.98] tracking-[-0.015em] text-ink"
                    >
                        I build agents that work in the real world,{' '}
                        <em className="text-signal">and the systems that keep them honest.</em>
                    </motion.h1>

                    <motion.p {...rise(0.18)} className="mt-8 max-w-[35rem] text-[1.075rem] leading-relaxed text-ink-2">
                        I&rsquo;m Director of AI at Trivelta, leading the move to an AI-first engineering org. Before that I spent ten years at DataRobot, most recently as
                        Director of Engineering for MLOps, scaling model monitoring to billions of predictions a day. On my
                        own time I build agent-native products: a record of what coding agents did and which credentials
                        they used, an ad network agents can trust, an open protocol for agents to hire people, and an
                        illustrator that paints Reddit.
                    </motion.p>

                    <motion.div {...rise(0.26)} className="mt-10 flex flex-wrap items-center gap-3">
                        <a
                            href="#work"
                            className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[15px] font-medium text-paper transition-colors hover:bg-ink-2"
                        >
                            See the work
                            <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" />
                        </a>
                        <a
                            href={profile.resume}
                            className="group inline-flex items-center gap-2 rounded-full border border-line bg-card/60 px-6 py-3.5 text-[15px] font-medium text-ink transition-colors hover:border-ink/30"
                        >
                            Résumé
                            <ArrowUpRight size={16} className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </a>
                    </motion.div>

                    <motion.p {...rise(0.34)} className="mt-8 flex items-center gap-2.5 font-mono text-[12px] text-muted">
                        <span className="live-dot h-2 w-2 rounded-full bg-ok" />
                        {profile.availability}
                    </motion.p>
                </div>

                <motion.div {...rise(0.3)} className="w-full min-w-0 lg:pl-4">
                    <RfhTrace />
                </motion.div>
            </div>
        </section>
    )
}
