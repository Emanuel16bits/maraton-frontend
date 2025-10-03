<template>
  <div class="form-container">
    <h2 class="form-title">{{ atletaId ? 'Editar Atleta' : 'Nuevo Atleta' }}</h2>

    <form @submit.prevent="guardar" class="form">
      <div class="form-group">
        <label for="nombre" class="form-label">Nombre</label>
        <input id="nombre" v-model="atleta.nombre" type="text" class="form-input" required />
      </div>

      <div class="form-group">
        <label for="dni" class="form-label">DNI</label>
        <input id="dni" v-model="atleta.dni" type="text" class="form-input" required />
      </div>

      <div class="form-group">
        <label for="tiempo" class="form-label">Tiempo (HH:MM:SS)</label>
        <input
          id="tiempo"
          v-model="atleta.tiempo"
          type="text"
          class="form-input"
          placeholder="00:00:00"
          required
        />
      </div>

      <div class="form-group">
        <label for="ciudad" class="form-label">Ciudad</label>
        <select id="ciudad" v-model="atleta.ciudadId" class="form-select" required>
          <option v-for="ciudad in ciudades" :key="ciudad.id" :value="ciudad.id">
            {{ ciudad.nombre }}
          </option>
        </select>
      </div>

      <div class="form-actions">
        <router-link to="/atletas" class="btn btn-secondary"> Cancelar </router-link>
        <button type="submit" class="btn btn-primary">
          {{ atletaId ? 'Actualizar' : 'Guardar' }}
        </button>
      </div>
    </form>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AtletaService from '@/services/atletaService'
import CiudadService from '@/services/ciudadService'

export default {
  setup() {
    const route = useRoute()
    const router = useRouter()
    const atletaId = route.params.id
    const atleta = ref({
      nombre: '',
      dni: '',
      tiempo: '00:00:00',
      ciudadId: '',
    })
    const ciudades = ref([])

    const cargarDatos = async () => {
      try {
        ciudades.value = await CiudadService.obtenerTodas()

        if (atletaId) {
          const atletaData = await AtletaService.obtenerPorId(atletaId)
          atleta.value = {
            ...atletaData,
            tiempo: atletaData.tiempo,
          }
        }
      } catch (error) {
        console.error('Error al cargar datos', error)
        alert('No se pudieron cargar los datos')
      }
    }

    const guardar = async () => {
      try {
        if (atletaId) {
          await AtletaService.actualizar(atletaId, atleta.value)
        } else {
          await AtletaService.crear(atleta.value)
        }
        router.push('/atletas')
      } catch (error) {
        console.error('Error al guardar', error)
        alert('Error al guardar')
      }
    }

    onMounted(() => {
      cargarDatos()
    })

    return {
      atleta,
      atletaId,
      ciudades,
      guardar,
    }
  },
}
</script>

<style scoped>
@import '@/assets/styles/formularios.css';
</style>
