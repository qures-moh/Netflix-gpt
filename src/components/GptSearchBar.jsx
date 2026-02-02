import { useDispatch, useSelector } from "react-redux";
import  lang from "../hooks/languageConstants";
import { useRef } from "react";
import genAI from "../utils/gemini";
import openai from "../utils/openai";
import { Api_options } from "../utils/constants";
import { addGptMovieResult } from "../utils/gptSlice";
const GptSearchBar = () => {
  const dispatch=useDispatch();
  const searchInput=useRef(null);
    const langkey=useSelector((store=>store.config.lang));
    
      const fetchMovie = async (movieName) => {
    const response = await fetch(
      `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(
        movieName
      )}&include_adult=false&language=en-US&page=1`,
      Api_options
    );

    if (!response.ok) return null;
    const data = await response.json();
    return data?.results?.[0]; // Return first match for simplicity
  }; 

    const handleGptClick=async()=>{
        const userInput = searchInput.current.value;
  if (!userInput) {
    alert("Please enter a movie theme or genre!");
    return;
  }
    
      
  const prompt = `
    Act as a movie recommendation system and suggest 5 movies for the topic: "${userInput}".
    Only return names separated by commas, like this example: Gadar, Sholay, Dhamal, Don, Tarzan.
  `;

    try {
   const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });
     const result = await model.generateContent(prompt);
      const content = result.response.text();



      const movieNames = content.split(",").map((m) => m.trim());
      const movieData = await Promise.all(movieNames.map(fetchMovie));

     dispatch(  addGptMovieResult(movieData))

      // TODO: Dispatch to Redux or set local state to display movie cards

    } catch (error) {
      console.error("Gemini API Error:", error);
    }
  };


 


    
  return (
    <div className="z-10 flex justify-center items-center pt-[10%] ">
      <form className="bg-white rounded-2xl shadow-md p-4 flex w-1/3" onSubmit={(e)=>e.preventDefault()}>
        <input
        ref={searchInput}
          type="text"
          placeholder={lang[langkey].gptSearchPlaceholder}
          className="flex-grow px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none"
        />
        <button
        onClick={handleGptClick}
          type="submit"
          className="bg-red-600 text-white px-4 py-2 rounded-r-lg hover:bg-red-700 transition"
        >
          {lang[langkey].search}
        </button>
      </form>
    </div>
  );
};

export default GptSearchBar;
