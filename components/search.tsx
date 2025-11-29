"use client"

import { Component, type ChangeEvent, type KeyboardEvent } from "react"

interface SearchProps {
  searchMovies: (searchTerm: string, type: string) => void
}

interface SearchState {
  search: string
  type: string
}

export default class Search extends Component<SearchProps, SearchState> {
  constructor(props: SearchProps) {
    super(props)
    this.state = {
      search: "matrix",
      type: "all",
    }
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ search: e.target.value })
  }

  handleTypeChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ type: e.target.dataset.type || "all" })
  }

  handleSearch = () => {
    if (this.state.search.trim()) {
      this.props.searchMovies(this.state.search, this.state.type)
    }
  }

  handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && this.state.search.trim()) {
      this.props.searchMovies(this.state.search, this.state.type)
    }
  }

  render() {
    const { search, type } = this.state

    return (
      <div className="row" style={{ marginTop: "2rem", marginBottom: "3rem" }}>
        <div className="col s12">
          <div
            className="card"
            style={{ background: "rgba(255, 255, 255, 0.05)", border: "1px solid rgba(255, 255, 255, 0.1)" }}
          >
            <div className="card-content">
              <div className="row" style={{ marginBottom: "0.5rem" }}>
                <div className="input-field col s12 m8 l9">
                  <i className="material-icons prefix" style={{ color: "#ff9800" }}>
                    search
                  </i>
                  <input
                    id="search"
                    type="text"
                    value={search}
                    onChange={this.handleChange}
                    onKeyPress={this.handleKeyPress}
                    placeholder="Search for movies or series..."
                    style={{ color: "#fff", fontSize: "1.1rem" }}
                  />
                </div>
                <div className="col s12 m4 l3">
                  <button
                    className="btn waves-effect waves-light"
                    style={{
                      width: "100%",
                      marginTop: "1.5rem",
                      background: "linear-gradient(135deg, #ff9800 0%, #f57c00 100%)",
                      fontWeight: "600",
                    }}
                    onClick={this.handleSearch}
                  >
                    <i className="material-icons left">search</i>
                    Search
                  </button>
                </div>
              </div>

              <div className="row" style={{ marginBottom: 0 }}>
                <div className="col s12">
                  <p style={{ marginBottom: "0.5rem", opacity: 0.7 }}>
                    <i className="material-icons tiny" style={{ verticalAlign: "middle", marginRight: "0.3rem" }}>
                      filter_list
                    </i>
                    Filter by type:
                  </p>
                  <p>
                    <label style={{ marginRight: "1.5rem" }}>
                      <input
                        name="type"
                        type="radio"
                        data-type="all"
                        checked={type === "all"}
                        onChange={this.handleTypeChange}
                      />
                      <span>All</span>
                    </label>
                    <label style={{ marginRight: "1.5rem" }}>
                      <input
                        name="type"
                        type="radio"
                        data-type="movie"
                        checked={type === "movie"}
                        onChange={this.handleTypeChange}
                      />
                      <span>Movies</span>
                    </label>
                    <label>
                      <input
                        name="type"
                        type="radio"
                        data-type="series"
                        checked={type === "series"}
                        onChange={this.handleTypeChange}
                      />
                      <span>Series</span>
                    </label>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }
}
