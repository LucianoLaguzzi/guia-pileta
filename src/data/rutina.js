export const rutina = {
  cloro: {
    temporada: {
      titulo: "Cloro (en temporada)",
      objetivo: "Mantener el agua desinfectada sin excederse en el uso de productos.",
      items: [
        "Mantener pastillas de cloro en la boyita flotante.",
        "Luego del barrefondo del fin de semana, reforzar con una pequeña cantidad de cloro granulado.",
        "Como referencia orientativa, agregar 1 a 2 cucharaditas según el tamaño de la pileta y el estado del agua.",
        "Si el agua está bien, no es necesario agregar más.",
        "Después de lluvias fuertes, medir pH y reforzar cloro solo si el agua lo necesita."
      ],
      nota:
        "No se recomienda agregar cloro por rutina fija. Si el agua está bien, no hace falta reforzar."
    },
    fuera: {
      titulo: "Cloro (fuera de temporada)",
      objetivo: "Conservar el agua en buen estado durante el período sin uso.",
      items: [
        "Mantener una mínima presencia de cloro.",
        "Agregar solo si el agua empieza a deteriorarse.",
        "Evitar sobreclorar durante largos períodos sin uso."
      ],
      nota:
        "El objetivo es conservar el agua, no mantenerla lista para nadar."
    }
  },

  filtrado: {
    temporada: {
      titulo: "Filtrado (en temporada)",
      items: [
        "Funcionamiento automático mediante timer.",
        "Ciclos cortos repartidos durante el día.",
        "El filtrado sirve para mantener el agua, no para limpiar suciedad pesada.",
        "Ante agua turbia o mucha tierra, se puede reforzar el filtrado de forma puntual."
      ]
    },
    fuera: {
      titulo: "Filtrado (fuera de temporada)",
      items: [
        "Mantener el filtrado automático con menor frecuencia.",
        "Evitar que el agua quede estancada.",
        "No es necesario filtrar muchas horas."
      ]
    }
  },

  cepillado: {
    temporada: {
      titulo: "Cepillado (en temporada)",
      items: [
        "Cepillar cuando se observe suciedad adherida.",
        "Acompañar tratamientos correctivos.",
        "Ayuda a levantar la mugre antes del barrefondo."
      ]
    },
    fuera: {
      titulo: "Cepillado (fuera de temporada)",
      items: [
        "Solo si se observa acumulación de suciedad.",
        "No forma parte de una rutina fija."
      ]
    }
  },

  alguicida: {
    titulo: "Alguicida (uso puntual)",
    items: [
      "Usar únicamente cuando el agua se pone verde.",
      "No utilizar como mantenimiento preventivo.",
      "Complementa al cloro, no lo reemplaza.",
      "Aplicar junto con cepillado y recuperación del agua."
    ],
    nota:
      "El uso excesivo de alguicida no mejora el mantenimiento y puede ser contraproducente."
  }
}
