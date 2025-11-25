<script setup>
  import { RouterLink } from 'vue-router'
  import { defineProps } from 'vue'
  import { favoritosStore } from '../stores/favoritos'
  import BotonFavoritos from './BotonFavoritos.vue'

  defineProps({
    pelicula: {
      type: Object,
      required: true
    },
  })
</script>

<template>
  <div class="container py-5">
    <div class="row g-4">

      
      <div class="col-12 col-md-4 text-center">
        <div class="card shadow-sm">
          <img 
            :src="`https://image.tmdb.org/t/p/w500${pelicula.backdrop_path}`" 
            class="card-img-top rounded" 
            :alt="pelicula.title"
          >
        </div>
      </div>

      
      <div class="col-12 col-md-8 d-flex flex-column">
        <div class="d-flex align-items-center mb-3">
          <h1 class="me-3">{{ pelicula.title }}</h1>
          <BotonFavoritos :pelicula="pelicula" />
        </div>

        <ul class="list-unstyled mb-3">
          <li><strong>Año:</strong> {{ pelicula.release_date }}</li>
          <li><strong>Rating:</strong> {{ pelicula.vote_average }}</li>
          <li><strong>Géneros:</strong> {{ pelicula.genres.map(g => g.name).join(', ') }}</li>
        </ul>

        <p class="lead">{{ pelicula.overview }}</p>
      </div>

    </div>
  </div>
</template>