<script setup>
import { ref, onMounted } from 'vue'
import { detallesPelicula } from '../../services/tmdb'
import PeliculaDetalle from '../components/PeliculaDetalle.vue'
import { useRoute } from 'vue-router'


const peliculaDetalle = ref(null)
const route = useRoute()


onMounted(async () => {
  peliculaDetalle.value = await detallesPelicula(route.params.id)
})

</script>

<template>
  <div>
      <PeliculaDetalle
        v-if="peliculaDetalle" 
        :pelicula="peliculaDetalle" 
      />
  </div>
</template>
