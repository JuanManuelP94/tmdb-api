<script setup>
import { ref, onMounted, watch } from 'vue'
import { buscarPeliculas, buscarPeliculasConGenero } from '../../services/tmdb'
import { useRoute } from 'vue-router'
import GrillaPeliculas from '../components/GrillaPeliculas.vue'

const resultados = ref([])
const route = useRoute()

async function cargarResultados() {
  const query = route.params.query
  const genero = route.query.genero   

  let peliculas

  
  if (genero) {
    peliculas = await buscarPeliculasConGenero(query, genero)
  } 
  
  else {
    peliculas = await buscarPeliculas(query)
  }

  resultados.value = peliculas
}

onMounted(cargarResultados)

// para detectar cambios
watch(() => route.fullPath, cargarResultados)
</script>

<template>
  <div class="container mt-4">
    <h2>Resultados de búsqueda para "{{ route.params.query }}"</h2>
    <GrillaPeliculas :peliculas="resultados" />
  </div>
</template>