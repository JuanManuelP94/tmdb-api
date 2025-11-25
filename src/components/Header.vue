<script setup>
    import { ref } from 'vue'
    import { RouterLink, useRouter } from 'vue-router'

    const router = useRouter()
    const query = ref('')
    const generoSeleccionado = ref('')

    function buscar() {
        if (!query.value) return   // sigue igual

        if (generoSeleccionado.value) {
            // si se selecciona un genero se aplica a la busqueda
            router.push(`/buscar/${query.value}?genero=${generoSeleccionado.value}`)
        } else {
            // si no se selecciona se busca normal
            router.push(`/buscar/${query.value}`)
        }

        query.value = ""
        generoSeleccionado.value = ""
    }


</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container">

      
      <RouterLink :to="`/`" class="navbar-brand">
         <img src="/src/assets/logo.png" alt="Logo" style="height: 100px;" />
      </RouterLink>

      
      <button 
        class="navbar-toggler" 
        type="button" 
        data-bs-toggle="collapse" 
        data-bs-target="#navbarContent"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      
      <div class="collapse navbar-collapse" id="navbarContent">

        
        <div class="ms-auto d-flex flex-column flex-lg-row align-items-lg-center gap-2 mt-3 mt-lg-0">

          
          <RouterLink 
            :to="`/favoritos`" 
            class="nav-link text-white ms-lg-3 me-lg-4"
          >
            Favoritos
          </RouterLink>

          
          <button class="btn btn-outline-light" @click="buscar">
            Buscar
          </button>

          
          <input 
            v-model="query"
            class="form-control"
            type="text"
            placeholder="Buscar película..."
            style="width: 200px;"
          >

          
          <select 
            v-model="generoSeleccionado" 
            class="form-select"
            style="width: 125px;"
          >
            <option value="">Géneros</option>
            <option value="28">Acción</option>
            <option value="12">Aventura</option>
            <option value="16">Animación</option>
            <option value="35">Comedia</option>
            <option value="80">Crimen</option>
            <option value="99">Documental</option>
            <option value="18">Drama</option>
            <option value="10751">Familia</option>
            <option value="14">Fantasía</option>
            <option value="36">Historia</option>
            <option value="27">Terror</option>
            <option value="10402">Música</option>
            <option value="9648">Misterio</option>
            <option value="10749">Romance</option>
            <option value="878">Ciencia ficción</option>
            <option value="10770">TV Movie</option>
            <option value="53">Suspenso</option>
            <option value="10752">Bélica</option>
            <option value="37">Western</option>
          </select>

        </div>
      </div>
    </div>
  </nav>
</template>