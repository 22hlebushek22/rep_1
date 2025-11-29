interface MovieType {
  imdbID: string
  Title: string
  Year: string
  Type: string
  Poster: string
}

interface MovieProps {
  movie: MovieType
}

export default function Movie({ movie }: MovieProps) {
  const posterUrl =
    movie.Poster !== "N/A"
      ? movie.Poster
      : `/placeholder.svg?height=450&width=300&query=${encodeURIComponent(movie.Title + " movie poster")}`

  return (
    <div className="col s12 m6 l4 xl3">
      <div
        className="card hoverable"
        style={{
          background: "rgba(255, 255, 255, 0.05)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          height: "100%",
          transition: "all 0.3s ease",
        }}
      >
        <div className="card-image">
          <img
            src={posterUrl || "/placeholder.svg"}
            alt={movie.Title}
            style={{
              width: "100%",
              height: "400px",
              objectFit: "cover",
              borderRadius: "4px 4px 0 0",
            }}
          />
          <span
            className="badge"
            style={{
              position: "absolute",
              top: "10px",
              right: "10px",
              background: "rgba(255, 152, 0, 0.9)",
              color: "#fff",
              padding: "4px 12px",
              borderRadius: "20px",
              fontWeight: "600",
              fontSize: "0.75rem",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            {movie.Type}
          </span>
        </div>
        <div className="card-content">
          <span
            className="card-title"
            style={{
              fontSize: "1.1rem",
              fontWeight: "600",
              lineHeight: "1.3",
              marginBottom: "0.5rem",
              display: "block",
            }}
          >
            {movie.Title}
          </span>
          <p style={{ opacity: 0.7, fontSize: "0.9rem" }}>
            <i className="material-icons tiny" style={{ verticalAlign: "middle", marginRight: "0.3rem" }}>
              calendar_today
            </i>
            {movie.Year}
          </p>
        </div>
      </div>
    </div>
  )
}
