function WindowHeader() {
  return (
    <div className="visual-window-bar">
      <div className="window-dots">
        <span />
        <span />
        <span />
      </div>

      <span className="window-address" />
    </div>
  )
}

function InventoryVisual() {
  return (
    <div className="project-visual" aria-hidden="true">
      <div className="visual-window">
        <WindowHeader />

        <div className="visual-body inventory-dashboard">
          <aside className="inventory-nav">
            <div className="inventory-brand-mark">IT</div>

            <div className="inventory-nav-lines">
              <span className="active" />
              <span />
              <span />
              <span />
              <span />
            </div>
          </aside>

          <div className="inventory-main">
            <div className="abstract-topbar">
              <div>
                <span className="abstract-heading" />
                <span className="abstract-subheading" />
              </div>

              <span className="abstract-avatar" />
            </div>

            <div className="inventory-stats">
              <div className="inventory-stat-card">
                <small>Total Assets</small>
                <strong>248</strong>
                <span />
              </div>

              <div className="inventory-stat-card">
                <small>Assigned</small>
                <strong>186</strong>
                <span />
              </div>

              <div className="inventory-stat-card">
                <small>Available</small>
                <strong>62</strong>
                <span />
              </div>
            </div>

            <div className="inventory-content-grid">
              <div className="inventory-device-panel">
                <div className="panel-title">
                  <span />
                  <span />
                </div>

                <div className="device-grid">
                  <div className="device-card large">
                    <div className="device-icon">▣</div>
                    <span>Laptop</span>
                  </div>

                  <div className="device-card">
                    <div className="device-icon">□</div>
                    <span>Monitor</span>
                  </div>

                  <div className="device-card">
                    <div className="device-icon">▤</div>
                    <span>Printer</span>
                  </div>

                  <div className="device-card">
                    <div className="device-icon">⌁</div>
                    <span>Network</span>
                  </div>

                  <div className="device-card">
                    <div className="device-icon">◉</div>
                    <span>Other</span>
                  </div>
                </div>
              </div>

              <div className="inventory-list-panel">
                <div className="panel-title">
                  <span />
                  <span />
                </div>

                <div className="abstract-table-row">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="abstract-table-row">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="abstract-table-row">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="abstract-table-row">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="visual-caption">ICT asset tracking and inventory monitoring</p>
    </div>
  )
}

function TicketingVisual() {
  return (
    <div className="project-visual" aria-hidden="true">
      <div className="visual-window">
        <WindowHeader />

        <div className="visual-body trackit-dashboard">
          <aside className="trackit-nav">
            <div className="trackit-brand-mark">T</div>

            <div className="trackit-profile">
              <span className="trackit-profile-avatar" />
              <div>
                <span />
                <span />
              </div>
            </div>

            <div className="trackit-nav-lines">
              <span className="active" />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </aside>

          <div className="trackit-main">
            <div className="abstract-topbar">
              <div>
                <span className="abstract-heading" />
                <span className="abstract-subheading" />
              </div>

              <span className="abstract-avatar" />
            </div>

            <div className="trackit-overview">
              <div>
                <span className="trackit-eyebrow" />
                <span className="trackit-title" />
                <span className="trackit-description" />
              </div>

              <span className="trackit-overview-icon">✓</span>
            </div>

            <div className="trackit-stats">
              <div className="trackit-stat-card">
                <small>Tasks</small>
                <strong>33</strong>
                <span />
              </div>

              <div className="trackit-stat-card">
                <small>Requests</small>
                <strong>248</strong>
                <span />
              </div>

              <div className="trackit-stat-card">
                <small>Completed</small>
                <strong>186</strong>
                <span />
              </div>
            </div>

            <div className="trackit-content-grid">
              <div className="trackit-chart-panel">
                <div className="panel-title">
                  <span />
                  <span />
                </div>

                <div className="trackit-chart-layout">
                  <div className="trackit-donut">
                    <div className="trackit-donut-center">
                      <strong>72%</strong>
                      <small>Resolved</small>
                    </div>
                  </div>

                  <div className="trackit-legend">
                    <div>
                      <span className="legend-dot first" />
                      <span />
                    </div>

                    <div>
                      <span className="legend-dot second" />
                      <span />
                    </div>

                    <div>
                      <span className="legend-dot third" />
                      <span />
                    </div>
                  </div>
                </div>
              </div>

              <div className="trackit-table-panel">
                <div className="panel-title">
                  <span />
                  <span />
                </div>

                <div className="abstract-table-row">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="abstract-table-row">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="abstract-table-row">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="abstract-table-row">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="visual-caption">Request tracking dashboard and workflow</p>
    </div>
  )
}

function MedicalVisual() {
  return (
    <div className="project-visual" aria-hidden="true">
      <div className="visual-window">
        <WindowHeader />

        <div className="visual-body map-dashboard">
          <aside className="map-nav">
            <div className="map-brand">
              <span className="map-brand-icon">+</span>
              <span className="map-brand-line" />
            </div>

            <div className="map-nav-lines">
              <span className="active" />
              <span />
              <span />
              <span />
              <span />
            </div>
          </aside>

          <div className="map-main">
            <div className="abstract-topbar">
              <div>
                <span className="abstract-heading" />
                <span className="abstract-subheading" />
              </div>

              <span className="abstract-avatar" />
            </div>

            <div className="map-content-grid">
              <div className="map-system-panel">
                <span className="map-page-title" />

                <div className="map-info-card">
                  <span className="map-info-kicker" />
                  <span className="map-info-heading" />
                  <span className="map-info-line medium" />
                  <span className="map-info-line short" />
                </div>

                <div className="map-records">
                  <div className="map-record-row">
                    <span />
                    <span />
                    <span />
                  </div>

                  <div className="map-record-row">
                    <span />
                    <span />
                    <span />
                  </div>

                  <div className="map-record-row">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>

              <div className="map-document-shell">
                <div className="map-document">
                  <div className="map-doc-header">
                    <span className="map-doc-logo">+</span>

                    <div className="map-doc-heading-group">
                      <span />
                      <span />
                      <span />
                    </div>

                    <span className="map-doc-logo secondary">✦</span>
                  </div>

                  <span className="map-doc-title" />
                  <span className="map-doc-subtitle" />

                  <div className="map-doc-content">
                    <span className="map-doc-line short" />
                    <span className="map-doc-line" />
                    <span className="map-doc-line medium" />
                    <span className="map-doc-line" />
                  </div>

                  <div className="map-doc-columns">
                    <div>
                      <span />
                      <span />
                    </div>

                    <div>
                      <span />
                      <span />
                    </div>

                    <div>
                      <span />
                      <span />
                    </div>
                  </div>

                  <div className="map-signoff-section">
                    <div className="map-signoff-row">
                      <div className="map-signoff-item">
                        <small>Prepared by</small>
                        <span className="map-signoff-line" />
                        <span className="map-signoff-name" />
                      </div>

                      <div className="map-signoff-item">
                        <small>Reviewed by</small>
                        <span className="map-signoff-line" />
                        <span className="map-signoff-name" />
                      </div>
                    </div>

                    <div className="map-signoff-final">
                      <div className="map-signoff-item">
                        <small>Approved by</small>
                        <span className="map-signoff-line" />
                        <span className="map-signoff-name" />
                      </div>
                    </div>
                  </div>

                  <span className="map-document-badge">Guarantee Letter</span>
                  
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="visual-caption">
        Medical assistance records and guarantee-letter processing
      </p>
    </div>
  )
}

function ProjectVisual({ type }) {
  if (type === 'inventory') {
    return <InventoryVisual />
  }

  if (type === 'ticketing') {
    return <TicketingVisual />
  }

  return <MedicalVisual />
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-body">

        <h3>{project.title}</h3>

        <p>{project.summary}</p>

        <p className="project-contribution">{project.contribution}</p>

        <ul className="tag-list" aria-label={`${project.title} technologies`}>
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </div>

      <ProjectVisual type={project.visualType} />
    </article>
  )
}

export default ProjectCard