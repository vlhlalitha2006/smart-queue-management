import { Link } from 'react-router'

const sections = [
  ['How it works', '/#how'],
  ['Features', '/#features'],
  ['Services', '/#services'],
]

export default function Navbar() {
  return (
    <header className="border-b border-ink/10">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4">
        <Link to="/" className="text-xl font-bold tracking-tight">
          Smart<span className="text-brand">Queue</span>
        </Link>
        <ul className="hidden gap-8 text-sm md:flex">
          {sections.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="hover:text-brand">{label}</a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2 text-sm font-medium">
          <Link to="/login" className="rounded-lg px-3 py-2 hover:bg-ink/5">Log in</Link>
          <Link to="/register" className="rounded-lg bg-brand px-4 py-2 text-white hover:bg-brand-dark">Register</Link>
        </div>
      </nav>
    </header>
  )
}
