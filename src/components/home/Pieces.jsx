import { ArrowUpRight } from 'lucide-react'

export function SectionLabel({ index, children }) {
    return (
        <div className="flex items-center gap-3 font-mono text-[11.5px] uppercase tracking-[0.16em] text-muted">
            <span className="text-signal">{index}</span>
            <span className="h-px w-8 bg-line" />
            <span>{children}</span>
        </div>
    )
}

export function Status({ children }) {
    return (
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 font-mono text-[11px] text-ink-2">
            <span className="live-dot h-1.5 w-1.5 rounded-full bg-ok" />
            {children}
        </span>
    )
}

export function Highlights({ items }) {
    return (
        <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
            {items.map((item) => (
                <li key={item} className="flex gap-3 text-[14.5px] leading-snug text-ink-2">
                    <span className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-signal" />
                    {item}
                </li>
            ))}
        </ul>
    )
}

export function Stack({ items }) {
    return (
        <div className="flex flex-wrap gap-1.5">
            {items.map((item) => (
                <span key={item} className="rounded-md border border-line px-2 py-1 font-mono text-[11px] text-muted">
                    {item}
                </span>
            ))}
        </div>
    )
}

export function OutLink({ href, children, subtle = false }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`group inline-flex items-center gap-1.5 text-[14.5px] font-medium transition-colors ${
                subtle ? 'text-muted hover:text-ink' : 'text-ink underline decoration-line decoration-1 underline-offset-[6px] hover:decoration-signal'
            }`}
        >
            {children}
            <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
    )
}
