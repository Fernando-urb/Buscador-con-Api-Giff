import "./GifList.css"
import GifCard from "../GifCard/GifCard"

const GifList = ({gifs}) => {
if (gifs.length === 0){
  return <p className="no-results">No hay gifs</p>
}

  return (

    <div className="gif-list ">
      {
        gifs.map((gif) => (
          <GifCard key={gif.id} gif={gif} />
        )
      )
    }
    </div>
     )
    }
  
export default GifList 
