import { Backgound_img } from "../utils/constants";
import GptMovieSuggestions from "./GptMovieSuggestions";
import GptSearchBar from "./GptSearchBar";

const GptSearch=()=>{
    return(
        <div >
                            <img className="w-full  h-full absolute -z-10" src={Backgound_img} />
           
           <GptSearchBar/>
           <GptMovieSuggestions/>
        </div>
    )
}
export default GptSearch;