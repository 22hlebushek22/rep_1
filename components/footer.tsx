export default function Footer() {
  return (
    <footer
      className="page-footer"
      style={{ background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)", marginTop: "auto" }}
    >
      <div className="footer-copyright">
        <div className="container center-align" style={{ padding: "1rem 0" }}>
          <span style={{ opacity: 0.7 }}>
            © {new Date().getFullYear()} Pickafilm • Powered by OMDb API •
            <span style={{ marginLeft: "0.5rem", color: "#ff9800" }}>Built by me</span>
          </span>
        </div>
      </div>
    </footer>
  )
}
