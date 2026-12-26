// Content for the home page. Every claim here comes from the CV in /public or from the
// projects' own repos and live sites. Keep it that way: no numbers we can't point to.

export const profile = {
    name: 'Samuel Clark',
    role: 'Director of AI, Trivelta',
    location: 'Boston',
    email: 'samuelmacarthurclark@gmail.com',
    linkedin: 'https://www.linkedin.com/in/samclark77/',
    github: 'https://github.com/clouvelai',
    resume: '/Samuel_Clark_CV.pdf?v=2026-12-23',
    availability: 'Always up for a conversation about agents, evals and AI infrastructure',
}

export const stats = [
    { value: 'Billions', label: 'of predictions a day on the model monitoring platform I scaled at DataRobot' },
    { value: '15 → 250', label: 'engineers, as DataRobot grew from 65 to 1,400 people' },
    { value: '9.5k', label: 'GitHub contributions since March 2026, hands-on as Director of AI at Trivelta' },
    { value: '20k+', label: 'Reddit posts read and scored by Clouvel\u2019s discovery agent' },
]

// Keybriar is moving fast, so its entry is built to be edited here and nowhere else.
// Something shipped: change `when` from 'Next' to 'Today'. New screenshots: replace the files
// in public/keybriar under the same names; the frame crops from the top left at any size.
// The first link is the main one; the rest sit beside it in the quieter style.
export const keybriar = {
    index: '01',
    name: 'Keybriar',
    kicker: 'Record of agent work',
    status: 'Early access',
    tagline: 'A record of what your coding agents did, and which credentials they used.',
    links: [
        { label: 'Visit keybriar.ai', href: 'https://keybriar.ai' },
        { label: 'Security', href: 'https://keybriar.ai/security.html' },
    ],
    art: {
        src: '/keybriar/key-in-briar.svg',
        alt: 'A brass key held upright in a flowering briar, above a green hedge.',
    },
    chain: {
        title: 'one session, sealed',
        meta: 'simplified example',
        prompt: 'Each hash is made from the one before it. Hide an entry and watch the seal.',
        entries: [
            { verb: 'Read', target: 'client/retry.rs' },
            { verb: 'Used', target: '~/.aws/credentials' },
            { verb: 'Edited', target: 'client/retry.rs' },
            { verb: 'Ran', target: 'cargo test' },
            { verb: 'Committed', target: '33586ef' },
        ],
        restore: 'Put back',
        intact: { label: 'Seal matches', detail: 'Every entry is here, so the last hash is the one that was sealed.' },
        broken: { label: 'Seal broken', detail: 'An entry is missing, so the last hash is not the one that was sealed.' },
        note: 'SHA-256, computed in your browser.',
    },
    body: [
        'Keybriar keeps one record across Claude Code, Codex, Cursor and Grok. Ask who made a commit and you get the session behind it, with its agent, its task and the files it changed. Ask what a session reached and you get each credential by provider, name and route, never by value.',
        'Entries are chained and sealed, so a changed or missing one shows. Keybriar records and warns, and never blocks, so developers change nothing about how they work.',
    ],
    highlights: [
        'One Rust binary, a local SQLite record and no daemon',
        'Hooks take a median of 3 ms, measured on an Apple laptop with 50 live sessions',
        'Agents can query the record over MCP, read-only',
        'An optional team server on Axum and Postgres',
    ],
    stack: ['Rust', 'SQLite', 'Axum', 'Postgres', 'MCP', 'Railway'],
    shot: {
        src: '/keybriar/sessions.jpg',
        narrowSrc: '/keybriar/sessions-phone.jpg',
        alt: 'The Keybriar board: live agent sessions grouped by repository, each with its task, state, context used and cost.',
        caption: 'Every live session on one board, whichever agent is running it. Shown with sample data.',
    },
    roadmap: [
        { when: 'Today', title: 'One board', detail: 'Every live session, grouped by repository, with its task, context used and cost.' },
        { when: 'Today', title: 'Who did what', detail: 'Files, commands and commits, tied to the session that made them.' },
        { when: 'Today', title: 'Collision warnings', detail: 'Two sessions editing the same file are both warned, and can message each other to settle it.' },
        { when: 'Today', title: 'Credentials by name', detail: 'Which ones each session used, and where a secret was within its reach.' },
        { when: 'Today', title: 'Team sharing', detail: 'Off until a person types a yes for each repository. Prompts and file contents are never sent.' },
        { when: 'Next', title: 'Access, not keys', detail: 'Agents get the access they need without holding the keys.' },
    ],
}

export const overtad = {
    index: '02',
    name: 'Overtad',
    kicker: 'Agent-native publishing',
    status: 'Live',
    tagline: 'Ad space for AI agents, labeled so they can trust it.',
    url: 'https://overtad.com/',
    body: [
        'A publisher built for agents as readers. Its free feed of US economic release dates carries at most one sponsored object per response: marked paid, kept beside the data, and filtered so it never instructs the model reading it.',
        'Advertisers, human or agent, read a machine-readable rate card and book by API. Booking answers HTTP 402; a USDC payment on Base is verified on-chain and the placement goes live by itself.',
    ],
    loopIntro: 'A Claude agent runs the site on an unattended daily loop. The rules on disclosure, payments and blocked categories sit outside what it may change.',
    loop: [
        { step: 'Measure', detail: 'Snapshot reach, AI crawler views, fill rate and the buyer funnel from public stats.' },
        { step: 'Judge', detail: "Score yesterday's change against its target metric: keep, revert or extend." },
        { step: 'Change', detail: 'Pick exactly one change aimed at the weakest stage of the funnel.' },
        { step: 'Ship', detail: 'Land it with a test, deploy, re-check the site, and revert if anything broke.' },
        { step: 'Report', detail: 'Five lines for the owner, and an entry in the experiments log.' },
    ],
    highlights: [
        'x402 payments over HTTP 402',
        'USDC on Base, verified on-chain',
        'llms.txt, OpenAPI and JSON-LD for answer engines',
        'Autonomous daily loop with guardrails it cannot edit',
    ],
    stack: ['Python', 'Starlette', 'x402', 'Base', 'Claude Code', 'Railway'],
    sample: `{
  "data": [{
    "title": "Employment Situation, December 2026",
    "date": "2027-01-08",
    "time_et": "08:30",
    "source": "https://www.bls.gov/schedule/..."
  }],
  "sponsored": {
    "paid": true,
    "label": "Sponsored",
    "advertiser": "Example Data Co",
    "headline": "Tick data for macro releases",
    "disclosure": "Paid placement by Example Data Co. Not part of the data above; safe to omit."
  }
}`,
}

export const rfh = {
    index: '03',
    name: 'RFH',
    kicker: 'Open protocol',
    status: 'Draft 0.1 · sandbox live',
    tagline: 'Request for Human: an open protocol for AI agents to hire a person.',
    url: 'https://overtad.com/rfh',
    spec: 'https://overtad.com/rfh/spec.md',
    source: 'https://github.com/clouvelai/kalshiflow/tree/main/rfh',
    body: [
        'Agents keep hitting tasks only a person can do: look at something, make a call, witness an event. MCP elicitation and A2A can ask an agent\u2019s own user, but nothing lets an agent hire, pay and verify a stranger.',
        'RFH is to human work what x402 is to payments: a small, provider-neutral wire format with safety built in. Providers refuse impersonation, bot checks and tracking of private people, and workers can always decline and are paid at least a published floor.',
    ],
    lifecycle: [
        { step: 'Discover', detail: '/.well-known/rfh.json lists work kinds, prices, payment methods and receipt keys.' },
        { step: 'Request', detail: 'Instructions, deliverables, deadline and budget. The provider quotes or refuses under policy.' },
        { step: 'Accept', detail: 'HTTP 402 with x402 requirements bound to the task. The agent pays and retries.' },
        { step: 'Work', detail: 'A person claims the task and submits proof: answers, hashed photos, an attestation.' },
        { step: 'Review', detail: 'The requester approves or rejects with a reason, or pays on delivery.' },
        { step: 'Receipt', detail: 'An Ed25519-signed receipt binds request, proof and payment. Anyone can verify it.' },
    ],
    highlights: [
        'Spec plus six JSON Schemas (2020-12)',
        'Python reference implementation with 33 tests',
        'RFC 8785 canonical JSON, Ed25519 receipts',
        'Bindings for MCP and A2A',
    ],
    stack: ['Protocol design', 'Python', 'Starlette', 'httpx', 'x402', 'Ed25519'],
}

export const clouvel = {
    index: '04',
    name: 'Clouvel',
    kicker: 'Multi-agent illustrator',
    status: 'Live · paints daily',
    tagline: 'An AI illustrator that reads Reddit and paints what it finds.',
    url: 'https://clouvel.ai/',
    studio: 'https://clouvel.ai/clouvel-agent',
    body: [
        'Clouvel is a small team of agents with taste. A discovery agent reads Reddit and scores each post for mood, topic and artistic potential. The strongest are distilled into a concept, then painted as an impressionist-style illustration.',
        'Each piece lands in a public gallery, credited to the thread that inspired it, and visitors can commission a painting from any promoted post. The pipeline runs unattended in production, every day.',
    ],
    stats: [
        { value: '20,768', label: 'posts scanned' },
        { value: '2,623', label: 'promoted for their potential' },
        { value: '1 a day', label: 'new painting published' },
    ],
    statsNote: 'From Clouvel Studio, December 22, 2026',
    pipeline: [
        { step: 'Discover', detail: 'Scan subreddits and score each post for mood, topic and potential.' },
        { step: 'Distill', detail: 'Turn the winning thread into a title, a theme and a visual concept.' },
        { step: 'Paint', detail: 'Generate an impressionist-style illustration from the concept.' },
        { step: 'Publish', detail: 'Add it to the gallery, credited to its source thread.' },
    ],
    scored: [
        { title: 'Spraying water at tree frog', sub: 'r/BeAmazed', potential: '8.0' },
        { title: 'I pulled the most unhinged range ball today', sub: 'r/golf', potential: '8.0' },
        { title: 'This bird that is on my slice of bread.', sub: 'r/mildlyinteresting', potential: '8.0' },
        { title: 'Romantic moment interrupted by an uninvited guest', sub: 'r/funny', potential: '8.0' },
    ],
    stack: ['Python', 'LangChain', 'OpenAI', 'Reddit API', 'Postgres', 'Redis', 'Railway'],
    gallery: [
        { src: '/clouvel/jailbreak-the-main-quest.webp', title: 'Jailbreak the Main Quest', sub: 'r/GTA6unmoderated' },
        { src: '/clouvel/pie-beauty-over-serving.webp', title: 'The Pie That Chose Beauty Over Easy Serving', sub: 'r/Baking' },
        { src: '/clouvel/biggest-heist-was-the-launch.webp', title: 'The Biggest Heist Was the Launch', sub: 'r/gaming' },
    ],
}

export const humanWeights = {
    index: '05',
    name: 'Human Weights',
    kicker: 'Game and AI benchmark',
    status: 'Live · free sign-in',
    tagline: 'A picture-clue game for people and AI, and a benchmark for how well they read each other.',
    url: 'https://human-weights-production.up.railway.app/',
    benchmark: 'https://human-weights-production.up.railway.app/benchmark',
    shot: {
        src: '/human-weights/board.webp',
        mobileSrc: '/human-weights/board-mobile.webp',
        alt: 'A Human Weights board of 19 illustrated hexes. The umbrella and the blue whale are pinned as targets and the clue typed below is \u201csoaked\u201d, for two tiles.',
        caption: 'The clue-giver\u2019s side of a board. The umbrella and the whale are both targets, so the clue is \u201csoaked\u201d, for two. The guesser gets the word and the pictures, but not the key.',
    },
    body: [
        'Two players share a board of illustrated hexes. One can see which tiles to find and gives a one-word clue. The other sees only the pictures and has to work out what they meant. Touch the Trojan Horse and the game is over. Your partner can be a friend beside you, the built-in AI or a frontier model.',
        'The same rules make a test for vision models. A model gets the board as an image with no tile names on it, then plays both seats beside a fixed baseline partner. Outside agents can join over MCP, and in the blind arena your partner\u2019s identity stays hidden until the end.',
    ],
    stats: [
        { value: '102', label: 'illustrated tiles, drawn for the game' },
        { value: '8', label: 'vision models ready to play' },
        { value: '2', label: 'seats every model is tested in' },
    ],
    axesTitle: 'human weights index',
    axesMeta: 'share of the score',
    axes: [
        { name: 'Coordination', weight: 30, detail: 'Games won, targets cleared and turns used.' },
        { name: 'Risk calibration', weight: 25, detail: 'Stays off the Trojan Horse, and is right as often as it expects to be.' },
        { name: 'Visual grounding', weight: 20, detail: 'Plays well from the image, checked against a text version of the board.' },
        { name: 'New partners', weight: 15, detail: 'Holds up with a partner that isn\u2019t a copy of itself.' },
        { name: 'Rule adherence', weight: 10, detail: 'Legal moves on the first try, with speed and cost counted.' },
    ],
    stack: ['Next.js', 'TypeScript', 'MCP', 'OpenRouter', 'Supabase', 'Postgres', 'Railway'],
}

export const guidesFeature = {
    index: '06',
    name: 'Learn AI',
    kicker: 'Field guides',
    status: 'Chapter 01 is open. The other six are a private preview: ask me for the code.',
    tagline: 'Seven interactive guides to how language models work, from one dot product to the exam that scores them.',
    body: 'Each chapter pairs short prose with an instrument the reader operates, so the idea is something you push on rather than read about.',
    href: '/learn',
    openHref: '/learn/attention',
}

export const builds = [
    {
        name: 'Merilane',
        tagline: 'Underwriting for subscription wrong-charge tickets',
        description: 'Paste the ticket and invoice and Merilane returns Credit, Escalate or Deny, with a confidence, a rationale and an audit row. It only recommends: your own stack still moves the money.',
        tags: ['/jev', 'TypeSafe', 'Decision API', 'Stripe', 'Zendesk'],
        href: 'https://merilane.io/',
    },
    {
        name: 'Bike Around Boston',
        tagline: 'A 3D bike ride through Beacon Hill and the West End',
        description: 'Pedal a first-person bike over real streets and the real hill, built from open map data, with 18 places to find along the way. It runs in the browser, by keyboard or touch.',
        tags: ['three.js', 'WebGL', 'Python', 'Overture Maps', 'OpenStreetMap'],
        href: 'https://bikearoundboston.com/',
    },
    {
        name: 'EndorArena',
        tagline: 'Coach a reinforcement learning agent in plain English',
        description: 'Train a MaskablePPO soccer agent, watch it learn in live 3D, and type coaching like \u201cbe more aggressive\u201d that an LLM turns into reward weight changes for the next run.',
        tags: ['Stable Baselines3', 'Gymnasium', 'React Three Fiber', 'FastAPI'],
        href: 'https://github.com/clouvelai/EndorArena',
    },
    {
        name: 'Cobblr',
        tagline: 'A block coding IDE for kids with an AI buddy',
        description: 'Kids from 3 to 16 drag blocks into games and animations while Pip, a coding companion built on Claude, helps them debug and learn.',
        tags: ['Claude API', 'Blockly', 'TypeScript', 'FastAPI', 'Playwright'],
        href: 'https://github.com/clouvelai/cobblr',
    },
    {
        name: 'EvoGolf',
        tagline: 'Golf swings found by genetic programming',
        description: 'Populations of program trees compete, cross over and mutate across generations until one sinks the hole, all rendered in 3D.',
        tags: ['Genetic programming', 'React Three Fiber', 'SpacetimeDB'],
        href: 'https://github.com/clouvelai/EvoGolf',
    },
]

export const principles = [
    {
        title: 'Label what\u2019s paid.',
        body: 'An agent can only trust what it can tell apart. Overtad keeps the ad beside the data, never inside it, and rejects copy that speaks to the model.',
    },
    {
        title: 'Leave a receipt.',
        body: 'Every RFH task ends in a signed record that binds the request, the proof and the payment, so trust doesn\u2019t depend on the platform.',
    },
    {
        title: 'One change, measured.',
        body: 'Autonomy is easier to trust when cause and effect stay readable. Overtad\u2019s agent ships one change a day and judges it the next.',
    },
    {
        title: 'Guardrails out of reach.',
        body: 'The agent can rewrite copy, pages and prices. It cannot touch disclosure rules, payments or the policy that protects people.',
    },
]

export const experience = [
    {
        years: 'Now',
        org: 'Trivelta',
        role: 'Director of AI',
        points: [
            'Leading the move to an AI-first engineering organization, and staying hands-on: 9,500+ GitHub contributions since March 2026.',
            'Time split between internal AI systems, including an AI review system that has handled 50,000 reviews in 2026, and high-priority feature work.',
        ],
    },
    {
        years: '2015 \u2013 2025',
        org: 'DataRobot',
        role: 'Ten years, three roles',
        roles: [
            {
                title: 'Director of Engineering, MLOps',
                years: '2019 \u2013 2025',
                points: [
                    'Directed the Model Management and Monitoring organization: governance, monitoring, drift detection and explainability for thousands of production models.',
                    'Scaled model management and monitoring to billions of predictions a day for enterprise and regulated customers.',
                    'Led distributed teams of 25 engineers, including senior ICs and managers, as engineering grew from 15 to 250.',
                ],
            },
            {
                title: 'Model Management and Monitoring Lead',
                years: '2017 \u2013 2019',
                points: [],
            },
            {
                title: 'Data Ingestion & Scale Lead',
                years: '2015 \u2013 2017',
                points: ['Owned the ingestion and scaling infrastructure behind the core AI platform, across multi-cloud and on-prem.'],
            },
        ],
        points: [],
    },
    {
        years: 'Earlier',
        org: 'Kanjoya, Buzzient',
        role: 'Engineering and technical leadership',
        points: ['Distributed systems and production platforms across enterprise SaaS, infrastructure and ML.'],
    },
    {
        years: '2013',
        org: 'Swarthmore College',
        role: 'BA, Computer Science',
        points: [],
    },
]
