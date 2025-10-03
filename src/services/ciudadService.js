import api from '../config/api'

const CiudadService = {
  async obtenerTodas() {
    try {
      const response = await api.get('/ciudades')
      return response.data
    } catch (error) {
      console.error('Error al obtener las ciudades', error)
      throw error
    }
  },

  async obtenerPorId(id) {
    try {
      const response = await api.get(`/ciudades/${id}`)
      return response.data
    } catch (error) {
      console.error(`Error al obtener la ciudad ${id}`, error)
      throw error
    }
  },

  async crear(ciudad) {
    try {
      const response = await api.post('/ciudades', ciudad)
      return response.data
    } catch (error) {
      console.error('Error al crear la ciudad', error)
      throw error
    }
  },

  async actualizar(id, ciudad) {
    try {
      const response = await api.put(`/ciudades/${id}`, ciudad)
      return response.data
    } catch (error) {
      console.error(`Error al actualizar la ciudad ${id}`, error)
      throw error
    }
  },

  async eliminar(id) {
    try {
      await api.delete(`/ciudades/${id}`)
    } catch (error) {
      console.error(`Error al eliminar la ciudad ${id}`, error)
      throw error
    }
  },
}

export default CiudadService
