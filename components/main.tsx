"use client"

import { Component } from "react"
import Header from "./header"
import Footer from "./footer"
import Search from "./search"
import Movies from "./movies"
import Preloader from "./preloader"

interface Movie {
  imdbID: string
  Title: string
  Year: string
  Type: string
  Poster: string
}

interface MainState {
  movies: Movie[]
  loading: boolean
}

export default class Main extends Component<{}, MainState> {
  constructor(props: {}) {
    super(props)
    this.state = {
      movies: [],
      loading: true,
    }
  }

  componentDidMount() {
    this.searchMovies("matrix", "all")
  }

  searchMovies = async (searchTerm: string, type: string) => {
    this.setState({ loading: true })

    try {
      const typeParam = type !== "all" ? `&type=${type}` : ""
      const response = await fetch(`https://www.omdbapi.com/?apikey=9b443b17&s=${searchTerm}${typeParam}`)
      const data = await response.json()


      if (data.Response === "True") {
        this.setState({
          movies: data.Search,
          loading: false,
        })
      } else {
        this.setState({
          movies: [],
          loading: false,
        })
      }
    } catch (error) {
      console.error("[v0] Error fetching movies:", error)
      this.setState({
        movies: [],
        loading: false,
      })
    }
  }

  render() {
    const { movies, loading } = this.state

    return (
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Header />

        <main style={{ flex: "1", paddingTop: "80px", paddingBottom: "2rem" }}>
          <div className="container">
            <Search searchMovies={this.searchMovies} />

            {loading ? (
              <Preloader />
            ) : movies.length > 0 ? (
              <Movies movies={movies} />
            ) : (
              <div className="center-align" style={{ marginTop: "4rem" }}>
                <i className="material-icons" style={{ fontSize: "5rem", opacity: 0.3 }}>
                  search_off
                </i>
                <h5 style={{ opacity: 0.6, marginTop: "1rem" }}>No movies found</h5>
                <p style={{ opacity: 0.5 }}>Try searching with different keywords</p>
              </div>
            )}
          </div>
        </main>

        <Footer />
      </div>
    )
  }
}
