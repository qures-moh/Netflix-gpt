import { useDispatch, useSelector } from "react-redux";
import { Api_options } from "../utils/constants";
import {  addPopularMovie } from "../utils/movieSlice";
import { useEffect } from "react";

 export const usePopularMovie=()=>{
       const nowPlayingMovies=useSelector((store=>store.movies.popularMovie))
       const dispatch=useDispatch();
    useEffect(()=>{
       
      const fetchMovies=async()=>{
    const movies=  await fetch('https://api.themoviedb.org/3/movie/popular?language=en-US&page=1', Api_options)
    const json=await movies.json();
 
    
    dispatch(addPopularMovie(json.results));
      };
    !nowPlayingMovies&&  fetchMovies(); 
    },[])
}