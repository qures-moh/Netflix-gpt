import { useSelector } from "react-redux";
import MovieList from "./MovieList";

const GptMovieSuggestions=()=>{
    const {gptMovies}=useSelector((store=>store.gpt));
    if(!gptMovies){
        return null;
    }



    
    return(
        <div className="p-4 m-4 text-white opacity-90">
        <div >
           <MovieList title="GPT AI Recommendations 🎬" movies={gptMovies} />
        </div>
        </div>
    )
}
export default GptMovieSuggestions;