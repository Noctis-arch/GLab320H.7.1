import { useState, useEffect } from "react";
import "./App.css";

import Form from "./components/Form";
import MovieDisplay from "./components/MovieDisplay";

export default function App() {
  const apiKey = import.meta.env.VITE_OMDB_API_KEY;

  const [movie, setMovie] = useState(null);

  const getMovie = async (searchTerm) => {
    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${apiKey}&t=${searchTerm}`
      );

      const data = await response.json();
      setMovie(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getMovie("Clueless");
  }, []);

  return (
    <div className="App">
      <Form moviesearch={getMovie} />
      <MovieDisplay movie={movie} />
    </div>
  );
}