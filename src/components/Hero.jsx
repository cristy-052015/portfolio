function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="hero-grid container">
        <div className="hero-copy">
          <p className="eyebrow">Hello, I am</p>

          <h1>
            <span className="hero-name">Carol</span>
            <span className="hero-role">Web Developer</span>
          </h1>

          <p className="hero-subrole">
            Systems Analysis · Quality Assurance · UI Design
          </p>

          <p className="hero-description">
            I build practical, user-friendly web applications and support
            projects through requirements documentation, quality assurance,
            and UI design.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              View Projects
            </a>

            <a className="button button-secondary" href="/your-cv.pdf" download>
              Download CV
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-outline visual-outline-one" />
          <div className="visual-outline visual-outline-two" />
          <div className="accent-disc" />

          <img
            className="portrait-image"
            src="/images/portrait.png"
            alt="Professional portrait of Carol"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
