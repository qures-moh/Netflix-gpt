import MovieCard from "./MovieCard";

const MovieList = ({ title, movies }) => {
  if (!movies) return null;

  return (
    <div className="px-6 bg-black text-white">
      <h1 className="text-3xl py-4 font-semibold">{title}</h1>

     <div className="flex overflow-x-scroll hide-scrollbar space-x-4 pb-4">
        {movies.map((movie) => (
          <MovieCard key={movie.id} id={movie.id} posterPath={movie.poster_path} />
        ))}
      </div>
    </div>
  );
};

export default MovieList;
