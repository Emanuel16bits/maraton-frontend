<template>
  <div>
    <h1>{{ esEdicion ? 'Editar Ciudad' : 'Nueva Ciudad' }}</h1>

    <Form @submit="onSubmit" :validation-schema="ciudadSchema">
      <div class="form-group">
        <label for="nombre">Nombre:</label>
        <Field name="nombre" type="text" v-model="ciudad.nombre" class="input" />
        <ErrorMessage name="nombre" class="error-message" />
      </div>

      <div class="actions">
        <button type="submit" class="btn">
          {{ esEdicion ? 'Actualizar' : 'Guardar' }}
        </button>
        <router-link to="/ciudades" class="btn btn-cancel"> Cancelar </router-link>
      </div>
    </Form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Form, Field, ErrorMessage } from 'vee-validate'
import { ciudadSchema } from '../schemas/ciudadSchema'

const route = useRoute()
const router = useRouter()

const ciudad = ref({
  id: null,
  nombre: '',
})

const esEdicion = ref(false)

onMounted(() => {
  const ciudadId = route.params.id
  if (ciudadId && ciudadId !== 'nuevo') {
    const ciudades = [
      { id: 1, nombre: 'Buenos Aires' },
      { id: 2, nombre: 'Córdoba' },
    ]
    const ciudadEncontrada = ciudades.find((c) => c.id === Number(ciudadId))
    if (ciudadEncontrada) {
      ciudad.value = { ...ciudadEncontrada }
      esEdicion.value = true
    } else {
      router.push('/ciudades')
    }
  }
})

const onSubmit = async (values, { resetForm }) => {
  try {
    if (esEdicion.value) {
      console.log('Actualizando ciudad:', values)
    } else {
      console.log('Creando nueva ciudad:', values)
    }
    router.push('/ciudades')
    resetForm()
  } catch (error) {
    console.error('Error al guardar la ciudad:', error)
  }
}
</script>

<style scoped>
@import '@/assets/styles/formularios.css';
</style>
