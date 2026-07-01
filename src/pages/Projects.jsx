import { Link } from 'react-router-dom'
import hemoraImage from '../assets/hemora.png'
import wattwiseImage from '../assets/wattwise.png'
import alignmentImage from '../assets/alignment.png'

const projects = [
  {
    id: 'hemora',
    title: 'Hemora – Blood Donation Management',
    year: '2025',
    description:
      'Full-stack web application that connects blood donors with recipients using secure registration, search by blood group and location, and RESTful APIs.',
    url: 'https://github.com/bavithra665/FinalHemora',
    image: hemoraImage,
  },
  {
    id: 'wattwise',
    title: 'WattWise-AI – Energy Waste Management',
    year: '2026',
    description:
      'AI-driven energy monitoring platform with real-time dashboards, waste detection, and recommendations for reducing electricity waste.',
    url: 'https://github.com/bavithra665/wattwise-ai',
    image: wattwiseImage,
  },
  {
    id: 'alignment-checker',
    title: 'AI-Powered Requirement-to-Implementation Alignment Checker',
    year: '2026',
    description:
      'AI-powered platform for requirement traceability using Jira, GitHub, embeddings, and interactive dashboards for project health.',
    url: 'https://github.com/bavithra665/ai-requirement-alignment-checker',
    image: alignmentImage,
  },
]

function Projects() {
  return (
    <section className="section-panel">
      <div className="section-header">
        <span className="section-label">Projects</span>
        <h2>Selected projects demonstrating full-stack and AI expertise.</h2>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article key={project.id} className="project-card">
            <img className="project-card-image" src={project.image} alt={project.title} />
            <div className="project-card-body">
              <div className="project-card-meta">{project.year}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-actions">
                <Link className="button button-primary" to={`/projects/${project.id}`}>
                  View details
                </Link>
                <a className="button button-secondary" href={project.url} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
