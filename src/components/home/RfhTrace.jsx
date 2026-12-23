import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

const STEPS = ['Discover', 'Request', 'Accept', 'Work', 'Review', 'Receipt']

// The reference demo in rfh/python/examples/demo.py, replayed. Mock payments, synthetic proof.
const LINES = [
    { kind: 'cmd', step: 0, text: 'hire observe "Is the bakery on Grand St open?"' },
    { kind: 'req', step: 0, method: 'GET', path: '/.well-known/rfh.json', code: 200 },
    { kind: 'note', step: 0, text: 'provider Demo Errands · kinds [observe]' },
    { kind: 'req', step: 1, method: 'POST', path: '/rfh/v1/requests', code: 201 },
    { kind: 'note', step: 1, text: 'quoted $8.00 · ~30 min · policy ok' },
    { kind: 'req', step: 2, method: 'POST', path: '/requests/{id}/accept', code: 402 },
    { kind: 'note', step: 2, text: 'x402 exact · USDC on Base · pay and retry' },
    { kind: 'req', step: 2, method: 'POST', path: '/requests/{id}/accept', code: 200, extra: 'X-PAYMENT' },
    { kind: 'note', step: 3, text: 'state open → assigned → submitted' },
    { kind: 'proof', step: 3, text: 'door_photo sha256:a3f1…  is_open "open"' },
    { kind: 'req', step: 4, method: 'POST', path: '/requests/{id}/review', code: 200, extra: 'approve' },
    { kind: 'note', step: 4, text: 'state approved → completed' },
    { kind: 'ok', step: 5, text: 'receipt signed · ed25519 signature valid' },
]

function codeColor(code) {
    if (code === 402) return 'text-signal'
    return 'text-ok'
}

function Line({ line }) {
    if (line.kind === 'cmd') {
        return (
            <div className="text-night-text">
                <span className="text-signal">agent</span>
                <span className="text-night-muted"> ❯ </span>
                {line.text}
            </div>
        )
    }
    if (line.kind === 'req') {
        return (
            <div className="flex items-baseline gap-3">
                <span className="w-10 shrink-0 text-night-muted">{line.method}</span>
                <span className="min-w-0 flex-1 truncate text-night-text">
                    {line.path}
                    {line.extra && <span className="text-night-muted"> {line.extra}</span>}
                </span>
                <span className={`shrink-0 tabular-nums ${codeColor(line.code)}`}>{line.code}</span>
            </div>
        )
    }
    if (line.kind === 'proof') {
        return (
            <div className="pl-[3.25rem] text-night-text/90">
                <span className="text-night-muted">proof </span>
                {line.text}
            </div>
        )
    }
    if (line.kind === 'ok') {
        return (
            <div className="text-ok">
                <span>✓ </span>
                {line.text}
            </div>
        )
    }
    return <div className="pl-[3.25rem] text-night-muted">{line.text}</div>
}

export default function RfhTrace() {
    const reduce = useReducedMotion()
    // Open partway through, so the first glance already shows the protocol at work.
    const [shown, setShown] = useState(reduce ? LINES.length : 5)

    useEffect(() => {
        if (reduce) return undefined
        const done = shown >= LINES.length
        const wait = done ? 5200 : shown === 1 ? 900 : 620
        const timer = setTimeout(() => setShown(done ? 1 : shown + 1), wait)
        return () => clearTimeout(timer)
    }, [shown, reduce])

    const current = shown === 0 ? -1 : LINES[Math.min(shown, LINES.length) - 1].step

    return (
        <figure className="relative">
            <div className="absolute -inset-3 -z-10 rounded-[28px] bg-gradient-to-br from-signal/15 via-transparent to-transparent blur-2xl" />
            <div className="overflow-hidden rounded-2xl border border-night-line bg-night shadow-[0_30px_80px_-30px_rgba(22,20,15,0.55)]">
                <div className="flex items-center justify-between border-b border-night-line px-4 py-3">
                    <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-night-line" />
                        <span className="h-2.5 w-2.5 rounded-full bg-night-line" />
                        <span className="h-2.5 w-2.5 rounded-full bg-night-line" />
                    </div>
                    <span className="font-mono text-[11px] tracking-wide text-night-muted">rfh 0.1 · reference demo</span>
                </div>

                <ol className="grid grid-cols-6 border-b border-night-line" aria-label="RFH lifecycle">
                    {STEPS.map((step, i) => (
                        <li
                            key={step}
                            className={`relative px-1 py-2.5 text-center font-mono text-[10px] uppercase tracking-[0.12em] transition-colors duration-500 sm:text-[10.5px] ${
                                i === current ? 'text-night-text' : i < current ? 'text-night-muted' : 'text-night-line'
                            }`}
                        >
                            {step}
                            <span
                                className={`absolute inset-x-2 bottom-0 h-px transition-all duration-500 ${
                                    i === current ? 'bg-signal opacity-100' : i < current ? 'bg-night-muted/50 opacity-100' : 'opacity-0'
                                }`}
                            />
                        </li>
                    ))}
                </ol>

                <div className="h-[25.5rem] space-y-1.5 overflow-hidden px-4 py-4 font-mono text-[12px] leading-relaxed sm:px-5 sm:text-[12.5px]" aria-hidden="true">
                    {LINES.slice(0, shown).map((line, i) => (
                        <div key={i} className="animate-[fadein_.35s_ease-out]">
                            <Line line={line} />
                        </div>
                    ))}
                    {shown < LINES.length && <span className="caret" />}
                </div>
            </div>
            <figcaption className="mt-3 font-mono text-[11px] leading-relaxed text-muted">
                An agent hires a person to check a shop, pays over x402, and keeps a signed receipt. Replayed from the RFH reference implementation, with mock payments.
            </figcaption>
            <p className="sr-only">
                The RFH lifecycle: discover a provider, request and get a quote, accept and pay over x402, a person does the work and submits proof, the agent reviews it, and a signed receipt is issued.
            </p>
        </figure>
    )
}
