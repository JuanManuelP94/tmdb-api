<script setup>
  import { RouterLink } from 'vue-router'
  import { defineProps } from 'vue'
  import BotonFavoritos from './BotonFavoritos.vue'
  

  defineProps({
    pelicula: {
      type: Object,
      required: true
    },
  })
</script>

<template>
  <div class="card h-100 shadow-sm">
    
    <img 
      :src="`https://image.tmdb.org/t/p/w500${pelicula.poster_path}`" 
      class="card-img-top" 
      :alt="pelicula.title"
      style="height: 280px; object-fit: cover;"
    >

    <div class="card-body d-flex flex-column">
      
      <h5 class="card-title text-truncate" :title="pelicula.title">{{ pelicula.title }}</h5>

      <p class="card-text mb-1"><strong>Fecha:</strong> {{ pelicula.release_date }}</p>
      <p class="card-text"><strong>Rating:</strong> {{ pelicula.vote_average }}</p>

      
      <div class="mt-auto d-flex justify-content-between align-items-center">
        <BotonFavoritos :pelicula="pelicula" />
        <RouterLink :to="`/pelicula/${pelicula.id}`" class="btn btn-sm btn-primary">
          Ver detalle
        </RouterLink>
      </div>
    </div>
  </div>
</template>