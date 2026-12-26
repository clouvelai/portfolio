import Reveal from './Reveal'
import { SectionLabel } from './Pieces'
import Keybriar from './Keybriar'
import Overtad from './Overtad'
import Rfh from './Rfh'
import Clouvel from './Clouvel'
import HumanWeights from './HumanWeights'
import Guides from './Guides'
import Builds from './Builds'

export default function Work() {
    return (
        <section id="work" className="scroll-mt-20 px-6 py-24 sm:py-32">
            <div className="mx-auto max-w-[1200px]">
                <Reveal>
                    <SectionLabel index="§1">Selected work</SectionLabel>
                    <h2 className="mt-6 max-w-4xl font-serif text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.02] tracking-[-0.01em]">
                        Side projects where the agent is the reader, the operator, the artist, the one hiring or the one on the record.
                    </h2>
                </Reveal>
                <div className="mt-16 space-y-20 sm:space-y-28">
                    <Keybriar />
                    <Overtad />
                    <Rfh />
                    <Clouvel />
                    <HumanWeights />
                    <Guides />
                    <Builds />
                </div>
            </div>
        </section>
    )
}
