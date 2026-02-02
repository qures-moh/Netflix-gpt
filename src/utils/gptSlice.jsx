import { createSlice } from "@reduxjs/toolkit";

const gptSlice=createSlice({
    name:"gpt",
    initialState:{
        toggleSearchBar:false,
        gptMovies:null
    },
    reducers:{
        addSearchBar:(state)=>{
            state.toggleSearchBar=!state.toggleSearchBar
        },
        addGptMovieResult:(state,action)=>{
         state.gptMovies=action.payload
        }
    }

});
export default gptSlice.reducer;
export const{addSearchBar,addGptMovieResult}=gptSlice.actions;