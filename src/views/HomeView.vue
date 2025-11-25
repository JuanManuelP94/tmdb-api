<script setup>
import { ref, onMounted } from 'vue'
import { peliculasPopulares } from '../../services/tmdb'
import GrillaPeliculas from '../components/GrillaPeliculas.vue'


const peliculas = ref([])

onMounted(async () => {
  peliculas.value = await peliculasPopulares()
})

</script>

<template>
  <div class="container py-5">

    <h2 class="mb-4 text-center">Películas Populares</h2>

    <p class="text-center text-muted mb-4">
      Descubre las películas que todos están viendo
    </p>

    <div class="mb-5">
      <GrillaPeliculas :peliculas="peliculas" />
    </div>

  </div>
</template>