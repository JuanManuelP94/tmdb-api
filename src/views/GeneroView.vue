<script setup>
import { ref, onMounted, watch } from 'vue'
import { peliculasPorGenero } from '../../services/tmdb'
import { useRoute } from 'vue-router'
import  GrillaPeliculas  from '../components/GrillaPeliculas.vue'


const resultados = ref([])
const route = useRoute()

async function cargarResultados() {
  resultados.value = await peliculasPorGenero(route.params.id)
}

onMounted(cargarResultados)

watch(() => route.params.id, cargarResultados)  // para detectar si busca sin salir de esta view

</script>

<template>
  
  <div class="container mt-4">
    <h2>{{ route.params.id }}</h2>
    <GrillaPeliculas :peliculas="resultados" />
  </div>
</template>
