import { useEffect } from "react";
import { Api_options } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import {addVideoTrailer} from "../utils/movieSlice"

 const VideoBackGround=({movieId})=>{

    const dispatch=useDispatch();
      const movieTrailer = useSelector((store) => store.movies.movieTrailer);
    const fetchTrailor= async()=>{
        const response= await fetch( `https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US`, Api_options)
        const data=await response.json();
        const {results}=data;
       
       const videoTrailer=results.filter((video=>video.type==="Trailer"));
       
         dispatch(addVideoTrailer( videoTrailer[0]))
    }
    useEffect(()=>{
       fetchTrailor();
    },[])
    return(
      <div >
      <div className="relative w-full h-[100vh] overflow-hidden  -z-10"> 
      {/* Background Video */}
      {movieTrailer && (
        <iframe
          className="absolute top-0 left-0 w-full h-full scale-125"
          src={`https://www.youtube.com/embed/${movieTrailer.key}?autoplay=1&mute=1&loop=1&playlist=${movieTrailer.key}&controls=0&showinfo=0&modestbranding=1`}
          title="YouTube video player"
          frameBorder="0"
          allow="autoplay; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
        ></iframe>
      )}
      </div>
      
      


        </div>
    )
}
export default VideoBackGround;