
export default function Moviecard({movie,isWatchlisted,toggleWatchlist}) {
    let handleImage=(e)=>{
        e.target.src = "images/default.jpg";
    };
    let addClassforRating = (rating) => {
      if(rating>8){
        return "rating-good";
      } else if(rating>6){
        return "rating-ok";
      }else{
        return "rating-bad";
      }
    };

  return (
  <>
    <div className="movie-card">
      <img src={`images/${movie.image}`} alt={movie.title} />
      <div className="movie-card-info">
        <p className="movie-card-title">{movie.title}</p>
        <p className={`movie-card-rating ${addClassforRating(movie.rating)}`}>{movie.rating}</p>
        <p className="movie-card-genre">{movie.genre}</p>
      </div>
      <label className="switch">
        <input type="checkbox" checked={isWatchlisted}
        onChange={() => toggleWatchlist(movie.id)}/>
        <span className="slider">
          <span className="slider-label">{isWatchlisted ? "In Watchlist":"Move To Watchlist"}
          </span>
        </span>
      </label>
    </div>
    </>
  )
}
