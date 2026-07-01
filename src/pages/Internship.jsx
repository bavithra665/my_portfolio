import alignmentImage from '../assets/alignment.png'

function Internship() {
  return (
    <section className="section-panel">
      <div className="section-header">
        <span className="section-label">Internship</span>
        <h2>Summer Intern at Pinesphere Solutions Pvt. Ltd.</h2>
      </div>

      <div className="internship-grid">
        <article className="internship-card internship-detail-card">
          <img className="internship-card-image" src={alignmentImage} alt="AI alignment checker project screenshot" />
          <div className="internship-card-content">
            <p className="internship-company">Pinesphere Solutions Pvt. Ltd., Coimbatore</p>
            <h3>AI-Powered Requirement-to-Implementation Alignment Checker</h3>
            <p className="project-stack">
              <strong>Tech Stack:</strong> Python, Django, FastAPI, React.js, TypeScript, PostgreSQL, ChromaDB, Groq LLM, GitHub API, Jira API
            </p>
            <ul className="internship-highlights">
              <li>Developed a full-stack AI-powered platform to automate requirement-to-implementation traceability across BRD documents, Jira, GitHub, and source code.</li>
              <li>Implemented AI-based requirement extraction, executive summary generation, client approval workflow, baseline versioning, and requirement version history.</li>
              <li>Integrated Jira and GitHub APIs to synchronize user stories, pull requests, and code artifacts for real-time project tracking.</li>
              <li>Built an AI alignment engine using vector embeddings (ChromaDB) and Groq LLM to detect requirement drift, analyze implementation coverage, and generate alignment scores.</li>
              <li>Designed interactive dashboards for project health, pull request monitoring, mismatch reporting, risk analysis, and system health to support project stakeholders.</li>
            </ul>
            <a className="button button-primary" href="https://github.com/bavithra665/ai-requirement-alignment-checker" target="_blank" rel="noreferrer">
              View project on GitHub
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}

export default Internship
