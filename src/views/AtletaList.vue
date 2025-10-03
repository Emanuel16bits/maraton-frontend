<template>
  <div class="container">
    <div class="header">
      <h2>Lista de Atletas</h2>
      <router-link to="/atletas/nuevo" class="btn btn-primary"> Nuevo Atleta </router-link>
    </div>

    <table class="table">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Dni</th>
          <th>Tiempo</th>
          <th>Ciudad</th>
          <th>Posición</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="atleta in atletas" :key="atleta.id" :class="getPodioClass(atleta.posicion)">
          <td>
            <span v-if="atleta.posicion <= 3" class="podium-icon">
              {{ getPodiumIcon(atleta.posicion) }}
            </span>
            {{ atleta.nombre }}
          </td>
          <td>{{ atleta.dni }}</td>
          <td>{{ atleta.tiempo }}</td>
          <td>{{ getCiudadNombre(atleta.ciudadId) }}</td>
          <td class="position-cell">
            <span class="position-badge">{{ atleta.posicion }}°</span>
          </td>
          <td class="actions">
            <router-link :to="`/atletas/editar/${atleta.id}`" class="btn-icon">✏️</router-link>
            <button @click="eliminarAtleta(atleta.id)" class="btn-icon danger">🗑️</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import '@/assets/styles/atletas.css'
import AtletaService from '@/services/atletaService'
import CiudadService from '@/services/ciudadService'

const router = useRouter()
const atletas = ref([])
const ciudades = ref([])

const cargarDatos = async () => {
  try {
    ciudades.value = await CiudadService.obtenerTodas()
    atletas.value = await AtletaService.obtenerTodos()
  } catch (error) {
    console.error('Error al cargar datos', error)
    alert('Error al cargar datos')
  }
}

const getCiudadNombre = (ciudadId) => {
  const ciudad = ciudades.value.find((c) => c.id === ciudadId)
  return ciudad ? ciudad.nombre : '-'
}

const eliminarAtleta = (id) => {
  if (confirm('¿Estás seguro de eliminar este atleta?')) {
    atletas.value = atletas.value.filter((a) => a.id !== id)
  }
}

const getPodioClass = (posicion) => {
  if (posicion === 1) return 'gold'
  if (posicion === 2) return 'silver'
  if (posicion === 3) return 'bronze'
  return ''
}

const getPodiumIcon = (posicion) => {
  return ['🥇', '🥈', '🥉'][posicion - 1] || ''
}
</script>
