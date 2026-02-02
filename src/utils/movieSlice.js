import { createSlice } from "@reduxjs/toolkit";

const movieSlice=createSlice({
    name:"movies",
    initialState:{
        nowPlayingMovies:null,
        movieTrailer:null,
        popularMovie:null,
        topRatedMovie:null,
    },
    reducers:{
        addNowPlayingMovies:(state,action)=>{
              state.nowPlayingMovies=action.payload;
        },
        addVideoTrailer:(state,action)=>{
            state.movieTrailer=action.payload;
        },
         addPopularMovie:(state,action)=>{
            state.popularMovie=action.payload;
        },
        addTopRated:(state,action)=>{
            state.topRatedMovie=action.payload;
        }
    }
});
export default movieSlice.reducer;
export const{addNowPlayingMovies,addVideoTrailer,addPopularMovie,addTopRated}=movieSlice.actions