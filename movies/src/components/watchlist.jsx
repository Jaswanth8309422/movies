import React from "react";
import Moviecard from "./Moviecard";

export default function Watchlist({movies, watchlist, toggleWatchlist}) {
  return (
    <>
      <h1 className="title">your watchlist</h1>
      <div className="watchlist">
        {watchlist.map((id) => {
          let movie = movies.find((movie) => movie.id === id);
          return (
            <Moviecard
              key={id}
              movie={movie}
              toggleWatchlist={toggleWatchlist}
              isWatchlisted={true}
            />
          );
        })}
      </div>
    </>
  );
}
