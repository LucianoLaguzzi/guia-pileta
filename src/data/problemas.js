import aguaTurbiaImg from "../assets/images/problemas/agua-turbia.jpg"
import aguaVerdeImg from "../assets/images/problemas/agua-verde.jpg"
import olorFuerteImg from "../assets/images/problemas/olor-fuerte.jpg"
import paredesResbalosasImg from "../assets/images/problemas/agua-verdin.jpg"

export const problemas = [
  {
    slug: "agua-turbia",
    titulo: "Agua turbia",
    descripcion: "El agua se ve opaca o sin brillo.",
    imagen: aguaTurbiaImg,

    prioridad: "media",
    primerPaso: "Revisar filtrado y medir pH antes de agregar productos.",

    queEs:
      "Es una pérdida de transparencia del agua. No siempre indica suciedad, pero sí un desequilibrio.",

    porQuePasa: [
      "Filtrado insuficiente",
      "Nivel de cloro bajo o inestable",
      "Suciedad en suspensión",
    ],

    queHacer: [
      "Medir pH y corregir si está fuera de rango",
      "Agregar clarificador diluido según indicación",
      "Dejar el agua en reposo sin filtrar para que la suciedad decante",
      "Pasar el barrefondo en desagote",
      "Reponer agua si es necesario",
      "Volver al filtrado automático normal"
    ],


    queNoHacer: [
      "Filtrar inmediatamente después de agregar clarificador",
      "Agregar muchos productos juntos",
      "Clorar en exceso sin medir",
      "Vaciar la pileta innecesariamente",
    ],

    verMas: ["/filtrado", "/ph"]
  },

  {
    slug: "agua-verde",
    titulo: "Agua verde",
    descripcion: "Presencia de algas en el agua.",
    imagen: aguaVerdeImg,

    prioridad: "alta",
    primerPaso: "Medir pH y luego aplicar cloro shock.",

    queEs:
      "El color verde indica proliferación de algas por falta de desinfección.",

    porQuePasa: [
      "Nivel de cloro insuficiente",
      "Altas temperaturas",
      "Falta de cepillado",
    ],

    queHacer: [
      "Aplicar cloro de shock",
      "Cepillar paredes y fondo",
      "Reforzar el tiempo de filtrado de forma puntual durante la recuperación",
      "Una vez recuperada el agua, volver al filtrado normal",
    ],

    queNoHacer: [
      "Usar alguicida sin cloro",
      "Ignorar el problema varios días",
    ],

    verMas: ["/mantenimiento", "/filtrado", "/ph"]
  },

  {
    slug: "olor-fuerte",
    titulo: "Olor fuerte",
    descripcion: "Olor intenso a cloro o químicos.",
    imagen: olorFuerteImg,

    prioridad: "media",
    primerPaso: "Realizar cloración de shock y ventilar.",

    queEs:
      "El olor fuerte suele ser cloro combinado, no exceso de cloro.",

    porQuePasa: [
      "Materia orgánica en el agua",
      "Falta de renovación parcial",
    ],

    queHacer: [
      "Realizar una cloración de shock",
      "Ventilar el área",
    ],

    queNoHacer: [
      "Agregar perfumes o químicos sin medir",
      "Pensar que es exceso de cloro y dejar de clorar",
    ],

    verMas: ["/mantenimiento", "/ph"]
  },

  {
    slug: "paredes-resbalosas",
    titulo: "Paredes resbalosas",
    descripcion: "Sensación viscosa al tacto.",
    imagen: paredesResbalosasImg,

    prioridad: "alta",
    primerPaso: "Cepillar paredes y aumentar nivel de cloro.",

    queEs:
      "Es una primera señal de algas invisibles adheridas a las superficies.",

    porQuePasa: [
      "Falta de cepillado",
      "Cloro bajo",
    ],

    queHacer: [
      "Cepillar bien paredes y piso",
      "Ajustar el nivel de cloro",
      "Reforzar el filtrado de forma temporal hasta estabilizar el agua",

    ],

    queNoHacer: [
      "Ignorar el síntoma",
      "Usar solo alguicida",
    ],

    verMas: ["/filtrado", "/mantenimiento"]
  },
]
