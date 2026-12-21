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
        <div>
            <div> 
                <img
                className="imagen" 
                src={datos?.Poster}
                />
                <hr />
                <h3>{datos?.Actors}</h3>
                <h3>{datos?.Director}</h3>
                <h3>{datos?.Awards}</h3>
                <h3>{datos?.Country}</h3>
                <h3>{datos?.Genre}</h3>
                <hr />
                <h3>{datos?.Plot}</h3>
            </div>
        </div>
    )
}

export default Informacion;