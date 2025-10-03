import * as yup from 'yup'

export const atletaSchema = yup.object().shape({
  dni: yup
    .number()
    .typeError('El dni debe ser un numero')
    .required('El dni es obligatorio')
    .positive('El dni debe ser un numero positivo')
    .integer('El dni debe ser un numero entero'),
  nombre: yup
    .string()
    .required('El nombre es obligatorio')
    .min(3, 'El nombre debe tener al menos 3 caracteres'),
  tiempo: yup
    .string()
    .required('El tiempo es obligatorio')
    .matches(/^\d+h \d+m \d+s$/, 'Formato invalido'),
  posicion: yup
    .number()
    .typeError('La posicion debe ser un numero')
    .required('La posicion es obligatoria')
    .positive('La posicion debe ser un numero positivo')
    .integer('La posicion debe ser un numero entero'),
  ciudadId: yup.number().required('La ciudad es obligatoria').positive('Seleccione una ciudad'),
})
