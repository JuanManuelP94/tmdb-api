const BASE_URL = 'https://api.themoviedb.org/3';
const TOKEN = import.meta.env.VITE_TMDB_TOKEN;

export async function peliculasPopulares() {
    try {
    const response = await fetch(`${BASE_URL}/trending/movie/day?language=es-ES`, { 
        headers: {
            Authorization: `Bearer ${TOKEN}`
        }
     })
    const data = await response.json();
    return data.results;

    } catch (error) {
        console.error("Error:", error);
    }
}

export async function buscarPeliculas(titulo) {
    try {
    const response = await fetch(`${BASE_URL}/search/movie?query=${titulo}&include_adult=false&language=es-ES&page=1`, { 
        headers: {
            Authorization: `Bearer ${TOKEN}`
        }
     })
    const data = await response.json();
    return data.results;

    } catch (error) {
        console.error("Error:", error);
    }
}


export async function detallesPelicula(id) {
    try {
    const response = await fetch(`${BASE_URL}/movie/${id}?language=es-ES`, { 
        headers: {
            Authorization: `Bearer ${TOKEN}`
        }
     })
    const data = await response.json();
    return data;

    } catch (error) {
        console.error("Error:", error);
    }
}

export async function peliculasPorGenero(idGenero) {
    try {
    const response = await fetch(`${BASE_URL}/discover/movie?with_genres=${idGenero}&language=es-ES`, { 
        headers: {
            Authorization: `Bearer ${TOKEN}`
        }
     })
    const data = await response.json();
    return data.results;

    } catch (error) {
        console.error("Error:", error);
    }
}

      
export async function buscarPeliculasConGenero(titulo, genero) {
  const data = await buscarPeliculas(titulo)

  if (!genero) return data

  return data.filter(p => p.genre_ids.includes(Number(genero)))
}