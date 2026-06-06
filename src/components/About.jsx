function About() {
  return (
    <section id="about" className="section section-muted">
      <div className="container about-grid">
        <div>
          <p className="section-kicker">My introduction</p>
          <h2>About Me</h2>
        </div>

        <div className="about-content">
          <p>
            I build reliable, user-friendly web applications that support real
            operational needs. My experience in quality assurance, requirements
            documentation, UI design, and graphic design helps me create
            practical solutions from concept to implementation.
          </p>

          <dl className="quick-details">
            <div>
              <dt>Location</dt>
              <dd>Davao City, Philippines</dd>
            </div>

            <div>
              <dt>Primary Focus</dt>
              <dd>Business web applications</dd>
            </div>

            <div>
              <dt>Supporting Skills</dt>
              <dd>QA, Documentation, UI and Graphic Design</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}

export default About

