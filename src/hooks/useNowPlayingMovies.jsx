import { useDispatch, useSelector, useStore } from "react-redux";
import { Api_options } from "../utils/constants";
import { addNowPlayingMovies } from "../utils/movieSlice";
import { useEffect } from "react";

 export const useNowPlayingMovies=()=>{
  const nowPlayingMovies=useSelector((store=>store.movies.nowPlayingMovies))
       const dispatch=useDispatch();
    useEffect(()=>{
       
      const fetchMovies=async()=>{
    const movies=  await fetch('https://api.themoviedb.org/3/movie/now_playing?page=1', Api_options);
    const json=await movies.json();
 
    
    dispatch(addNowPlayingMovies(json.results));
      };
    fetchMovies(); 
    },[])
}