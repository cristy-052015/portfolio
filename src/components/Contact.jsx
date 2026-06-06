function Contact() {
  return (
    <section id="contact" className="section section-muted">
      <div className="container contact-simple">
        <p className="section-kicker">Let us connect</p>

        <h2>Contact Me</h2>

        <p className="contact-description">
          Interested in working together or discussing an opportunity? Feel
          free to get in touch.
        </p>

        <a
          className="button button-primary contact-email-button"
          href="mailto:tubianocarolcristy@gmail.com?subject=Portfolio%20Inquiry"
        >
          Send an Email
        </a>

        <div className="contact-social-links" aria-label="Professional profiles">
          <a
            className="contact-icon-link"
            href="https://github.com/cristy-052015"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
          >
            <svg
              className="contact-icon"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fill="currentColor"
                d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.41 7.86 10.94.58.1.79-.25.79-.56 0-.28-.01-1.2-.02-2.17-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.27-1.68-1.27-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.76 2.67 1.25 3.32.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.71 0-1.26.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.19 1.18a11.1 11.1 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.82 1.18 3.08 0 4.44-2.69 5.41-5.26 5.69.41.36.78 1.08.78 2.18 0 1.58-.01 2.86-.01 3.25 0 .31.21.67.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
              />
            </svg>
          </a>

          <a
            className="contact-icon-link"
            href="https://gitlab.com/carolcristy17"
            target="_blank"
            rel="noreferrer"
            aria-label="GitLab profile"
            title="GitLab"
          >
            <svg
              className="contact-icon"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fill="currentColor"
                d="m12 22.2 4.4-13.54H7.6L12 22.2Zm0 0L7.6 8.66H1.92L12 22.2ZM1.92 8.66.28 13.7a1.12 1.12 0 0 0 .4 1.25L12 22.2 1.92 8.66Zm0 0L4.15 1.8a.56.56 0 0 1 1.06 0L7.6 8.66H1.92ZM12 22.2l4.4-13.54h5.68L12 22.2Zm10.08-13.54 1.64 5.04a1.12 1.12 0 0 1-.4 1.25L12 22.2 22.08 8.66Zm0 0L19.85 1.8a.56.56 0 0 0-1.06 0L16.4 8.66h5.68Z"
              />
            </svg>
          </a>

          <a
            className="contact-icon-link"
            href="https://www.linkedin.com/in/carol-cristy-tubiano-2509551a4/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
          >
            <svg
              className="contact-icon"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fill="currentColor"
                d="M4.98 3.5A2.48 2.48 0 1 0 5 8.46 2.48 2.48 0 0 0 4.98 3.5ZM3 9.5h4v11H3v-11Zm7 0h3.83V11h.06c.53-1.01 1.83-2.08 3.76-2.08 4.02 0 4.76 2.65 4.76 6.09v5.49h-4v-4.87c0-1.16-.02-2.65-1.61-2.65-1.62 0-1.87 1.26-1.87 2.57v4.95h-4v-11Z"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact
