export default function Preloader() {
  return (
    <div className="center-align" style={{ marginTop: "4rem", marginBottom: "4rem" }}>
      <div className="preloader-wrapper big active">
        <div className="spinner-layer" style={{ borderColor: "#ff9800" }}>
          <div className="circle-clipper left">
            <div className="circle"></div>
          </div>
          <div className="gap-patch">
            <div className="circle"></div>
          </div>
          <div className="circle-clipper right">
            <div className="circle"></div>
          </div>
        </div>
      </div>
      <h5 style={{ marginTop: "2rem", opacity: 0.6 }}>Loading movies...</h5>
    </div>
  )
}
