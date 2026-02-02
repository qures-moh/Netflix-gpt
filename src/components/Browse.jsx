import { useSelector } from "react-redux";
import { useNowPlayingMovies } from "../hooks/useNowPlayingMovies";
import { usePopularMovie } from "../hooks/usePopularMovie";
import { useTopRated } from "../hooks/useTopRated";
import Header from "./Header";

import MainContainer from "./MainContainer";
import SecondaryContainer from "./SecondaryContainer";
import GptSearch from "./GptSearch";

const Browse=()=>{
   useNowPlayingMovies();
   usePopularMovie();
   useTopRated();
   const gpt=useSelector((store=>store.gpt));
   const {toggleSearchBar}=gpt
    return(
        <div>
             <Header/>
            {toggleSearchBar ? <GptSearch/>:
            <>
                       
            <MainContainer/>
             <SecondaryContainer/>
            </>
             
            
           
}

        </div>
    )
}
export default Browse;