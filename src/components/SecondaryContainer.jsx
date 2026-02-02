import { useSelector } from "react-redux";
import MovieCard from "./MovieCard";
import MovieList from "./MovieList"

  const SecondaryContainer=()=>{
    const movies=useSelector((store=>store.movies))
    return(
        <div>
          <MovieList title={"Now Playing Movies"}  movies={movies.nowPlayingMovies} />
          <MovieList title={"Popular"}  movies={movies.popularMovie} />
          <MovieList title={"Top Rated"}  movies={movies.topRatedMovie} />
          </div>
    )
}

export default SecondaryContainer;