import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function SiteNav({ variant = 'home' }) {
    const [scrolled, setScrolled] = useState(false)
    const solid = variant === 'interior' || scrolled

    useEffect(() => {
        if (variant !== 'home') return undefined
        const handleScroll = () => setScrolled(window.scrollY > 40)
        handleScroll()
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [variant])

    const linkClass = 'hidden sm:inline text-[13.5px] text-muted hover:text-ink transition-colors'
    const sectionHref = (hash) => (variant === 'home' ? hash : `/${hash}`)

    return (
        <nav
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
                solid ? 'border-b border-line bg-paper/85 py-3.5 backdrop-blur-md' : 'border-b border-transparent bg-transparent py-6'
            }`}
        >
            <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6">
                {variant === 'home' ? (
                    <a href="#top" className="font-serif text-[1.45rem] leading-none tracking-tight text-ink">
                        Samuel Clark
                    </a>
                ) : (
                    <Link to="/" className="font-serif text-[1.45rem] leading-none tracking-tight text-ink">
                        Samuel Clark
                    </Link>
                )}
                <div className="flex items-center gap-5 sm:gap-8">
                    <a href={sectionHref('#work')} className={linkClass}>Work</a>
                    <a href={sectionHref('#principles')} className={linkClass}>Approach</a>
                    <a href={sectionHref('#experience')} className={linkClass}>Experience</a>
                    <Link to="/learn" className={variant === 'interior' ? 'text-[13.5px] text-ink' : 'text-[13.5px] text-muted hover:text-ink transition-colors'}>
                        Learn
                    </Link>
                    <a
                        href={sectionHref('#contact')}
                        className="rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-paper transition-colors hover:bg-ink-2"
                    >
                        Contact
                    </a>
                </div>
            </div>
        </nav>
    )
}
