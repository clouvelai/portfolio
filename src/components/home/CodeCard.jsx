// A dark code panel with a tiny JSON highlighter (keys, strings, literals).
function highlight(source) {
    const pattern = /("(?:[^"\\]|\\.)*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?)/g
    const out = []
    let last = 0
    let match
    let key = 0
    while ((match = pattern.exec(source))) {
        if (match.index > last) out.push(source.slice(last, match.index))
        if (match[1] && match[2]) {
            out.push(<span key={key++} className="text-night-text">{match[1]}</span>, match[2])
        } else if (match[1]) {
            out.push(<span key={key++} className="text-[#C9B98F]">{match[1]}</span>)
        } else if (match[3]) {
            out.push(<span key={key++} className="text-signal">{match[3]}</span>)
        } else {
            out.push(<span key={key++} className="text-[#9DB7D9]">{match[4]}</span>)
        }
        last = pattern.lastIndex
    }
    out.push(source.slice(last))
    return out
}

export default function CodeCard({ title, meta, code }) {
    return (
        <div className="overflow-hidden rounded-2xl border border-night-line bg-night shadow-[0_24px_60px_-30px_rgba(22,20,15,0.5)]">
            <div className="flex items-center justify-between gap-4 border-b border-night-line px-4 py-3 font-mono text-[11px]">
                <span className="truncate text-night-text">{title}</span>
                {meta && <span className="shrink-0 text-night-muted">{meta}</span>}
            </div>
            <pre className="overflow-x-auto px-4 py-4 font-mono text-[11.5px] leading-[1.7] text-night-muted sm:text-[12px]">
                <code>{highlight(code)}</code>
            </pre>
        </div>
    )
}
