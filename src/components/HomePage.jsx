import { useState } from "react";
import MovieList from "./MovieList";
import { movies } from '../movies.json';

function HomePage() {
  const [query, setQuery] = useState("");
  const keys = ["title", "director", "rating", "year"];
  const search = (movies) => {
    return movies.filter((item) => 
      keys.some((key) => String(item[key]).toLowerCase().includes(query))
    )
  };
  return (
    <>
      <div className="card" style={{margin:'1rem', padding: '1rem'}}>
        <label htmlFor="search">Search for a movie</label>
        <input
          type="text" 
          name="search" 
          placeholder="Search ..."
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="row">
        <div className="col-12">
          <MovieList data={search(movies)} />
        </div>
      </div>
    </>
  )
}

export default HomePage;