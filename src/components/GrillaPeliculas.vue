<script setup>

  import { defineProps } from 'vue'
  import  PeliculaCard  from './PeliculaCard.vue'
  const props = defineProps({
    peliculas: {
      type: Array,
      required: true
    }
  })

</script>


<template>
  <div class="container py-4">
    <div class="row g-4">
      <div 
        class="col-6 col-sm-4 col-md-3 col-lg-2" 
        v-for="pelicula in peliculas" 
        :key="pelicula.id"
      >
        <PeliculaCard
            :pelicula = "pelicula"
        />
      </div>

    </div>
  </div>
</template>