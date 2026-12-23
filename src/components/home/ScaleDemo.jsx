import { useMemo, useState } from 'react'

// A live version of the "Why divide by √d" instrument from the Attention guide.
// One query against eight keys, every entry drawn from a standard normal. Raw dot products
// have variance d, so as the key width grows the unscaled softmax collapses onto one key.
// Dividing by √d keeps the variance at 1 and the row stays soft. Everything is computed here.

const KEYS = 8
const TRIALS = 240
const WIDTHS = [2, 4, 8, 16, 32, 64, 128, 256, 512, 1024]

function rng(seed) {
    let a = seed >>> 0
    return () => {
        a = (a + 0x6d2b79f5) >>> 0
        let t = a
        t = Math.imul(t ^ (t >>> 15), t | 1)
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296
    }
}

function gaussian(rand) {
    const u = Math.max(rand(), 1e-12)
    const v = rand()
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
}

function softmax(xs) {
    const m = Math.max(...xs)
    const e = xs.map((x) => Math.exp(x - m))
    const sum = e.reduce((a, b) => a + b, 0)
    return e.map((x) => x / sum)
}

function simulate(d) {
    const rand = rng(1729 + d)
    let rawTop = 0
    let scaledTop = 0
    let sample = null
    for (let t = 0; t < TRIALS; t += 1) {
        const q = Array.from({ length: d }, () => gaussian(rand))
        const scores = []
        for (let j = 0; j < KEYS; j += 1) {
            let dot = 0
            for (let i = 0; i < d; i += 1) dot += q[i] * gaussian(rand)
            scores.push(dot)
        }
        const raw = softmax(scores)
        const scaled = softmax(scores.map((s) => s / Math.sqrt(d)))
        rawTop += Math.max(...raw)
        scaledTop += Math.max(...scaled)
        if (t === 0) sample = { raw, scaled }
    }
    return { rawTop: rawTop / TRIALS, scaledTop: scaledTop / TRIALS, sample }
}

function Row({ label, weights, top }) {
    const saturated = top > 0.9
    return (
        <div>
            <div className="flex items-baseline justify-between gap-3 font-mono text-[11px]">
                <span className="text-night-muted">{label}</span>
                <span className={saturated ? 'text-signal' : 'text-ok'}>
                    top weight {top.toFixed(2)}
                    {saturated ? ' · saturated' : ''}
                </span>
            </div>
            <div className="mt-3 flex h-24 items-end gap-1.5" aria-hidden="true">
                {weights.map((w, i) => (
                    <div key={i} className="flex-1 rounded-t-[3px] bg-night-2">
                        <div
                            className={`rounded-t-[3px] transition-[height] duration-300 ${saturated ? 'bg-signal' : 'bg-night-text/80'}`}
                            style={{ height: `${Math.max(w * 96, 1.5)}px` }}
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default function ScaleDemo() {
    const [index, setIndex] = useState(7)
    const d = WIDTHS[index]
    const result = useMemo(() => simulate(d), [d])

    return (
        <div className="rounded-2xl border border-night-line bg-night-2/40 p-5 sm:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h4 className="font-serif text-[1.65rem] leading-tight">
                    Why attention divides by √<span className="italic">d</span>
                </h4>
                <span className="font-mono text-[11px] text-night-muted">from chapter 01 · computed in your browser</span>
            </div>
            <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-night-muted">
                A dot product of two random vectors has variance equal to their width. Make the keys wider and the raw
                scores spread out until softmax becomes an argmax and its gradient vanishes. Dividing by √d holds the
                variance at one. Drag the width.
            </p>

            <label className="mt-6 flex flex-wrap items-center gap-4 font-mono text-[12px] text-night-text">
                <span>key width d</span>
                <input
                    type="range"
                    min={0}
                    max={WIDTHS.length - 1}
                    step={1}
                    value={index}
                    onChange={(event) => setIndex(Number(event.target.value))}
                    className="min-w-[10rem] flex-1 accent-[#D9481A]"
                    aria-valuetext={`${d}`}
                />
                <span className="w-12 text-right tabular-nums">{d}</span>
            </label>

            <div className="mt-6 grid gap-8 sm:grid-cols-2">
                <Row label="softmax(q·k)" weights={result.sample.raw} top={result.rawTop} />
                <Row label="softmax(q·k / √d)" weights={result.sample.scaled} top={result.scaledTop} />
            </div>
            <p className="mt-5 font-mono text-[11px] leading-relaxed text-night-muted">
                One query, eight keys, standard normal entries. Bars show one sample row; the top weight is averaged over{' '}
                {TRIALS} draws. Near 1.0 means the softmax has stopped learning.
            </p>
        </div>
    )
}
