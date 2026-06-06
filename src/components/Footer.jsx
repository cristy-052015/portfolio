function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <a className="brand" href="#home">
          <span className="brand-mark">&lt;/&gt;</span>
          <span>Portfolio</span>
        </a>

        <p>
          © {new Date().getFullYear()} Carol Cristy. Built with React and CSS.
        </p>
      </div>
    </footer>
  )
}

export default Footer
