import { Menu, X } from 'lucide-react'
import { siGithub } from 'simple-icons'
import { useState } from 'react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    ['Home', '#home'],
    ['About', '#about'],
    ['Skills', '#skills'],
    ['Projects', '#projects'],
    ['Contact', '#contact'],
  ]

  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        Ankan<span>.</span>
      </a>

      <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
        {links.map(([name, link]) => (
          <a key={name} href={link} onClick={() => setMenuOpen(false)}>
            {name}
          </a>
        ))}
      </div>

      <div className="nav-socials">
  <a href="https://github.com/ankan62"
     target="_blank" rel="noreferrer"
     aria-label="GitHub">
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <path d={siGithub.path} />
    </svg>
  </a>

  {/* <a href="https://linkedin.com/in/ankan62"
     target="_blank" rel="noreferrer"
     aria-label="LinkedIn">
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <path d={siLinkedin.path} />
    </svg>
  </a> */}
</div>

      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </nav>
  )
}

export default Navbar
