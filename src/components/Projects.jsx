import { projects } from '../data/projects.js'
import ProjectCard from './ProjectCard.jsx'

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <p className="section-kicker">Selected work</p>

        <div className="section-heading-row">
          <h2>Featured Projects</h2>

          <p>
            A focused selection of private systems built to improve workflows,
            record management, and operational efficiency.
          </p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects