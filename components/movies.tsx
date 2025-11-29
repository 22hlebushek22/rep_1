import Movie from "./movie"

interface MovieType {
  imdbID: string
  Title: string
  Year: string
  Type: string
  Poster: string
}

interface MoviesProps {
  movies: MovieType[]
}

export default function Movies({ movies }: MoviesProps) {
  return (
    <div className="row">
      {movies.map((movie) => (
        <Movie key={movie.imdbID} movie={movie} />
      ))}
    </div>
  )
}
