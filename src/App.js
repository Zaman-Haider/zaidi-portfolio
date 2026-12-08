import { useEffect, useState } from 'react'
import { SunIcon, MoonIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { Link } from 'react-scroll'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Projects from './components/Projects'
import CustomCursor from './components/CustomCursor'

const navigation = [
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
]

function EmailIcon({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className={className} viewBox="0 0 24 24">
      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  )
}

function WhatsAppIcon({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className={className} viewBox="0 0 24 24">
      <path d="M12 0C5.37 0 0 5.373 0 12c0 2.11.551 4.09 1.592 5.86L0 24l6.293-1.64A11.935 11.935 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm.003 21.5c-1.768 0-3.497-.465-5.02-1.35l-.36-.212-3.13.817.835-3.05-.234-.38A9.49 9.49 0 0 1 2.5 12c0-5.246 4.254-9.5 9.5-9.5S21.5 6.754 21.5 12s-4.254 9.5-9.497 9.5zM17 14.736c-.256-.128-1.52-.747-1.754-.833-.234-.085-.405-.128-.576.128s-.66.832-.81 1.003c-.149.17-.298.192-.554.064-.256-.128-1.08-.398-2.057-1.27-.76-.677-1.27-1.512-1.42-1.768-.149-.256-.016-.394.112-.521.115-.114.256-.298.384-.447.128-.149.17-.256.256-.426.085-.17.042-.319-.021-.447-.063-.128-.576-1.39-.79-1.902-.208-.5-.42-.427-.576-.435l-.491-.008c-.17 0-.447.063-.68.298s-.895.873-.895 2.13c0 1.256.916 2.47 1.044 2.64.128.17 1.8 2.742 4.366 3.84.611.263 1.088.42 1.46.536.613.195 1.172.167 1.614.101.492-.072 1.52-.622 1.732-1.225.213-.603.213-1.12.149-1.225-.064-.106-.234-.17-.49-.298z" />
    </svg>
  )
}

function SidebarContent({ theme, onToggleTheme, onNavigate }) {
  return (
    <div className="flex h-full flex-col px-6 py-8">
      <div>
        <p className="font-sans text-lg font-bold leading-tight text-[var(--text)]">
          Zaman Haider
        </p>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
          Full-Stack Developer
        </p>
      </div>

      <div className="mt-8 h-px w-full bg-[var(--line)]" />

      <p className="mt-8 font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
        Navigation
      </p>
      <nav className="mt-4 flex flex-col gap-4">
        {navigation.map((item) => (
          <Link
            key={item.id}
            to={item.id}
            spy={true}
            smooth={true}
            offset={-24}
            duration={500}
            onClick={onNavigate}
            className="cursor-pointer pl-2 font-mono text-sm text-[var(--muted)] transition-colors hover:text-[var(--text)]"
          >
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="mt-auto pt-10">
        <button
          onClick={onToggleTheme}
          aria-label="Toggle dark / light mode"
          className="flex w-full items-center justify-center gap-2 border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 font-mono text-xs text-[var(--text)] transition-colors hover:bg-[var(--line)]"
        >
          {theme === 'dark' ? (
            <>
              <SunIcon className="h-4 w-4" /> Light mode
            </>
          ) : (
            <>
              <MoonIcon className="h-4 w-4" /> Dark mode
            </>
          )}
        </button>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <a
              href="mailto:syedzamanhaider8@gmail.com"
              target="_blank"
              rel="noreferrer"
              title="Send Email"
              aria-label="Send Email"
              className="text-[var(--muted)] transition-colors hover:text-[var(--text)]"
            >
              <EmailIcon className="h-5 w-5" />
            </a>
            <a
              href="https://wa.me/923039943639"
              target="_blank"
              rel="noreferrer"
              title="Message on WhatsApp"
              aria-label="Message on WhatsApp"
              className="text-[var(--muted)] transition-colors hover:text-[var(--text)]"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
          </div>
          <span className="font-mono text-xs text-[var(--muted)]">v1.0</span>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || 'light'
    } catch (e) {
      return 'light'
    }
  })
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('theme', theme)
    } catch (e) {}
  }, [theme])

  const toggleTheme = () =>
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--bg)] text-[var(--text)]">
      <CustomCursor />
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[230px] border-r border-[var(--line)] bg-[var(--bg)] lg:block">
        <SidebarContent theme={theme} onToggleTheme={toggleTheme} />
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg)] lg:hidden">
        <div className="flex items-center justify-between px-5 py-4">
          <div>
            <p className="font-sans text-base font-bold leading-tight">
              Zaman Haider
            </p>
            <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">
              Full-Stack Developer
            </p>
          </div>
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMobileMenuOpen((o) => !o)}
            className="p-2 text-[var(--text)]"
          >
            {mobileMenuOpen ? (
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Bars3Icon className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="border-t border-[var(--line)] px-5 py-4">
            <SidebarContent
              theme={theme}
              onToggleTheme={toggleTheme}
              onNavigate={() => setMobileMenuOpen(false)}
            />
          </div>
        )}
      </header>

      {/* Main column */}
      <main className="lg:ml-[230px]">
        <div className="mx-auto w-full max-w-[920px] px-6 py-10 sm:px-10 lg:py-16">
          <Hero />
          <Skills />
          <Projects />
          {/* <Contact /> */}
        </div>
      </main>
    </div>
  )
}
