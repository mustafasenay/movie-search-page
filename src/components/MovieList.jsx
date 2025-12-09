function MovieList({data}) {
  return (
    <>
      {data.map((movie) => (
        <div  key={movie.id} className="card" style={{marginBottom: '1rem', margin:'1rem', padding:'1rem'}}>
          <h2 style={{margin:'5px', padding:'0px'}}>{movie.title}</h2>
          <h4 style={{margin:'5px', padding:'0px'}}>{movie.year} - {movie.director}</h4>
          <p style={{margin:'5px', padding:'0px'}}>{movie.genre} - {movie.rating}</p>
          <h6 style={{margin:'5px', padding:'0px'}}>{movie.description}</h6>
        </div>
      ))}
    </>
  )
}

export default MovieList;