import { skillGroups } from '../data/skills.js'

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <p className="section-kicker">Technical toolkit</p>
        <h2>Skills</h2>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <ul className="tag-list">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
