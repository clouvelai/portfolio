import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import SiteNav from './components/SiteNav'
import Hero from './components/home/Hero'
import Stats from './components/home/Stats'
import Work from './components/home/Work'
import Principles from './components/home/Principles'
import Experience from './components/home/Experience'
import Contact from './components/home/Contact'
import Honeypot from './components/Honeypot'
import Learn from './components/learn/Learn'
import GuideLibrary from './components/learn/GuideLibrary'
import GuideReader from './components/learn/GuideReader'

function Portfolio() {
    return (
        <div className="grain min-h-screen overflow-x-clip">
            <SiteNav />

            <main>
                <Hero />
                <Stats />
                <Work />
                <Principles />
                <Experience />
                <Contact />
            </main>

            {/* Multiple hidden honeypot links: different techniques to catch various bot types */}
            <footer className="relative border-t border-line px-6 py-10">
                <div className="mx-auto flex max-w-[1200px] flex-col gap-3 font-mono text-[11.5px] text-muted sm:flex-row sm:items-center sm:justify-between">
                    <p>&copy; {new Date().getFullYear()} Samuel Clark. Designed and built with Claude Code.</p>
                    <p className="flex gap-5">
                        <a href="/llms.txt" className="hover:text-ink">llms.txt</a>
                        <a href="#top" className="hover:text-ink">Back to top ↑</a>
                    </p>
                </div>

                {/* Technique 1: Opacity 0 + absolute positioning */}
                <a href="/sitemap-hidden.xml" className="opacity-0 absolute bottom-0 left-0 w-1 h-1 overflow-hidden" aria-hidden="true" tabIndex="-1">
                    XML Sitemap
                </a>

                {/* Technique 2: Off-screen positioning */}
                <a href="/admin-login" style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true" tabIndex="-1">
                    Admin Panel
                </a>

                {/* Technique 3: Zero size with overflow hidden */}
                <div style={{ width: 0, height: 0, overflow: 'hidden' }}>
                    <a href="/wp-admin" tabIndex="-1">WordPress Admin</a>
                </div>

                {/* Technique 4: Background color matched (invisible text) */}
                <a href="/api/internal/config" style={{ color: '#F4F1EA', fontSize: '1px' }} aria-hidden="true" tabIndex="-1">
                    API Config
                </a>
            </footer>
        </div>
    )
}

export default function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Portfolio />} />
                <Route path="/learn" element={<Learn />}>
                    <Route index element={<GuideLibrary />} />
                    <Route path=":slug" element={<GuideReader />} />
                </Route>
                {/* Multiple honeypot routes with different trap types */}
                <Route path="/sitemap-hidden.xml" element={<Honeypot />} />
                <Route path="/admin-login" element={<Honeypot />} />
                <Route path="/wp-admin" element={<Honeypot />} />
                <Route path="/api/internal/config" element={<Honeypot />} />
            </Routes>
        </Router>
    )
}
