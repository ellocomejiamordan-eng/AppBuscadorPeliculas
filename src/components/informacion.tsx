import "../styles/informacion.css"

interface Pelicula {
  Actors?: string;
  Director?: string;
  Awards?: string;
  Country?: string;
  Genre?: string;
  Plot?: string;
  Poster?: string;
}

interface Datos {
    datos?: Pelicula | null,
}

function Informacion({datos}: Datos){
    return(
        <div className="padre">
            <div className="contenedor"> 
                <img
                className="imagen" 
                src={datos?.Poster}
                />

                <article className="articulo-1">
                    <h4>Actors: {datos?.Actors}</h4>
                    <h4>Director: {datos?.Director}</h4>
                    <h4>Awars: {datos?.Awards}</h4>
                    <h4>Country: {datos?.Country}</h4>
                </article>

                <article className="articulo-2">
                    <h4>Genre: {datos?.Genre}</h4>
                    <h4>Plot: {datos?.Plot}</h4>
                </article>
            </div>
        </div>
    )
}

export default Informacion;