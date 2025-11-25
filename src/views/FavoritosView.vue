<script setup>
import GrillaPeliculas from '../components/GrillaPeliculas.vue'
import { favoritosStore } from '../stores/favoritos'


const FavoritosStore = favoritosStore()

</script>

<template>
  <div class="container py-5">
   
    <h2 class="mb-4 text-start">Favoritos</h2>

    <div class="mb-5">
      <GrillaPeliculas :peliculas="FavoritosStore.favoritos" />
    </div>

  </div>
</template>