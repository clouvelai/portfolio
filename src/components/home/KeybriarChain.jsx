import { useEffect, useState } from 'react'
import { EyeOff, Lock, LockOpen, Undo2 } from 'lucide-react'

// The site's signal color, lifted so small type stays readable on the dark card.
const ALERT = 'text-[#EC6B40]'

const short = (hash) => hash?.slice(0, 7) ?? '\u00b7'.repeat(7)

async function sha256(text) {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
    return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

// Each hash covers the entry and the hash before it. The first follows 64 zeros.
async function hashChain(entries) {
    const hashes = []
    let prev = '0'.repeat(64)
    for (const entry of entries) {
        prev = await sha256(`${prev}${entry.verb} ${entry.target}`)
        hashes.push(prev)
    }
    return hashes
}

// The full chain, then the chain as it reads with each entry left out.
function everyChain(entries) {
    return Promise.all([hashChain(entries), ...entries.map((_, gap) => hashChain(entries.filter((_, i) => i !== gap)))])
}

export default function KeybriarChain({ chain, className = '' }) {
    const { entries } = chain
    const [chains, setChains] = useState(null)
    const [hidden, setHidden] = useState(null)

    useEffect(() => {
        if (!globalThis.crypto?.subtle) return undefined
        let current = true
        everyChain(entries).then((result) => {
            if (current) setChains(result)
        })
        return () => {
            current = false
        }
    }, [entries])

    const broken = hidden !== null
    const sealed = chains?.[0]
    const shown = chains?.[broken ? hidden + 1 : 0]
    const state = broken ? chain.broken : chain.intact
    const SealIcon = broken ? LockOpen : Lock

    return (
        <div className={`overflow-hidden rounded-2xl border border-night-line bg-night shadow-[0_24px_60px_-30px_rgba(22,20,15,0.5)] ${className}`}>
            <div className="flex items-center justify-between gap-4 border-b border-night-line px-4 py-3 font-mono text-[11px]">
                <span className="text-night-text">{chain.title}</span>
                <span className="shrink-0 text-night-muted">{chain.meta}</span>
            </div>

            <p className="px-4 pt-4 text-[13.5px] leading-snug text-balance text-night-muted">{chain.prompt}</p>

            <ol className="py-2">
                {entries.map((entry, i) => {
                    const gone = i === hidden
                    const changed = broken && i > hidden
                    const hash = shown?.[changed ? i - 1 : i]
                    return (
                        <li key={`${entry.verb} ${entry.target}`} className="relative">
                            {i > 0 && (
                                <span
                                    aria-hidden="true"
                                    className={`absolute bottom-1/2 left-[1.375rem] z-10 h-full w-px -translate-x-1/2 transition-colors duration-300 ${
                                        gone || i - 1 === hidden ? 'bg-transparent' : changed ? 'bg-signal/60' : 'bg-night-line'
                                    }`}
                                />
                            )}
                            <button
                                type="button"
                                disabled={!chains}
                                aria-pressed={gone}
                                aria-label={`Hide entry ${i + 1}: ${entry.verb} ${entry.target}`}
                                onClick={() => setHidden(gone ? null : i)}
                                className="group relative flex min-h-11 w-full items-center gap-2.5 px-4 text-left font-mono text-[11.5px] sm:text-[12px] transition-colors enabled:cursor-pointer enabled:hover:bg-night-2 focus-visible:bg-night-2 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-night-text"
                            >
                                <span
                                    aria-hidden="true"
                                    className={`relative z-20 h-3 w-3 shrink-0 rounded-full border-[3px] border-night transition-colors duration-300 ${
                                        gone ? 'bg-night-line' : changed ? 'bg-signal' : 'bg-ok'
                                    }`}
                                />
                                <span className={`min-w-0 flex-1 truncate transition-opacity duration-300 ${gone ? 'line-through opacity-45' : ''}`}>
                                    <span className="text-night-muted">{entry.verb} </span>
                                    <span className="text-night-text">{entry.target}</span>
                                </span>
                                {gone ? (
                                    <span className="flex shrink-0 items-center gap-2 text-night-text">
                                        {chain.restore}
                                        <Undo2 size={13} aria-hidden="true" />
                                    </span>
                                ) : (
                                    <span className="flex shrink-0 items-center gap-2">
                                        <span
                                            key={hash}
                                            className={`motion-safe:animate-[fadein_.35s_ease-out_both] ${changed ? ALERT : 'text-night-muted'}`}
                                            style={changed ? { animationDelay: `${(i - hidden) * 70}ms` } : undefined}
                                        >
                                            {short(hash)}
                                        </span>
                                        <EyeOff
                                            size={13}
                                            aria-hidden="true"
                                            className="text-night-muted/60 transition-colors group-hover:text-night-text group-focus-visible:text-night-text"
                                        />
                                    </span>
                                )}
                            </button>
                        </li>
                    )
                })}
            </ol>

            <div className="border-t border-night-line px-4 py-4">
                <div className="flex items-start justify-between gap-4">
                    <p role="status" className={`flex items-center gap-2.5 text-[15px] font-medium leading-snug ${broken ? ALERT : 'text-ok'}`}>
                        <SealIcon size={16} aria-hidden="true" className="shrink-0" />
                        {state.label}
                    </p>
                    <dl className="grid shrink-0 grid-cols-[auto_auto] gap-x-2.5 gap-y-0.5 font-mono text-[11px] text-night-muted">
                        <dt>sealed</dt>
                        <dd>{short(sealed?.at(-1))}</dd>
                        <dt>now</dt>
                        <dd className={broken ? ALERT : 'text-ok'}>{short(shown?.at(-1))}</dd>
                    </dl>
                </div>
                <p role="status" className="mt-2 text-[13px] leading-snug text-night-muted">{state.detail}</p>
                <p className="mt-3 font-mono text-[11px] text-night-muted">{chain.note}</p>
            </div>
        </div>
    )
}
