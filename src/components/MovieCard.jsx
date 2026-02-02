import { Poster_Path } from "../utils/constants";

const MovieCard = ({ posterPath }) => {
  if (!posterPath) return null; // prevent broken image

  return (
    <div className="w-40 h-60 flex-shrink-0 rounded-lg overflow-hidden hover:scale-105 transition-transform duration-200">
      <img
        className="w-full h-full object-cover"
        src={Poster_Path + posterPath}
        alt="Movie Poster"
      />
    </div>
  );
};

export default MovieCard;
