import ScrollProgress from './components/ScrollProgress'
import Nav            from './components/Nav'
import Hero           from './components/Hero'
import About          from './components/About'
import Projects       from './components/Projects'
import Skills         from './components/Skills'
import Contact        from './components/Contact'
import Footer         from './components/Footer'

export default function App() {
  return (
    <div className="relative bg-charcoal text-off-white">
      <ScrollProgress />
      <Nav />

      {/* Skip link */}
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-0 focus:left-0 focus:z-[10000] focus:px-4 focus:py-2 focus:bg-charcoal focus:text-mauve focus:text-sm"
      >
        Skip to content
      </a>

      <main className="snap-y snap-proximity">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <Footer />

      {/* Global noise overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-50 bg-noise"
        aria-hidden="true"
      />
    </div>
  )
}
