import { useEffect, useState } from "react"
import Footer from "./components/Footer"
import Header from "./components/Header"
import Moviegrid from "./components/Moviegrid"
import { Route, Routes,Link,BrowserRouter as Router } from "react-router-dom"
import Watchlist from "./components/watchlist"

export default function App() {
  const[movies,setMovies]=useState([]);
  let[watchlist,setWatchlist]=useState([]);
  let toggleWatchlist = (movieid) => {
    setWatchlist((prev)=>
    prev.includes(movieid)
  ?prev.filter((id)=> id !==movieid)
  :[...prev,movieid]
  );
  };
    useEffect(()=>{
        fetch('movies.json')
        .then((res)=>res.json())
        .then((data)=>setMovies(data));
    },[]);
    
  return (
      <>
      <div className="app">
      <Header/>
      <div className="container">
      <Router>
         <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/Watchlist">watchlist</Link>
            </li>
          </ul>
        </nav>
        <Routes>
          <Route path="/" 
          element={
          <Moviegrid 
          movies={movies} 
          watchlist={watchlist}
          toggleWatchlist={toggleWatchlist}
          />
          }/>
          <Route
           path="/Watchlist"
           element={
           <Watchlist 
            movies={movies}
            watchlist={watchlist} 
            toggleWatchlist={toggleWatchlist}
            />}/>
        </Routes>
      </Router>
      </div>
      </div>
      
      <Footer/>
      </>
  )
}
