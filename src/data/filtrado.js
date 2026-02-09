export const filtrado = {
  bomba: {
    titulo: "Bomba y filtrado",
    descripcion:
      "La bomba es el corazón del sistema. Su función es mover el agua a través del filtro para retener suciedad e impurezas. Por sí sola no limpia: necesita ciclos regulares de funcionamiento.",
    items: [
      "El filtrado debe realizarse todos los días durante la temporada de uso.",
      "Un buen tiempo de filtrado es clave para mantener el agua limpia.",
      "El filtrado ayuda al cloro a hacer su trabajo, pero no lo reemplaza.",
      "Un filtrado insuficiente provoca agua turbia o verde aunque haya cloro.",
      "Se puede usar la pileta con la bomba en filtrado o recirculación."

    ]
  },

  horas: {
    titulo: "¿Cuántas horas filtrar?",
    descripcion:
      "El filtrado funciona de manera automática mediante el timer. El tiempo puede ajustarse según el estado del agua.",
    items: [
      "El filtrado diario se realiza automáticamente con el timer.",
      "En condiciones normales, no es necesario modificar el tiempo programado.",
      "Si el agua está turbia, se puede agregar tiempo extra de filtrado de forma puntual.",
      "Evitar filtrar de más sin necesidad: más horas no siempre significan mejor agua.",
      "Después de lluvias fuertes, conviene aumentar algunas horas el filtrado y controlar el pH."
    ]
  },

  valvula: {
    titulo: "Válvula selectora",
    advertencia:
      " 🚫 Nunca mover la válvula selectora con la bomba encendida.Siempre apagar la bomba antes de cambiar de posición.",
    descripcion:
      "La válvula selectora define el recorrido del agua dentro del sistema de filtrado.",
    modos: [
      {
        nombre: "Filtrar",
        descripcion:
          "Modo normal de funcionamiento. El agua pasa por el filtro y vuelve limpia a la pileta."
      },
      {
        nombre: "Retrolavado",
        descripcion:
          "Se utiliza para limpiar la arena del filtro cuando está sucia. El agua sale al desagüe."
      },
      {
        nombre: "Enjuague",
        descripcion:
          "Acomoda la arena después del lavado antes de volver a filtrar."
      },
      {
        nombre: "Drenar",
        descripcion:
          "Envía el agua directamente al desagüe. Se usa para bajar el nivel de agua o aspirar suciedad pesada."
      }
    ],
    advertenciaExtra: [
      "No drenar más del 30% del volumen total de la pileta.",
      "Nunca vaciar completamente la pileta.",
      "Reponer agua luego del drenado.",
      "El retrolavado se realiza cuando el filtro está sucio, no en cada barrefondo.",
      "Apagar la bomba si el agua baja por debajo del skimmer y no tiene conectado el barrefondo para evitar que tome aire.",
      "Al usar el barrefondo en desagote, se recomienda dejar colocada la canasta del skimmer para retener piedras, restos de obra u objetos grandes y evitar que pasen por la bomba y la cañería."
    ]
  },

  barrefondo: {
    titulo: "Barrefondo",
    descripcion:
      "El barrefondo es un aspirador manual que permite limpiar el fondo de la pileta.",
    items: [
      "Conectar la manguera al barrefondo y al skimmer (dejando la canasta colocada).",
      "Purgar el aire de la manguera antes de comenzar, es decir, llenar la manguera de agua.",
      "Moverlo lentamente para no levantar suciedad y evitar que flote",
      "El barrefondo debe apoyar suavemente sobre el fondo, sin presionarlo.",
      "No usarlo como cepillo: guiar la suciedad hacia la succión.",
      "Usar en modo DRENADO cuando hay mucha suciedad, polvo o sedimento.",
      "Usar en modo FILTRADO solo para mantenimiento ligero.",
      "Durante el barrefondo, el nivel del skimmer no es crítico si la manguera está bien conectada y sin aire.",
      "Luego del drenado, reponer agua antes de volver al filtrado normal.",
    ]
  },

  cepillo: {
    titulo: "Cepillo",
    descripcion:
      "El cepillo se usa para desprender suciedad y algas adheridas a las paredes y al piso.",
    items: [
      "Usar cepillo de cerdas plásticas en piletas de fibra o lona.",
      "Usar cerdas duras solo en piletas de material.",
      "Cepillar paredes y fondo cuando se observe suciedad adherida.",
      "En agua verde, cepillar todos los días.",
      "Siempre cepillar antes de filtrar."
    ]
  },

  skimmer: {
    titulo: "Skimmer",
    descripcion:
      "El skimmer aspira el agua superficial y retiene hojas, insectos y suciedad flotante.",
    items: [
      "El nivel de agua debe estar a mitad del skimmer.",
      "Si el nivel baja demasiado, la bomba puede aspirar aire.",
      "Limpiar el canasto del skimmer con frecuencia.",
      "El skimmer es clave para evitar que la suciedad se hunda."
    ]
  },

  agua: {
    titulo: "Nivel y reposición de agua",
    descripcion:
      "El nivel correcto de agua es fundamental para el buen funcionamiento del sistema.",
    items: [
      "Reponer agua si el nivel baja por evaporación.",
      "En días de mucho calor, controlar el nivel con mayor frecuencia.",
      "Siempre mantener el agua a mitad del skimmer.",
      "Después de un drenado, reponer agua gradualmente.",
      "Si el agua sobrepasa el skimmer, conviene drenar un poco.",
      "Filtrar con el agua muy por encima del skimmer no daña el sistema, pero es menos eficiente.",
      "Si el agua tapa los retornos, se puede filtrar sin problemas, aunque no es lo ideal.",
      "Si el nivel está muy alto, se puede desagotar sin usar el barrefondo.",
      "En desagote directo, la bomba toma agua del skimmer y baja el nivel hasta ese punto."

    ]
  }
}
