<template>
  <div class="container">
    <div class="header">
      <h2>Lista de Ciudades</h2>
      <router-link to="/ciudades/nuevo" class="btn btn-primary">Nueva Ciudad</router-link>
    </div>

    <div v-if="cargando" class="loading">Cargando ciudades...</div>
    <div v-else-if="error" class="error">Error al cargar las ciudades</div>

    <ul v-else class="lista">
      <li v-for="ciudad in ciudades" :key="ciudad.id" class="item">
        <span>{{ ciudad.nombre }}</span>
        <div class="item-actions">
          <router-link :to="`/ciudades/${ciudad.id}`" class="btn-edit">
            <i class="fas fa-edit"></i> Editar
          </router-link>
          <button @click="confirmarEliminar(ciudad.id)" class="btn-delete">
            <i class="fas fa-trash"></i> Eliminar
          </button>
        </div>
      </li>
    </ul>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import CiudadService from '@/services/ciudadService'

export default {
  setup() {
    const ciudades = ref([])
    const cargando = ref(true)
    const error = ref(null)
    const router = useRouter()

    const cargarCiudades = async () => {
      try {
        cargando.value = true
        ciudades.value = await CiudadService.obtenerTodas()
        error.value = null
      } catch (err) {
        console.error('Error al cargar ciudades', err)
        error.value = 'No se pudieron cargar las ciudades'
      } finally {
        cargando.value = false
      }
    }

    const confirmarEliminar = (id) => {
      if (confirm('¿Está seguro de que desea eliminar esta ciudad?')) {
        eliminarCiudad(id)
      }
    }

    const eliminarCiudad = async (id) => {
      try {
        await CiudadService.eliminar(id)
        await cargarCiudades()
      } catch (err) {
        console.error('Error al eliminar ciudad', err)
        alert('Error al eliminar la ciudad')
      }
    }
    return {
      ciudades,
      cargando,
      error,
      eliminarCiudad,
      confirmarEliminar,
    }
  },
}
</script>

<style scoped>
@import '@/assets/styles/ciudades.css';

.loading {
  text-align: center;
  padding: 20px;
  color: #666;
}

.error {
  color: #e74c3c;
  padding: 10px;
  background-color: #fde8e8;
  border-radius: 4px;
  margin: 10px 0;
}
</style>
