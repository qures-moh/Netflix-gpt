import { useDispatch, useSelector } from "react-redux";
import { Api_options } from "../utils/constants";
import {  addTopRated } from "../utils/movieSlice";
import { useEffect } from "react";

 export const useTopRated=()=>{
       const dispatch=useDispatch();
         const topRatedMovie=useSelector((store=>store.movies.topRatedMovie))
    useEffect(()=>{
       
      const fetchMovies=async()=>{
    const movies=  await fetch("https://api.themoviedb.org/3/movie/top_rated", Api_options)
    const json=await movies.json();
 
    
    dispatch(addTopRated(json.results));
      };
      !topRatedMovie &&fetchMovies(); 
    },[])
}