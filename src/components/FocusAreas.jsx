const focusAreas = [
  {
    number: '01',
    title: 'Web Application Development',
    description:
      'Reliable, user-friendly web systems designed around real operational needs and clear workflows.',
  },
  {
    number: '02',
    title: 'Requirements Documentation',
    description:
      'Preparing BRD and FRD documents to define business needs, system features, and project requirements clearly.',
  },
  {
    number: '03',
    title: 'Quality Assurance',
    description:
      'Functional testing and issue validation to improve system reliability, usability, and release quality.',
  },
  {
    number: '04',
    title: 'UI & Visual Design',
    description:
      'Clear interfaces and visual materials created for usability, consistency, and professional presentation.',
  },
]

function FocusAreas() {
  return (
    <section id="focus" className="section section-muted">
      <div className="container">
        <p className="section-kicker">What I work on</p>
        <h2>Core Capabilities</h2>

        <div className="focus-grid">
          {focusAreas.map((area) => (
            <article className="focus-card" key={area.number}>
              <span>{area.number}</span>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FocusAreas

