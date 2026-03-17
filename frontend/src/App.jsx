import React from 'react';
import './App.css';

function App() {
  return (
    <div className="portfolio-container">

      {/* Hero */}
      <header className="hero">
        <div className="hero-content">
          <div className="star-container">
            <div className="neon-star">✦</div>
          </div>

          <h1 className="name-title">Abhishek Tripathi</h1>

          <h2 className="role">Full-Stack Developer • Creative Coder</h2>

          <p className="tagline">
            Turning ideas into clean, fast & beautiful web experiences
          </p>

          <div className="action-buttons">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-outline">Get in Touch</a>
          </div>
        </div>
      </header>

      {/* Quick Info */}
      <section className="info-section">
        <div className="info-grid">
          <div className="info-card">
            <span className="info-label">Name</span>
            <span className="info-value">Abhishek Tripathi</span>
          </div>
          <div className="info-card">
            <span className="info-label">Age</span>
            <span className="info-value">20</span>
          </div>
          <div className="info-card">
            <span className="info-label">From</span>
            <span className="info-value">Uttar Pradesh, India</span>
          </div>
          <div className="info-card">
            <span className="info-label">Status</span>
            <span className="info-value">Open to opportunities</span>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section about-section" id="about">
        <h2>About Me</h2>
        <p className="about-text">
          Passionate full-stack developer focused on building modern, performant and user-friendly web applications.<br /><br />
          I enjoy solving real-world problems with clean code, thoughtful design, animations and good user experience.<br /><br />
          Currently exploring Next.js, TypeScript, real-time features, 3D web experiences and AI-assisted development.
        </p>
      </section>

      {/* Skills */}
      <section className="section skills-section" id="skills">
        <h2>My Tech Stack</h2>
        <div className="skills-grid">
          {[
            'React', 'Next.js', 'TypeScript', 'JavaScript (ES6+)',
            'Tailwind CSS', 'Node.js', 'Express', 'MongoDB',
            'Firebase', 'Socket.io', 'Git & GitHub', 'Framer Motion',
            'Figma', 'Responsive Design'
          ].map((skill) => (
            <div key={skill} className="skill-pill">{skill}</div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="section projects-section" id="projects">
        <h2>Projects</h2>
        <div className="projects-grid">

          <div className="project-card">
            <div className="project-img-placeholder modern">E-Commerce</div>
            <div className="project-info">
              <h3>Full E-Commerce Platform</h3>
              <p>Product catalog, cart, checkout flow, responsive UI, mock backend integration</p>
              <p className="tech-stack">React • Tailwind • Context/Redux</p>
            </div>
          </div>

          <div className="project-card">
            <div className="project-img-placeholder chat">Chat App</div>
            <div className="project-info">
              <h3>Real-time Chat Application</h3>
              <p>Live messaging, user auth, online status, clean modern UI</p>
              <p className="tech-stack">React • Socket.io • Firebase</p>
            </div>
          </div>

          <div className="project-card">
            <div className="project-img-placeholder portfolio">3D Portfolio</div>
            <div className="project-info">
              <h3>Interactive 3D Portfolio</h3>
              <p>Animated 3D elements, smooth transitions, modern personal showcase</p>
              <p className="tech-stack">React Three Fiber • GSAP / Framer Motion</p>
            </div>
          </div>

        </div>
      </section>

      {/* Contact */}
      <footer className="footer" id="contact">
        <h2>Let's Create Something Together</h2>
        <div className="contact-info">
          <p>
            <strong>Email:</strong>{' '}
            <a href="mailto:tripathiabhishek1808@gmail.com">
              tripathiabhishek1808@gmail.com
            </a>
          </p>
          <p>
            <strong>Mobile / WhatsApp:</strong>{' '}
            <a href="tel:+917355301172">+91 73553 01172</a>
          </p>
        </div>

        <div className="social-links">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://x.com" target="_blank" rel="noopener noreferrer">X</a>
        </div>

        <p className="copyright">
          © {new Date().getFullYear()} Abhishek Tripathi
        </p>
      </footer>

    </div>
  );
}

export default App;