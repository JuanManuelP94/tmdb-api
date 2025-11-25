import { defineStore } from 'pinia' //importamos pinia

export const favoritosStore = defineStore('favoritos', {
  state: () => ({
    favoritos: JSON.parse(localStorage.getItem('favoritos')) || [] // para comenzar el state con nuestros favoritos guardados en localStorage
  }),

  getters: {
    esFavorito: (state) => {
        return (id) => state.favoritos.some(p => p.id === id) // devuelve true o false si el id pasado por parametro esta en favoritos, es para el boton de favorito
    }
  },
    actions: {
        toggleFavoritos(pelicula) {
            const existe = this.favoritos.some(p => p.id === pelicula.id)
            if (!existe) {
                this.favoritos.push(pelicula)
            } else {
                this.favoritos = this.favoritos.filter(p => p.id !== pelicula.id)                
            }

            localStorage.setItem('favoritos', JSON.stringify(this.favoritos))
        }    }
})