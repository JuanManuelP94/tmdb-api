<script setup>
  import { defineProps } from 'vue'
  import { favoritosStore } from '../stores/favoritos'
  import { computed } from 'vue'

  const props = defineProps({
    pelicula: {
      type: Object,
      required: true
    }
  })

  const FavoritosStore = favoritosStore()
    const esFavorito = computed(() => FavoritosStore.esFavorito(props.pelicula.id))
  
</script>

<template>
    <button @click="FavoritosStore.toggleFavoritos(props.pelicula)" class="btn btn-link" style="text-decoration: none;">
    {{ esFavorito ? '❤️' : '🤍' }}
    </button>
</template>