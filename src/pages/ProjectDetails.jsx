import { useParams, Link } from 'react-router-dom'

const projectDetails = {
  hemora: {
    title: 'Hemora – Blood Donation Management',
    year: '2025',
    overview:
      'Designed and developed Hemora, a full-stack web-based blood donation management system that manages donor data and enables quick donor discovery through a centralized digital platform.',
    highlights: [
      'Secure user authentication and donor registration',
      'Donor search by blood group and location',
      'RESTful APIs with Node.js, Express, and MongoDB',
      'Responsive UI built with HTML, CSS, JavaScript, and React',
    ],
    impact:
      'Reduced manual donor search effort, improved emergency response time, and strengthened full-stack development, REST API, and database management skills.',
    github: 'https://github.com/bavithra665/FinalHemora',
  },
  wattwise: {
    title: 'WattWise-AI – Energy Waste Management',
    year: '2026',
    overview:
      'Developed an AI-driven energy management platform to monitor, analyze, and reduce electricity waste using data-driven insights.',
    highlights: [
      'Interactive real-time energy consumption dashboard',
      'Machine learning models for inefficient usage detection',
      'Smart energy-saving recommendations',
      'Responsive full-stack architecture with secure backend services',
    ],
    impact:
      'Enabled better decision-making through energy usage visualization and sustainable energy management.',
    github: 'https://github.com/bavithra665/wattwise-ai',
  },
  'alignment-checker': {
    title: 'AI-Powered Requirement-to-Implementation Alignment Checker',
    year: '2026',
    overview:
      'Built a full-stack AI platform that automates requirement-to-implementation traceability across BRD documents, Jira, GitHub, and source code.',
    highlights: [
      'AI requirement extraction and executive summary generation',
      'Jira and GitHub integration for real-time synchronization',
      'Vector embeddings with ChromaDB and Groq LLM for alignment scoring',
      'Interactive dashboards for project health, PR monitoring, and risk analysis',
    ],
    impact:
      'Improved project tracking, reduced requirement drift, and enabled evidence-based implementation alignment for stakeholders.',
    github: 'https://github.com/bavithra665/ai-requirement-alignment-checker',
  },
}

function ProjectDetails() {
  const { projectId } = useParams()
  const project = projectDetails[projectId]

  if (!project) {
    return (
      <section className="section-panel">
        <h2>Project not found</h2>
        <p>The project you are looking for does not exist.</p>
        <Link className="button button-secondary" to="/projects">
          Back to projects
        </Link>
      </section>
    )
  }

  return (
    <section className="section-panel project-detail-panel">
      <div className="section-header">
        <span className="section-label">Project Detail</span>
        <h2>{project.title}</h2>
      </div>

      <div className="project-detail-content">
        <div className="project-summary">
          <p className="project-meta">{project.year}</p>
          <p>{project.overview}</p>
          <ul>
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>{project.impact}</p>
          <a className="button button-primary" href={project.github} target="_blank" rel="noreferrer">
            View on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}

export default ProjectDetails
