export default function Header() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50"
      style={{ background: "linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)" }}
    >
      <div className="nav-wrapper container">
        <a href="/" className="brand-logo" style={{ fontSize: "1.8rem", fontWeight: "700", letterSpacing: "-0.5px" }}>
          <i className="material-icons left" style={{ fontSize: "2rem" }}>
            movie
          </i>
          Pickafilm
        </a>
      </div>
    </nav>
  )
}
