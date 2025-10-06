import { useEffect, useState } from "react";
import "./App.css";
import GifList from "./components/GifList/GifList";

function App() {
  // estado para la busqueda del usuario

  const [query, setQuery] = useState("Veggeta");

  // estado para los gifs

  const [gifs, setGifs] = useState([]);

  // useEffect para hacer el fetch a la api con el apiky + la palabara que busque el usuario

  useEffect(() => {
    if (!query) return;

    const fetchGifs = async () => {
      try {
        const apiKey = import.meta.env.VITE_GIPHY_API_KEY;
        const url = `https://api.giphy.com/v1/gifs/search?api_key=${apiKey}&q=${query}&limit=20`;
        const response = await fetch(url);
        const data = await response.json();
        setGifs(data.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchGifs();
  }, [query]);

  // funcion que se encarge de manejar el submit

  const handleSubmit = (e) => {
    e.preventDefault();
    const searchValue = e.target.elements.search.value.trim();
    if (searchValue) {
      setQuery(searchValue);
      e.target.reset();
    }
  };

  return (
    <div className="App">
      <h1>Buscador de Gifs 🔍</h1>
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          name="search"
          placeholder="buscar gifs"
          className="search-input"
          // value={query}
        />
       
        <button type="submit" className="search-btn">
          Buscar🔍
        </button>
  
      </form>
      <GifList gifs={gifs} />
    </div>
  );
}

export default App;


