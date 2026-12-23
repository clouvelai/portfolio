import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { ArrowUpRight, Lock } from 'lucide-react'
import SiteNav from '../SiteNav'
import { guides, readUnlocked } from '../../content/guides'

export default function GuideLibrary() {
    const [unlocked] = useState(readUnlocked)
    useEffect(() => {
        document.title = 'Learn AI · Samuel Clark'
        return () => {
            document.title = 'Samuel Clark · Director of AI'
        }
    }, [])

    return (
        <div className="min-h-screen">
            <SiteNav variant="interior" />
            <div className="relative overflow-hidden">

                <div className="relative max-w-3xl mx-auto px-6 pt-32 pb-28">
                    <motion.header
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                    >
                        <p className="font-mono text-[11.5px] tracking-[0.16em] uppercase text-signal">Field guides</p>
                        <h1 className="mt-4 font-serif text-6xl sm:text-7xl leading-none tracking-tight text-ink">Learn AI</h1>
                        <p className="mt-5 max-w-xl text-lg text-ink-2 leading-relaxed">
                            Seven interactive notes on how language models work, from a single dot product to the exam that scores them.
                        </p>
                        {!unlocked && (
                            <p className="mt-5 flex items-center gap-2 font-mono text-[12px] text-muted">
                                <Lock size={12} />
                                Chapter 01 is open to everyone. The rest are a private preview: ask me for the code.
                            </p>
                        )}
                    </motion.header>

                    <ol className="mt-14 border-t border-line">
                        {guides.map((guide, index) => (
                            <motion.li
                                key={guide.slug}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: 0.08 + index * 0.045, ease: 'easeOut' }}
                            >
                                <Link
                                    to={`/learn/${guide.slug}`}
                                    className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 sm:gap-8 py-6 sm:py-7 border-b border-line"
                                >
                                    <span className="font-mono text-[13px] tracking-wide text-faint transition-colors group-hover:text-signal">
                                        {guide.number}
                                    </span>
                                    <span className="min-w-0">
                                        <span className="block text-[1.35rem] sm:text-2xl font-semibold tracking-tight text-ink">
                                            {guide.title}
                                        </span>
                                        <span className="mt-1 block text-sm sm:text-[15px] font-light leading-relaxed text-muted">
                                            {guide.topic}
                                        </span>
                                    </span>
                                    {unlocked || guide.open ? (
                                        <ArrowUpRight
                                            size={18}
                                            className="text-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                                        />
                                    ) : (
                                        <Lock size={15} className="text-faint" aria-label="Needs the code" />
                                    )}
                                </Link>
                            </motion.li>
                        ))}
                    </ol>
                </div>
            </div>
        </div>
    )
}
