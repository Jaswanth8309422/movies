import { useState } from "react";
import Moviecard from "./Moviecard"


export default function Moviegrid({movies,watchlist,toggleWatchlist}) {
  let[search,setSearch]=useState("");
  let[rating,setRating]=useState("All");
  let[genre,setGenre]=useState("All");
  let handleSearchchange=(e)=>{
    setSearch(e.target.value);
  };
  let handlegenrechange=(e)=>{
    setGenre(e.target.value);
  };
  let handleratingchange=(e)=>{
    setRating(e.target.value);
  };
  let filteredSearchMovies = (movie)=>{
    return movie.title.toLowerCase().includes(search.toLowerCase());
  };
  let filterRatingChanged = (movie,rating)=>{
    if(rating == "All") {
      return true;
    }
    if(rating == "good"){
      return movie.rating >= 8;
    }
    if(rating == "average"){
      return movie.rating >= 5 && movie.rating <8;
    }
     if(rating == "bad"){
      return movie.rating < 5;
    }
  };
  let filterGenreChanged = (movie, genre)=>{
    return genre === "All" || genre.toLowerCase() == movie.genre.toLowerCase();
  };
  let filteredMovies = movies.filter((movie)=>{
    return (filteredSearchMovies(movie) && filterRatingChanged(movie,rating) && filterGenreChanged(movie, genre));
  });
    
  return (
    <>
    <div className="container">
      <input
      type="text"
      name=""
      id=""
      className="search-input"
      value={search}
      placeholder="search ur favourite movies"
      onChange={handleSearchchange}
      />
      <div className="filter-bar">
        <div className="filter-slot">
          <label htmlFor="Genre">genre</label>
          <select name=""id="" className="filter-dropdown"value={genre} onChange={handlegenrechange}>
            <option value="All">All</option>
            <option value="drama">drama</option>
            <option value="fantasy">fantasy</option>
            <option value="horror">horror</option>
            <option value="action">action</option>
          </select>
        </div>
        <div className="filter-slot">
          <label htmlFor="rating">rating</label>
          <select name=""id=""className="filter-dropdown"value={rating} onChange={handleratingchange}>
            <option value="All">All</option>
            <option value="good">good</option>
            <option value="average">average</option>
            <option value="bad">bad</option>
          </select>
        </div>
      </div>
    </div>
    <div className='movies-grid'>
      {filteredMovies.map((movie)=>(
        <Moviecard movie={movie} key={movie.id} toggleWatchlist = {toggleWatchlist} isWatchlisted={watchlist.includes(movie.id)}/>
      ))} 
    </div>
    </>
  );
}
