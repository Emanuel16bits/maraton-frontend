import api from '../config/api'

const AtletaService = {
  async obtenerTodos() {
    try {
      const response = await api.get('/atletas')
      return response.data
    } catch (error) {
      console.error('Error al obtener los atletas:', error)
      throw error
    }
  },

  async obtenerPorId(id) {
    try {
      const response = await api.get(`/atletas/${id}`)
      return response.data
    } catch (error) {
      console.error(`Error al obtener al atleta ${id}:`, error)
      throw error
    }
  },

  async crear(atleta) {
    try {
      const response = await api.post('/atletas', atleta)
      return response.data
    } catch (error) {
      console.error('Error al crear al atleta:', error)
      throw error
    }
  },

  async actualizar(id, atleta) {
    try {
      const response = await api.put(`/atletas/${id}`, atleta)
      return response.data
    } catch (error) {
      console.error(`Error al actualizar al atleta ${id}:`, error)
      throw error
    }
  },

  async eliminar(id) {
    try {
      await api.delete(`/atletas/${id}`)
    } catch (error) {
      console.error(`Error al eliminar al atleta ${id}:`, error)
      throw error
    }
  },

  formatearTiempo(segundos) {
    if (!segundos) return '00:00:00'

    const horas = Math.floor(segundos / 3600)
    const minutos = Math.floor((segundos % 3600) / 60)
    const segs = segundos % 60

    return [
      horas.toString().padStart(2, '0'),
      minutos.toString().padStart(2, '0'),
      segs.toString().padStart(2, '0'),
    ].join(':')
  },

  parsearTiempo(tiempoStr) {
    if (!tiempoStr) return 0

    const [horas = 0, minutos = 0, segundos = 0] = tiempoStr.split(':').map(Number)
    return horas * 3600 + minutos * 60 + segundos
  },
}

export default AtletaService
