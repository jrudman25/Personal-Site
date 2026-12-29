/**
 * projectData.js
 * Copy, links, and evidence for the projects section. Every claim should be checkable in the linked repo or live app.
 * @version 2026.12.23
 */
import livePulsePreview from './img/livepulse-preview.webp';
import proofstackPreview from './img/proofstack-preview.webp';
import syncEnginePreview from './img/syncengine-preview.webp';
import guidepostPreview from './img/guidepost-preview.webp';

export const featuredProjects = [
    {
        title: 'LivePulse',
        simpleSummary: 'Every game, concert, or live show gets its own group chat, whether you\'re in the crowd or watching from home. If your connection drops, it reconnects you and catches you up.',
        tagline: 'Real-time event chat',
        summary: 'Browse upcoming concerts and games, then join a live chat room for each one.',
        evidence: [
            { text: 'In a recorded run, 10 clients sent 500 messages with no failures and a 251 ms p95 round trip.', link: { label: 'Benchmark', href: 'https://github.com/jrudman25/LivePulse/blob/main/BENCHMARK.md' } },
            'Each event runs in its own Go WebSocket room, backed by a bounded queue and worker pool.',
            'Disconnected users automatically reconnect with backoff and recover the last 100 messages.',
        ],
        access: 'Browse without an account. Chat needs a sign-in.',
        details: [
            { label: 'How it works', text: 'A Next.js frontend talks to a Go API. Postgres stores events and favorites, Redis holds chat history that expires after the event, and a scheduled job pulls in new Ticketmaster events every six hours.' },
            { label: 'Decisions and limits', text: 'Sign-in tokens travel in the first socket message, so they never appear in a URL. Rooms live in one server process, so the backend runs as a single replica until shared fan-out is worth adding.' },
            { label: 'Testing and delivery', text: 'Go and Jest tests, CodeQL, and SonarCloud run in GitHub Actions. A local Kubernetes lab runs the backend, Postgres, and Redis together.' },
        ],
        technologies: ['Go', 'WebSockets', 'Next.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Clerk', 'Docker'],
        links: [
            { label: 'Live app', href: 'https://livepulse-hq.vercel.app/', type: 'live' },
            { label: 'Source', href: 'https://github.com/jrudman25/LivePulse', type: 'source' },
        ],
        image: livePulsePreview,
        imageAlt: 'LivePulse chat room for a hockey game, with a connected status and fan messages',
        imageWidth: 960,
        imageHeight: 596,
    },
    {
        title: 'Proofstack',
        simpleSummary: "Good software can still be hard to explain. This reads your projects, writes clear summaries, and answers questions while showing where it found each detail.",
        tagline: 'Your GitHub work, explained',
        summary: 'Syncs GitHub repositories and helps developers explain them with project briefs, interview briefings, and cited answers.',
        evidence: [
            'Keeps answering questions when vector search is unavailable by falling back to structured repository data.',
            'Encrypts GitHub tokens, isolates user data, and excludes private repositories from AI until the owner opts in.',
        ],
        access: 'My public profile opens without an account.',
        details: [
            { label: 'How it works', text: 'GitHub OAuth starts a paginated, cached sync into Supabase. Signed webhooks keep repository details current, and READMEs are embedded for retrieval with Gemini.' },
            { label: 'Decisions and limits', text: 'Brief edits check ownership and version, so an old tab cannot overwrite newer work. Public chat can only read what the owner has published. Search covers READMEs and metadata, not full source code.' },
            { label: 'Testing', text: 'Vitest covers sign-in, repository sync, webhook signatures, and the search fallback. GitHub Actions runs them on every push to main and every pull request.' },
        ],
        technologies: ['Next.js', 'TypeScript', 'Supabase', 'pgvector', 'Gemini API', 'Redis', 'Vitest'],
        links: [
            { label: 'My live profile', href: 'https://getproofstack.vercel.app/u/jrudman25', type: 'live' },
            { label: 'Source', href: 'https://github.com/jrudman25/Proofstack', type: 'source' },
        ],
        image: proofstackPreview,
        imageAlt: "Jordan's public Proofstack profile with a portfolio briefing",
        imageWidth: 960,
        imageHeight: 540,
    },
    {
        title: 'SyncEngine',
        simpleSummary: "Ever watch a video where the words don't match the mouth? This notices, then plays a tiny bit faster or slower until they match.",
        tagline: 'Audio and video sync lab',
        summary: 'Simulates audio and video drifting out of sync, then corrects playback in real time using only imperfect timing data.',
        evidence: [
            'Tests synchronization across 10 repeatable scenarios, including clock drift, buffering, slow seeks, and edited timelines.',
            'Scores accuracy against the true playback position, which the controller never sees, backed by 82 automated tests.',
        ],
        access: 'No account or setup. Open it and press Play.',
        details: [
            { label: 'How it works', text: 'Small errors are removed by playing slightly faster or slower. Larger ones trigger a seek, and only after repeated readings agree, so one noisy report cannot cause a jump.' },
            { label: 'Decisions and limits', text: 'All audio and visuals are generated in the browser and faults are seeded, so runs can be repeated. It is a static simulation with no backend and no real media players.' },
            { label: 'Testing', text: '82 automated tests cover the clock, the controller, and full simulated runs. GitHub Actions runs them on every push to main and every pull request.' },
        ],
        technologies: ['TypeScript', 'React', 'Vite', 'Web Audio', 'Canvas', 'Node test runner'],
        links: [
            { label: 'Live demo', href: 'https://jrudman25.github.io/SyncEngine/', type: 'live' },
            { label: 'Source', href: 'https://github.com/jrudman25/SyncEngine', type: 'source' },
        ],
        image: syncEnginePreview,
        imageAlt: 'SyncEngine bench showing the video stage, sync error, and scenario controls',
        imageWidth: 960,
        imageHeight: 540,
    },
    {
        title: 'Guidepost',
        simpleSummary: 'Job hunting takes a lot of scrolling. This reads your resume, finds new listings every day, scores them, explains why each one fits, and tracks where you applied.',
        tagline: 'Automated job search',
        summary: 'Reads a resume, finds matching listings every day, scores them with written reasons, and tracks each application.',
        evidence: [
            'Automates daily job discovery, deduplication, and relevance scoring, with backups and a logged history of each run.',
            'Falls back across three AI models and skips unscorable listings rather than inventing scores.',
            'Protects demo data with read-only enforcement across the app proxy, row-level security, and database triggers.',
        ],
        access: 'Choose Sign in as Guest for sample data.',
        details: [
            { label: 'How it works', text: 'Gemini extracts skills and titles from a PDF resume, then scores new listings in batches of five. A Postgres trigger records every status change, which feeds the application analytics.' },
            { label: 'Decisions and limits', text: 'Each daily run splits a fixed search budget across users to stay inside a monthly API quota. Unscorable listings are skipped so they can be retried on a later run instead of saved with placeholder scores.' },
        ],
        technologies: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Gemini API', 'Recharts', 'Vitest'],
        links: [
            { label: 'Guest demo', href: 'https://guidepost-ai.vercel.app/login', type: 'live' },
            { label: 'Source', href: 'https://github.com/jrudman25/guidepost', type: 'source' },
        ],
        image: guidepostPreview,
        imageAlt: 'Guidepost guest demo showing scored job listings',
        imageWidth: 960,
        imageHeight: 540,
    },
];

export const moreProjects = [
    {
        title: 'TuneTeaser',
        simpleSummary: 'Listen to a little bit of a song, then guess what it is. Faster guesses give more points. Play alone or with friends.',
        summary: 'A music guessing game with solo rounds, a leaderboard, and private multiplayer rooms.',
        details: [
            { label: 'Why it is interesting', text: 'Cloud Functions pick songs, judge guesses, run timers, and award points, so a browser cannot write its own score. App Check guards those functions, and scheduled jobs recover stuck rounds. Guests can play premade playlists.' },
        ],
        technologies: ['React', 'TypeScript', 'Firebase', 'Cloud Functions', 'Spotify API'],
        links: [
            { label: 'Live app', href: 'https://tuneteaser.web.app/', type: 'live' },
            { label: 'Source', href: 'https://github.com/jrudman25/TuneTeaser', type: 'source' },
        ],
    },
    {
        title: 'BestInSlot',
        simpleSummary: 'Which Minecraft sword is the strongest? Which shovel lasts the longest? This puts them all in order so you can find the best tool for your needs.',
        summary: 'A Minecraft mod for comparing gear by stats, released for three mod loaders.',
        details: [
            { label: 'Why it is interesting', text: 'Shared sorting and stat logic supports Fabric 26.3, NeoForge 1.21.1, and Forge 1.12.2, each with its own Java version and build. Tagging a release checks that versions match, builds and tests all three, and publishes the JARs.' },
        ],
        technologies: ['Java', 'Gradle', 'JUnit', 'GitHub Actions'],
        links: [
            { label: 'Releases', href: 'https://github.com/jrudman25/BestInSlot/releases', type: 'live' },
            { label: 'Source', href: 'https://github.com/jrudman25/BestInSlot', type: 'source' },
        ],
    },
    {
        title: 'WeatherNow',
        simpleSummary: 'I made the same weather app 13 different ways to see which was smallest and fastest.',
        summary: 'One weather app built 13 ways, with a side-by-side comparison of size and speed.',
        details: [
            { label: 'Why it is interesting', text: 'Every version shares the same data and styles, so the differences come from the framework. The comparison site reports bundle size, lines of code, build time, and throttled load timings for each one.' },
        ],
        technologies: ['React', 'Vue', 'Svelte', 'Angular', 'Solid', 'Next.js', 'Astro'],
        links: [
            { label: 'Comparison', href: 'https://weathernow-fab1e.web.app/', type: 'live' },
            { label: 'Source', href: 'https://github.com/jrudman25/WeatherNow', type: 'source' },
        ],
    },
];
