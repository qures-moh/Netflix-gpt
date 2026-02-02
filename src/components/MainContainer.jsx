import { useSelector } from "react-redux";
import VideoBackground from "./VideoBackGround"
import VideoTitle from "./VideoTitle";
const MainContainer=()=>{
   const movies= useSelector((store=>store.movies.nowPlayingMovies))
   if(movies===null)return;

    if (!movies || movies.length < 3) return <div>Loading...</div>;
 
   const {original_title,overview,id}=movies[3];

    return(
        <div>
                 <VideoBackground  movieId={id}/>
                       <VideoTitle title={original_title} overview={overview}/>
             

        </div>
    )
}
export default MainContainer;