import { Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import ProjectDetails from './pages/ProjectDetails'
import Internship from './pages/Internship'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/internship', label: 'Internship' },
]

function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="brand">Bavithra R</div>
        <nav>
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} to={link.to}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:projectId" element={<ProjectDetails />} />
          <Route path="/internship" element={<Internship />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="footer-links">
          <a href="https://www.linkedin.com/in/bavithra-r-475886366/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="https://github.com/bavithra665/FinalHemora" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="mailto:bavithra.r2024cse@sece.ac.in">
            Email Me
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
