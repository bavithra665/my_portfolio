function About() {
  return (
    <section className="section-panel">
      <div className="section-header">
        <span className="section-label">About</span>
        <h2>Software developer with a passion for modern web solutions.</h2>
      </div>

      <div className="about-content">
        <p>
          I am a software developer specializing in full-stack web development and AI-enabled applications.
          I build clean, responsive interfaces and backend systems that are scalable, maintainable, and user-friendly.
        </p>

        <div className="skills-grid">
          <div className="skill-card">
            <h3>Programming</h3>
            <p>Java, C++, JavaScript</p>
          </div>
          <div className="skill-card">
            <h3>Web Development</h3>
            <p>HTML, CSS, Django, React, FastAPI</p>
          </div>
          <div className="skill-card">
            <h3>Databases</h3>
            <p>MongoDB, MySQL</p>
          </div>
          <div className="skill-card">
            <h3>Tools & Concepts</h3>
            <p>Git, GitHub, VS Code, Postman, DSA, OOP, DBMS, REST APIs</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
