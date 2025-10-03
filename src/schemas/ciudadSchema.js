import { object, string } from 'yup'

export const ciudadSchema = object({
  nombre: string()
    .required('El nombre es obligatorio')
    .min(3, 'El nombre debe tener al menos 3 caracteres')
    .max(50, 'El nombre no puede tener más de 50 caracteres'),
})
