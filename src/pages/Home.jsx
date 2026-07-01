import profilePhoto from '../assets/profile.jpg'

const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/bavithra-r-475886366/',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/bavithra665/FinalHemora',
  },
  {
    label: 'Email Me',
    href: 'mailto:bavithra.r2024cse@sece.ac.in',
  },
]

function Home() {
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <p className="eyebrow">Hello, I’m</p>
        <h1>Bavithra R</h1>
        <p className="hero-subtitle">Software Developer | Full-stack enthusiast</p>
        <p className="hero-description">
          I am a Computer Science student with a strong interest in Full Stack Development and Artificial Intelligence. I enjoy designing and developing scalable web applications that solve real-world problems. Passionate about continuous learning, I am committed to building efficient, user-focused solutions while expanding my technical expertise.
        </p>
        <div className="button-group">
          {socialLinks.map((link) => (
            <a key={link.label} className="button button-secondary" href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <div className="hero-media">
        <div className="profile-frame">
          <img src={profilePhoto} alt="Bavithra R" className="profile-photo" />
        </div>
      </div>
    </section>
  )
}

export default Home
