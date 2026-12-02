/*!
 * QuickTools editorial translations.
 * The English source remains authoritative; each locale entry is matched by tool id.
 */
"use strict";

module.exports = {
  es: {
    "word-counter": {
      how: ["Pega o escribe el texto en el campo principal.","Consulta los recuentos de palabras, caracteres, frases y párrafos mientras escribes.","Revisa el tiempo estimado de lectura y copia las estadísticas cuando termines."],
      who: "Para redactores que deben cumplir un límite de palabras, estudiantes que revisan ensayos y personas que preparan discursos y necesitan estimar el tiempo de lectura.",
      ex: "Por ejemplo, puedes revisar un artículo antes de enviarlo y comprobar si respeta un límite de palabras o una duración de lectura aproximada.",
      lim: "Los tiempos de lectura y exposición son aproximados. La detección de frases depende de la puntuación; si el texto no tiene puntos, puede contarse como una sola frase.",
      faq: [["¿Cuenta los emojis como caracteres?","La longitud se cuenta según las unidades de código de JavaScript; por eso, un emoji formado por dos unidades puede contar como dos, aunque la mayoría de procesadores de texto lo muestran como un solo carácter."],["¿Se envía mi texto a un servidor?","No. El análisis se ejecuta en esta pestaña y el texto no se envía a ningún servidor."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "case-converter": {
      how: ["Escribe o pega el texto que quieres transformar.","Selecciona el estilo: mayúsculas, minúsculas, título, frase o una variante de programación.","Comprueba la vista previa y copia el texto convertido."],
      who: "Para desarrolladores que convierten nombres a camelCase o snake_case, editores que ajustan titulares y quienes necesitan corregir el uso de mayúsculas.",
      ex: "Por ejemplo, transforma un encabezado a formato de título o convierte nombres de variables a camelCase antes de pegarlos en tu código.",
      lim: "El formato de título pone en mayúscula cada palabra, incluso artículos cortos como «of» y «the». Los formatos de programación separan por espacios, puntuación y mayúsculas, por lo que pueden interpretar mal las siglas.",
      faq: [["¿Funciona con árabe u otros alfabetos no latinos?","Las mayúsculas y minúsculas solo existen en los alfabetos que las admiten. Los formatos de programación conservan letras de cualquier escritura, pero no realizan transliteración."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "text-diff": {
      how: ["Pega la versión original en el primer panel y la nueva en el segundo.","Ejecuta la comparación para identificar líneas añadidas, eliminadas o modificadas.","Revisa las diferencias resaltadas y copia el resultado si lo necesitas."],
      who: "Para editores que comparan borradores, desarrolladores que revisan cambios de configuración y quienes necesitan detectar diferencias entre dos versiones de un documento.",
      ex: "Por ejemplo, compara dos versiones de un contrato o documento para localizar rápidamente las líneas que han cambiado.",
      lim: "La comparación se realiza por líneas; si un párrafo se reorganiza en una sola línea, puede aparecer como un cambio grande. Cada texto admite aproximadamente 2.000 líneas para mantener ágil el navegador.",
      faq: [["¿Se envía la comparación a algún sitio?","No. El algoritmo de comparación se ejecuta localmente en JavaScript dentro de tu navegador."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."],["¿Admite texto en árabe?","Sí. Puedes introducir texto en árabe. La conversión entre mayúsculas y minúsculas solo se aplica a los sistemas de escritura que distinguen entre ambas."]]
    },
    "json-formatter": {
      how: ["Pega el objeto o arreglo JSON en el editor.","Elige dar formato, compactar o validar el contenido según tu objetivo.","Corrige los errores señalados y copia el JSON resultante."],
      who: "Para desarrolladores que depuran respuestas de API, analistas que revisan datos exportados y cualquiera que necesite ordenar un archivo JSON antes de compartirlo.",
      ex: "Por ejemplo, pega una respuesta de una API para indentarla y detectar una coma o una llave que falte.",
      lim: "Solo se admite JSON estándar. Los comentarios, las comas finales y las cadenas entre comillas simples no son válidos y se mostrarán como errores.",
      faq: [["¿El formato modifica los datos?","No. El formato solo cambia los espacios en blanco. Ordenar las claves cambia el orden de las propiedades del objeto; normalmente no importa, pero puede afectar a las firmas digitales."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "base64": {
      how: ["Introduce el texto que deseas codificar o pega la cadena Base64.","Selecciona codificar o decodificar según el sentido de la conversión.","Comprueba el resultado y cópialo; verifica especialmente los datos binarios o Unicode."],
      who: "Para desarrolladores que insertan datos en URL o URI de datos y para quienes necesitan decodificar cadenas Base64 de archivos de configuración o encabezados de correo.",
      ex: "Por ejemplo, codifica una cadena de texto para transportarla en un sistema que requiere Base64; no lo uses como método de cifrado.",
      lim: "Esta herramienta procesa texto. Para archivos binarios, utiliza el conversor de imágenes a Base64. Si la entrada no es Base64 válido, se rechaza en lugar de intentar adivinar el contenido.",
      faq: [["¿Base64 es cifrado?","No. Es una codificación reversible, no un secreto. Cualquier persona puede decodificarla."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "url-codec": {
      how: ["Pega la URL o el fragmento de texto que contiene caracteres especiales.","Elige codificar o decodificar componentes de URL.","Copia el resultado y comprueba que los parámetros y separadores se mantienen correctamente."],
      who: "Para desarrolladores que crean cadenas de consulta, profesionales de marketing que corrigen enlaces de seguimiento y quienes reciben URL con caracteres codificados como %20 o %D8.",
      ex: "Por ejemplo, codifica un término de búsqueda que contiene espacios para usarlo correctamente en un parámetro de URL.",
      lim: "Al decodificar, el signo + se interpreta como espacio: es correcto para datos de formularios, pero no para todas las URL. Las secuencias porcentuales incorrectas generan un error en lugar de un resultado parcial.",
      faq: [["¿Cuál es la diferencia entre los dos modos?","El modo de componente escapa todos los caracteres reservados y es adecuado para un parámetro individual. El modo de URL completa conserva : / ? # & = para mantener la estructura del enlace."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "password-generator": {
      how: ["Elige la longitud y los tipos de caracteres que debe incluir la contraseña.","Genera una o varias contraseñas con las opciones seleccionadas.","Copia la contraseña elegida y guárdala en un gestor de contraseñas seguro."],
      who: "Para crear contraseñas nuevas para cuentas, generar credenciales de prueba y producir varias contraseñas robustas a la vez.",
      ex: "Por ejemplo, genera una contraseña larga y distinta para una cuenta nueva y guárdala en tu gestor de contraseñas.",
      lim: "Una contraseña robusta también debe guardarse de forma segura. Utiliza un gestor de contraseñas y no reutilices claves entre sitios. Las contraseñas se generan en memoria y no se guardan.",
      faq: [["¿Se utiliza Math.random?","No. El generador utiliza crypto.getRandomValues con muestreo por rechazo para que todos los caracteres tengan la misma probabilidad."],["¿Por qué se excluyen los caracteres parecidos?","Caracteres como I, l, 1, O y 0 se confunden fácilmente al leer una contraseña en voz alta o copiarla a mano."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."]]
    },
    "percentage-calculator": {
      how: ["Selecciona el tipo de cálculo: porcentaje de una cantidad, proporción o variación porcentual.","Introduce los valores solicitados en los campos numéricos.","Consulta el resultado y comprueba que el tipo de cálculo coincide con tu pregunta."],
      who: "Para compradores que calculan descuentos, estudiantes que comprueban ejercicios y analistas que comparan cifras.",
      ex: "Por ejemplo, calcula cuánto representa un descuento del 15 % sobre un precio o qué porcentaje ha aumentado una cantidad.",
      lim: "Los porcentajes son exactos para los valores introducidos, pero los números muy grandes o pequeños se redondean al mostrarse. La calculadora no modela cambios compuestos durante varios periodos.",
      faq: [["¿Por qué se calcula el cambio porcentual usando el valor absoluto de A?","Así se conserva la dirección correcta del cambio cuando A es negativo, como ocurre con las pérdidas o los cambios de temperatura."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "age-calculator": {
      how: ["Introduce la fecha de nacimiento.","Selecciona la fecha de referencia si quieres calcular la edad en otro día.","Consulta la edad en años, meses y días y la fecha del próximo cumpleaños."],
      who: "Para consultar la edad exacta en un formulario, seguir hitos de crecimiento de un niño o planificar un cumpleaños.",
      ex: "Por ejemplo, calcula la edad exacta en una fecha concreta para completar un formulario que solicita años, meses y días.",
      lim: "La edad se calcula en UTC para evitar cambios por el horario de verano. Si el 29 de febrero no existe en el año correspondiente, el próximo cumpleaños se ajusta al último día válido del mes.",
      faq: [["¿Cuenta el propio día del nacimiento?","La edad exacta se calcula con años, meses y días completos; por eso, un bebé tiene 0 días el mismo día de su nacimiento."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "date-calculator": {
      how: ["Elige si quieres sumar o restar tiempo, o calcular la diferencia entre fechas.","Introduce la fecha inicial y los años, meses, semanas o días correspondientes.","Lee la fecha resultante o el intervalo calculado."],
      who: "Para planificar plazos de proyectos, comprobar periodos de visado y calcular qué fecha corresponde a un número determinado de días.",
      ex: "Por ejemplo, calcula la fecha que cae 45 días después de una fecha de inicio o el intervalo entre dos eventos.",
      lim: "Al sumar meses, la fecha se ajusta al último día válido: el 31 de enero más un mes da 28 o 29 de febrero, no 3 de marzo. Todos los cálculos utilizan fechas de calendario UTC.",
      faq: [["¿Se excluyen los fines de semana?","No en esta herramienta. Utiliza la calculadora de días laborables para contar de lunes a viernes."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "unit-converter": {
      how: ["Selecciona la categoría de unidades, como longitud, masa o temperatura.","Elige las unidades de origen y destino e introduce el valor.","Consulta la conversión y verifica las unidades antes de utilizar el resultado."],
      who: "Para cocineros que convierten tazas a mililitros, ingenieros que revisan presiones, viajeros que comparan millas y kilómetros y estudiantes.",
      ex: "Por ejemplo, convierte kilómetros a millas o grados Celsius a Fahrenheit antes de realizar una comparación.",
      lim: "Los factores utilizan definiciones internacionales. Los galones estadounidenses e imperiales son distintos, por lo que se especifica el tipo. Las conversiones de consumo de combustible son no lineales y se calculan por separado.",
      faq: [["¿Por qué 0 °C no equivale a 0 °F?","Las escalas de temperatura tienen puntos cero distintos, por lo que la conversión requiere fórmulas y no un único multiplicador."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "color-converter": {
      how: ["Introduce un color mediante su código o utiliza el selector de color.","Selecciona el formato de salida, por ejemplo HEX, RGB o HSL.","Copia el valor convertido y úsalo en tu diseño o proyecto."],
      who: "Para diseñadores web que trasladan colores de marca entre herramientas, desarrolladores que escriben variables CSS y diseñadores de impresión que necesitan una aproximación CMYK.",
      ex: "Por ejemplo, convierte un color HEX a RGB para utilizarlo en una regla CSS o en un editor gráfico.",
      lim: "Los valores CMYK son una aproximación matemática, no una conversión con gestión de color. El resultado impreso depende de la máquina, la tinta y el papel.",
      faq: [["¿Admite transparencia?","El convertidor trabaja con colores HEX opacos de seis dígitos. No incluye canales alfa."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "image-tool": {
      how: ["Selecciona una imagen desde tu dispositivo.","Elige la operación: comprimir, cambiar tamaño o convertir el formato; ajusta las opciones disponibles.","Previsualiza el resultado y descarga la imagen procesada."],
      who: "Para responsables de blogs que optimizan páginas, vendedores que preparan fotos de productos y quienes necesitan un JPG más ligero o una versión WebP de una captura.",
      ex: "Por ejemplo, reduce el tamaño de una fotografía para una página web y guarda una copia optimizada.",
      lim: "PNG no pierde calidad, por lo que el control de calidad no se aplica. AVIF depende de la compatibilidad del navegador. Los GIF animados pierden la animación y solo se utiliza el primer fotograma.",
      faq: [["¿Se sube mi imagen a un servidor?","No. Tu navegador decodifica la imagen y la vuelve a dibujar en un lienzo Canvas de tu dispositivo."],["¿Por qué a veces no se alcanza el tamaño objetivo?","Si la imagen supera el tamaño indicado incluso con la calidad mínima, primero tendrás que reducir sus dimensiones. La herramienta te lo indicará."],["¿El tamaño máximo de imagen depende de mi dispositivo?","Sí. El tamaño práctico depende de la memoria disponible en tu dispositivo y del navegador. Las imágenes muy grandes pueden tardar más o no procesarse; reduce sus dimensiones si el dispositivo se queda sin memoria."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."]]
    },
    "discount-calculator": {
      how: ["Introduce el precio original del producto o servicio.","Escribe el porcentaje de descuento aplicado.","Consulta el ahorro y el precio final después del descuento."],
      who: "Para comparar precios rebajados, comprobar descuentos en comercios y calcular descuentos para empleados.",
      ex: "Por ejemplo, calcula el precio de una compra después de aplicar un cupón del 20 %.",
      lim: "La calculadora no acumula varios descuentos ni añade impuestos. Para obtener el importe final de compra, utiliza la calculadora de impuestos sobre ventas.",
      faq: [["¿Dos descuentos del 20 % equivalen a un 40 %?","No. Se aplican sucesivamente: 100 pasa a 80 y después a 64, lo que supone un descuento total del 36 %."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "sales-tax-calculator": {
      how: ["Introduce el precio antes de impuestos.","Escribe el porcentaje del impuesto sobre las ventas.","Consulta el importe del impuesto y el total; las tasas aplicables dependen de tu jurisdicción."],
      who: "Para revisar recibos, preparar facturas como autónomo y separar el IVA de un total con impuestos incluidos.",
      ex: "Por ejemplo, estima el total de una compra al añadir una tasa de impuesto que tú mismo introduces.",
      lim: "Se aplica una única tasa fija. Los sistemas fiscales reales pueden incluir tipos reducidos, exenciones y reglas de redondeo que esta calculadora sencilla no contempla.",
      faq: [["¿Cómo puedo quitar el impuesto de un total?","Selecciona «El total incluye impuestos: extraerlos». La herramienta divide el total entre 1 + la tasa, en lugar de multiplicarlo."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "tip-calculator": {
      how: ["Introduce el importe de la cuenta.","Indica el porcentaje de propina y el número de personas que compartirán la cuenta.","Consulta la propina, el total y el importe aproximado por persona."],
      who: "Para dividir la cuenta de un restaurante, calcular cargos por servicio durante un viaje o dejar propina a un repartidor.",
      ex: "Por ejemplo, divide una cuenta entre cuatro personas y calcula una propina del 10 % o del 15 %.",
      lim: "La propina se calcula sobre el importe introducido, antes de cualquier impuesto o cargo de servicio que añadas por separado. Las costumbres varían según el país.",
      faq: [["¿Debo calcular la propina antes de impuestos?","Las costumbres varían. Muchas personas calculan la propina sobre el subtotal antes de impuestos; la calculadora utiliza el importe que introduzcas."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "loan-calculator": {
      how: ["Introduce el importe del préstamo, la tasa de interés y el plazo.","Selecciona la frecuencia de pago si la herramienta ofrece esa opción.","Consulta la cuota estimada y el coste total; contrasta las cifras con la oferta del prestamista."],
      who: "Para comparar hipotecas, revisar financiación de un vehículo y estimar el efecto de pagar cuotas adicionales.",
      ex: "Por ejemplo, compara cuotas estimadas para distintos plazos antes de revisar una oferta formal de préstamo.",
      lim: "Se supone una tasa fija y pagos iguales, sin comisiones, seguros ni penalizaciones por amortización anticipada. Es una estimación, no una oferta de una entidad financiera.",
      faq: [["¿Cómo se calcula el pago mensual?","Se utiliza la fórmula estándar de amortización: P × r ÷ (1 − (1 + r)^−n), donde r es la tasa mensual y n el número de meses."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "compound-interest-calculator": {
      how: ["Introduce el capital inicial y la tasa de interés.","Indica la frecuencia de capitalización y el periodo de inversión o ahorro.","Añade las aportaciones periódicas si corresponde y revisa el crecimiento estimado."],
      who: "Para proyectar el crecimiento de una cuenta de ahorro, explorar escenarios de inversión y aprender la diferencia entre interés simple y compuesto.",
      ex: "Por ejemplo, estima cómo podría crecer un ahorro inicial con aportaciones mensuales y una tasa hipotética.",
      lim: "Se supone que el rendimiento permanece constante. Los mercados también pueden bajar; no se tienen en cuenta la inflación ni los impuestos. Es una proyección, no asesoramiento financiero.",
      faq: [["¿Cuándo se añaden los depósitos?","Se añaden al final de cada mes, después de calcular los intereses de ese mes."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "line-tools": {
      how: ["Pega el texto con una línea por elemento.","Selecciona la operación, como ordenar, eliminar duplicados o filtrar líneas.","Revisa las líneas procesadas y copia el resultado."],
      who: "Para desarrolladores que limpian listas de identificadores, profesionales de marketing que eliminan correos duplicados y quienes ordenan listas de compras o invitados.",
      ex: "Por ejemplo, ordena una lista alfabéticamente o elimina entradas repetidas de un conjunto de líneas.",
      lim: "Las operaciones se aplican una a una y sustituyen el contenido del cuadro de resultados. La entrada original se conserva para que puedas empezar de nuevo.",
      faq: [["¿Se pueden ignorar las mayúsculas al detectar duplicados?","Sí. Activa la opción para que «Apple» y «apple» se consideren la misma línea."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "text-cleaner": {
      how: ["Pega el texto que deseas limpiar.","Selecciona las reglas necesarias, como quitar espacios repetidos o líneas vacías.","Revisa el texto normalizado y copia la versión final."],
      who: "Para redactores que copian texto de PDF, desarrolladores que limpian registros y quienes corrigen saltos de línea o comillas tipográficas no deseados.",
      ex: "Por ejemplo, limpia texto copiado de un PDF que contiene saltos de línea y espacios duplicados.",
      lim: "La unión de líneas es heurística y puede combinar líneas que debían permanecer separadas. Revisa el resultado antes de publicarlo.",
      faq: [["¿Eliminar HTML también quita los scripts?","Sí. Primero se eliminan los bloques script y style y, después, todas las etiquetas restantes."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "uuid-generator": {
      how: ["Selecciona la cantidad de identificadores que quieres crear, si está disponible.","Genera los UUID con el formato predeterminado.","Copia los identificadores y evita reutilizarlos cuando deban ser únicos."],
      who: "Para desarrolladores que preparan bases de datos, probadores que crean datos de prueba y quienes necesitan identificadores únicos sin usar un servidor.",
      ex: "Por ejemplo, genera identificadores para registros de prueba o elementos de una aplicación.",
      lim: "UUID v4 es aleatorio, no secuencial, por lo que no es ideal como clave principal agrupada. Tampoco es un secreto y no debe utilizarse como token.",
      faq: [["¿Son valores UUID v4 reales?","Sí. Los bits de versión y variante se establecen según el estándar RFC 4122."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "hash-generator": {
      how: ["Introduce el texto que quieres resumir criptográficamente.","Selecciona el algoritmo de hash disponible.","Copia el valor generado; recuerda que un hash no cifra ni permite recuperar el texto original."],
      who: "Para comprobar instaladores descargados, comparar versiones de archivos y verificar que un archivo no se haya dañado durante la transferencia.",
      ex: "Por ejemplo, calcula el hash de un texto de prueba para comparar si dos entradas producen el mismo resumen.",
      lim: "SHA-1 se muestra por compatibilidad, pero ya no resiste colisiones y no debe utilizarse para firmas. Calcular el hash de un archivo requiere leerlo en memoria, por lo que los archivos muy grandes están limitados.",
      faq: [["¿Se puede revertir un hash?","No. El hash es un proceso unidireccional. Aun así, una contraseña corta o común puede adivinarse probando candidatos; por eso las contraseñas necesitan salt y una función hash lenta."],["¿Se sube el archivo?","No. El navegador lo lee localmente mediante la API File."],["¿Hay un tamaño máximo de archivo?","El límite práctico depende de la memoria disponible en tu dispositivo y del navegador. Los archivos grandes necesitan más memoria y pueden tardar más en calcularse; prueba con un archivo más pequeño si falla el proceso."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."]]
    },
    "csv-viewer": {
      how: ["Selecciona un archivo CSV de tu dispositivo.","Comprueba el delimitador y la codificación si los datos no aparecen en columnas correctas.","Revisa la tabla y utiliza la vista para localizar los registros que necesitas."],
      who: "Para analistas que revisan una exportación antes de importarla, equipos de soporte que inspeccionan archivos CSV y quienes quieren consultar datos sin abrir una hoja de cálculo.",
      ex: "Por ejemplo, abre un archivo de exportación CSV y revisa sus columnas sin instalar una hoja de cálculo.",
      lim: "El visor mantiene el archivo completo en memoria y muestra las primeras 500 filas coincidentes. Se rechazan archivos de más de 20 MB para proteger la pestaña.",
      faq: [["¿Admite comas dentro de campos entre comillas?","Sí. Los campos entre comillas dobles pueden contener el delimitador, saltos de línea y comillas escapadas."],["¿El tamaño máximo del CSV depende de mi dispositivo?","La memoria disponible y el navegador influyen en la fluidez al abrir un CSV. Esta herramienta también impone un límite fijo de 20 MB y muestra hasta 500 filas coincidentes."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."]]
    },
    "csv-json-converter": {
      how: ["Pega los datos o selecciona el archivo CSV o JSON de origen.","Elige la dirección de conversión y revisa el separador o la estructura de los campos.","Convierte el contenido y copia o descarga el resultado."],
      who: "Para desarrolladores que importan datos de hojas de cálculo a una aplicación, analistas que convierten respuestas de API y quienes trasladan datos entre herramientas.",
      ex: "Por ejemplo, convierte una lista CSV de productos a JSON para utilizarla en una aplicación.",
      lim: "La conversión de JSON a CSV espera una matriz plana de objetos. Los objetos anidados se escriben como texto JSON dentro de la celda. Las celdas que empiezan por =, +, - o @ llevan un apóstrofo para evitar la inyección de fórmulas en hojas de cálculo.",
      faq: [["¿Qué ocurre con los nombres de columna duplicados?","Se añade un sufijo como _2, _3 y así sucesivamente para no perder ningún dato."],["¿Hay un tamaño máximo de archivo?","El límite práctico depende de la memoria disponible en tu dispositivo y del navegador. Los archivos grandes pueden tardar más o superar la memoria disponible; divide el archivo si no se procesa."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."]]
    },
    "contrast-checker": {
      how: ["Introduce los colores de texto y fondo o selecciónalos visualmente.","Consulta la relación de contraste calculada.","Comprueba el resultado frente al nivel WCAG que necesitas; el contraste no garantiza por sí solo accesibilidad completa."],
      who: "Para diseñadores web que revisan la accesibilidad, desarrolladores que comprueban sistemas de diseño y autores que quieren mantener el texto legible.",
      ex: "Por ejemplo, comprueba si el texto gris sobre un fondo blanco tiene suficiente contraste para facilitar la lectura.",
      lim: "El contraste WCAG es solo una parte de la accesibilidad. También importan el tamaño y el grosor de fuente, el daltonismo y el movimiento. El botón de corrección solo ajusta la luminosidad.",
      faq: [["¿Qué significan AA y AAA?","Son niveles de conformidad de WCAG. AA exige una relación de contraste de 4,5:1 para texto normal y 3:1 para texto grande; AAA eleva los valores a 7:1 y 4,5:1."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "palette-generator": {
      how: ["Elige un color inicial o introduce un código HEX.","Selecciona el tipo de armonía o generación de paleta.","Revisa los colores y copia los códigos para utilizarlos en tu diseño."],
      who: "Para diseñadores que crean una paleta de marca, desarrolladores que personalizan interfaces y estudiantes que aprenden teoría del color.",
      ex: "Por ejemplo, crea una paleta complementaria para mantener colores coherentes en una página web.",
      lim: "Las armonías se generan desplazando el tono en HSL y manteniendo la saturación y la luminosidad. Son un punto de partida, no una paleta accesible terminada; comprueba el contraste antes de usarla en texto.",
      faq: [["¿Puedo exportar la paleta?","Sí. Puedes copiar la lista HEX o un bloque CSS con propiedades personalizadas dentro de :root."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "stopwatch-timer": {
      how: ["Selecciona el modo cronómetro o temporizador.","Inicia, pausa o reinicia el contador según necesites.","Utiliza el tiempo mostrado como referencia; mantén la pestaña activa para una medición más fiable."],
      who: "Para medir entrenamientos, tiempos de cocina, presentaciones o sesiones de trabajo concentrado.",
      ex: "Por ejemplo, mide una tarea con el cronómetro o establece una cuenta atrás para una sesión de estudio.",
      lim: "Los temporizadores funcionan en la página y el navegador puede ralentizarlos en una pestaña en segundo plano. El tiempo mostrado se corrige al volver a la pestaña. El sonido requiere que el navegador permita audio.",
      faq: [["¿El temporizador sigue funcionando si cambio de pestaña?","Sí. La cuenta atrás utiliza el reloj del sistema, por lo que sigue siendo precisa aunque el navegador reduzca la frecuencia de actualización en segundo plano."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "checklist": {
      how: ["Añade cada tarea como un elemento de la lista.","Marca las tareas a medida que las completes y reorganiza la lista si es necesario.","Revisa el progreso; las tareas pueden permanecer guardadas localmente en este navegador."],
      who: "Para organizar viajes, compras, mudanzas o rutinas diarias sin instalar una aplicación.",
      ex: "Por ejemplo, crea una lista de pasos para preparar un viaje y marca cada tarea cuando esté terminada.",
      lim: "La lista se guarda únicamente en este navegador. Si borras los datos del sitio, utilizas el modo privado o cambias de dispositivo, se perderá salvo que exportes una copia.",
      faq: [["¿Se sincroniza la lista de tareas?","No. No hay cuenta ni servidor de sincronización; los datos permanecen en el almacenamiento local de este dispositivo."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "time-zone-converter": {
      how: ["Selecciona la zona horaria de origen.","Elige la zona de destino e introduce la hora o fecha que deseas comparar.","Consulta la hora equivalente y ten en cuenta los cambios estacionales de horario."],
      who: "Para equipos remotos que programan reuniones, viajeros que comprueban llegadas y familias que se comunican desde distintos países.",
      ex: "Por ejemplo, encuentra la hora equivalente en Madrid cuando programas una reunión desde otra zona horaria.",
      lim: "Utiliza la base de zonas horarias IANA integrada en el navegador. Los cambios de reglas muy antiguos o recientes pueden diferir de la base oficial. Algunas horas dentro del cambio al horario de verano pueden ser ambiguas.",
      faq: [["¿Por qué cambia la diferencia horaria según la fecha?","El horario de verano adelanta o retrasa los relojes durante parte del año, y las reglas varían según el país."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "image-crop-rotate": {
      how: ["Carga la imagen que quieres editar.","Ajusta el área de recorte y el ángulo de giro.","Previsualiza el encuadre y descarga la imagen modificada."],
      who: "Para preparar fotos de perfil, recortar bordes de documentos escaneados o corregir imágenes tomadas de lado.",
      ex: "Por ejemplo, recorta una fotografía para ajustarla a una miniatura y corrige su orientación.",
      lim: "El área de recorte se introduce con valores numéricos, no arrastrando el ratón. La animación GIF no se conserva y el resultado es una imagen fija PNG o JPG.",
      faq: [["¿Rotar la imagen reduce la calidad?","La rotación en pasos de 90 grados no pierde píxeles. Sin embargo, guardar como JPG vuelve a comprimir la imagen y puede introducir una pequeña pérdida de calidad."],["¿El tamaño máximo de imagen depende de mi dispositivo?","Sí. El tamaño práctico depende de la memoria disponible en tu dispositivo y del navegador. Las imágenes muy grandes pueden tardar más o no procesarse; prueba con una imagen más pequeña si es necesario."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."]]
    },
    "image-watermark": {
      how: ["Selecciona la imagen a la que quieres añadir una marca de agua.","Escribe el texto y ajusta su posición, tamaño, opacidad y estilo.","Previsualiza la imagen y descarga la versión con marca de agua."],
      who: "Para fotógrafos que marcan pruebas, vendedores que protegen imágenes de productos y quienes añaden un aviso de derechos antes de compartir una foto.",
      ex: "Por ejemplo, añade el nombre de tu marca a una imagen antes de publicarla en tu sitio.",
      lim: "La marca de agua dificulta la copia casual, pero no la impide. El resultado siempre es PNG, que puede ocupar mucho más que el JPEG original.",
      faq: [["¿Puedo repetir la marca de agua por toda la imagen?","Sí. Activa «Repetir por toda la imagen» para distribuir el texto con el ángulo elegido."],["¿El tamaño máximo de imagen depende de mi dispositivo?","Sí. El tamaño práctico depende de la memoria disponible en tu dispositivo y del navegador. Las imágenes muy grandes pueden tardar más o no procesarse; prueba con una imagen más pequeña si es necesario."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."]]
    },
    "pdf-merge": {
      how: ["Selecciona los archivos PDF que quieres combinar.","Comprueba el orden de los documentos antes de unirlos.","Genera el PDF combinado y descarga el archivo resultante."],
      who: "Para reunir páginas escaneadas, facturas, contratos o documentos de solicitud en un solo archivo.",
      ex: "Por ejemplo, combina varias facturas PDF en un solo archivo para archivarlas juntas.",
      lim: "No se pueden leer PDF cifrados o protegidos con contraseña. Es posible que los campos de formulario y los marcadores no se conserven. Los archivos muy grandes están limitados para mantener el navegador ágil.",
      faq: [["¿Se suben mis PDF a un servidor?","No. El motor PDF está incluido en el sitio y se ejecuta en tu navegador."],["¿Hay un tamaño máximo para los PDF?","El límite práctico depende de la memoria disponible en tu dispositivo y del navegador. Los PDF grandes pueden tardar más o superar la memoria disponible; los archivos más pequeños suelen ser más fiables."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "pdf-extract-pages": {
      how: ["Selecciona el documento PDF de origen.","Indica los números o intervalos de páginas que deseas extraer.","Genera el nuevo PDF y comprueba que contiene las páginas correctas."],
      who: "Para extraer un capítulo de un informe, una página de un escaneo o dividir un PDF grande en archivos más pequeños para enviarlos por correo.",
      ex: "Por ejemplo, extrae las páginas 2 a 5 de un informe sin modificar el documento original.",
      lim: "El texto sigue siendo seleccionable porque se copian las páginas en lugar de convertirlas en imágenes. Se rechazan los archivos cifrados y la división permite crear como máximo 50 partes cada vez.",
      faq: [["¿Puedo reordenar las páginas?","Esta herramienta conserva el orden que indiques. Para reorganizarlas, extrae las páginas en el orden deseado o combina los archivos después."],["¿Hay un tamaño máximo para el PDF?","El límite práctico depende de la memoria disponible en tu dispositivo y del navegador. Los PDF grandes pueden tardar más o superar la memoria disponible; los archivos más pequeños suelen ser más fiables."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."]]
    },
    "images-to-pdf": {
      how: ["Selecciona las imágenes que quieres incluir en el documento.","Organiza el orden y ajusta las opciones de página disponibles.","Crea el PDF y abre el archivo descargado para comprobar el resultado."],
      who: "Para convertir fotos de documentos tomadas con el móvil en un PDF, preparar un portafolio o enviar recibos escaneados.",
      ex: "Por ejemplo, reúne varias fotografías escaneadas en un único PDF para compartirlas o archivarlas.",
      lim: "Cada imagen se convierte en una página. Las imágenes que no sean JPEG o PNG se vuelven a codificar como JPEG, lo que puede suavizar el texto pequeño. Cada archivo está limitado a 50 MB.",
      faq: [["¿Se estirarán las imágenes?","No. Se ajustan al tamaño de la página manteniendo su relación de aspecto."],["¿El tamaño máximo de imagen depende de mi dispositivo?","La memoria disponible y el navegador influyen en el procesamiento, pero esta herramienta también establece un límite fijo de 50 MB por imagen. Las imágenes más pequeñas suelen procesarse con mayor fluidez."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."]]
    },
    "compress-pdf-to-100kb": {
      how: ["Selecciona un archivo PDF de tu dispositivo.","Confirma que entiendes que las páginas de salida serán imágenes; también puedes elegir escala de grises.","Pulsa Comprimir PDF a 100 KB, descarga el resultado y comprueba el tamaño y la legibilidad."],
      who: "Útil para personas que envían certificados, formularios, cartas o documentos escaneados a portales que imponen un límite estricto de 100 KB.",
      ex: "Un estudiante puede intentar reducir un certificado escaneado de una página a 100 KB antes de adjuntarlo a un formulario de solicitud en línea.",
      lim: "Este método de compresión fuerte reconstruye cada página como una imagen JPEG, por lo que el texto deja de ser seleccionable o buscable y los enlaces o campos de formulario no se conservan. No se garantiza el objetivo de 100 KB: los PDF largos o detallados pueden seguir siendo más grandes o resultar difíciles de leer. El límite es de 25 MB y 20 páginas; no se admiten PDF protegidos con contraseña.",
      faq: [["¿Todos los PDF pueden quedar por debajo de 100 KB?","No. La herramienta prueba varios tamaños de imagen y niveles de calidad, pero algunos documentos largos o detallados no caben sin perder legibilidad. Se muestra el resultado más pequeño conseguido."],["¿Puedo seleccionar o buscar el texto después?","No. Para reducir mucho el tamaño, cada página se reconstruye como imagen. Conserva el PDF original si necesitas texto seleccionable o búsquedas."],["¿Se suben mis archivos PDF?","No. El documento se procesa en tu navegador y no se envía a un servidor."],["¿Puedo comprimir un PDF de varias páginas a 100 KB?","Puedes intentarlo con hasta 20 páginas, pero los 100 KB se comparten entre todas las páginas. Un documento largo quizá no alcance el objetivo con calidad legible."],["¿Qué hago si el PDF sigue pesando más de 100 KB?","Prueba la escala de grises, elimina páginas innecesarias con la herramienta para extraer páginas o utiliza el objetivo de 200 KB. Abre siempre el resultado y comprueba que los detalles importantes se lean."]]
    },
    "compress-pdf-to-200kb": {
      how: ["Selecciona un archivo PDF de tu dispositivo.","Confirma que entiendes que las páginas de salida serán imágenes; también puedes elegir escala de grises.","Pulsa Comprimir PDF a 200 KB, descarga el resultado y comprueba el tamaño y la legibilidad."],
      who: "Útil para candidatos, estudiantes y personas que envían certificados escaneados, extractos o formularios a portales con un límite de 200 KB.",
      ex: "Una persona que solicita empleo puede reducir un certificado escaneado de dos páginas hacia 200 KB antes de subirlo a un portal de selección.",
      lim: "Este método de compresión fuerte reconstruye cada página como una imagen JPEG, por lo que el texto deja de ser seleccionable o buscable y los enlaces o campos de formulario no se conservan. No se garantiza el objetivo de 200 KB: los PDF largos o detallados pueden seguir siendo más grandes o resultar difíciles de leer. El límite es de 25 MB y 20 páginas; no se admiten PDF protegidos con contraseña.",
      faq: [["¿Todos los PDF pueden quedar por debajo de 200 KB?","No. El compresor prueba varios tamaños de imagen y niveles de calidad, pero algunos PDF largos o con muchas imágenes no caben manteniendo una lectura clara."],["¿Puedo copiar texto del PDF comprimido?","No. Cada página se reconstruye como imagen para reducir el tamaño. Conserva el original si necesitas texto seleccionable o buscable."],["¿Se suben mis documentos a Quicktoolls?","No. El archivo se procesa localmente en tu navegador y no se sube a Quicktoolls."],["¿Puedo usar el objetivo de 200 KB con varias páginas?","Sí, hasta 20 páginas y 25 MB por archivo original. El límite se aplica al PDF completo, no a cada página."],["¿Qué puedo hacer si el resultado supera los 200 KB?","Prueba la escala de grises, elimina páginas que no necesitas o utiliza un límite mayor. Comprueba que el texto y las firmas sigan siendo legibles antes de enviarlo."]]
    },
    "compress-image-to-50kb": {
      how: ["Selecciona una imagen JPG, PNG, WebP, GIF o BMP de tu dispositivo.","La herramienta prueba primero la calidad JPEG y reduce las dimensiones solo cuando es necesario.","Pulsa Comprimir imagen a 50 KB, descarga el JPG y comprueba su tamaño y apariencia."],
      who: "Útil para preparar fotos de perfil, imágenes escaneadas o fotografías para formularios, sitios web y portales que aceptan imágenes de hasta 50 KB.",
      ex: "Puedes recortar una foto de perfil y reducir su calidad JPG hasta que la imagen descargada cumpla un límite de carga de 50 KB.",
      lim: "El resultado es una imagen JPEG, por lo que la transparencia se sustituye por un fondo blanco y la imagen puede perder nitidez. Las imágenes muy detalladas quizá necesiten un recorte más ajustado o dimensiones menores para caber en 50 KB. El procesamiento se realiza en el navegador y la imagen no se sube.",
      faq: [["¿Puedo comprimir una imagen PNG a 50 KB?","Sí. Selecciona PNG; la herramienta la convierte a JPG y reduce la calidad y, si hace falta, las dimensiones para intentar alcanzar 50 KB."],["¿La imagen siempre quedará exactamente en 50 KB?","La herramienta intenta obtener 50 KB o menos. Las imágenes complejas o muy detalladas quizá no puedan ajustarse sin perder demasiada calidad; en ese caso se muestra el resultado más pequeño conseguido."],["¿La herramienta admite imágenes transparentes?","Sí, pero JPG no admite transparencia. Las áreas transparentes se rellenan de blanco en la imagen descargada."],["¿Se suben mis imágenes a un servidor?","No. La imagen se procesa dentro de tu navegador y no se sube a Quicktoolls."],["¿Cómo puedo mantener más nitidez por debajo de 50 KB?","Empieza con un recorte ajustado, evita fondos con muchos detalles y usa las dimensiones más grandes que todavía permitan alcanzar el límite."]]
    },
    "lorem-ipsum-generator": {
      how: ["Indica cuántos párrafos, frases o palabras necesitas.","Selecciona el formato o la cantidad disponible.","Genera y copia el texto de relleno para tu maqueta o prototipo."],
      who: "Para diseñadores que rellenan maquetas, desarrolladores que prueban tipografías y redactores que necesitan texto provisional antes del contenido definitivo.",
      ex: "Por ejemplo, crea párrafos de relleno para probar el diseño de una página antes de recibir el texto definitivo.",
      lim: "El texto es relleno en latín y no tiene significado. No es una traducción y nunca debe publicarse como contenido real.",
      faq: [["¿Puedo obtener HTML?","Sí. Activa «Envolver los párrafos con etiquetas <p>» antes de generar el texto."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "slug-generator": {
      how: ["Introduce el título o texto que quieres convertir.","Revisa cómo se eliminan acentos, espacios y caracteres no compatibles.","Copia el slug y úsalo en la dirección de la página o publicación."],
      who: "Para autores de blogs y usuarios de CMS que crean URL limpias, desarrolladores que construyen rutas y especialistas SEO que ordenan enlaces permanentes.",
      ex: "Por ejemplo, convierte «Guía práctica de fotografía» en un slug legible para la URL de un artículo.",
      lim: "El slug se genera a partir del texto que proporcionas; la herramienta no puede comprobar si ya existe en tu sitio. Se conservan los alfabetos no latinos salvo que actives la opción de solo ASCII.",
      faq: [["¿Debo eliminar las palabras vacías?","Los slugs cortos son más fáciles de leer, pero eliminar palabras puede hacer que una URL resulte ambigua. Prueba ambas opciones y conserva la más clara."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "find-replace": {
      how: ["Pega el texto en el que quieres realizar cambios.","Introduce el término que deseas buscar y el texto de reemplazo.","Revisa las coincidencias y el resultado antes de copiarlo."],
      who: "Para reemplazar términos en un artículo, editar archivos de configuración y corregir errores tipográficos repetidos.",
      ex: "Por ejemplo, cambia el nombre de un producto en un texto largo sin editar cada aparición manualmente.",
      lim: "Las expresiones regulares utilizan la sintaxis de JavaScript. Un patrón problemático puede tardar mucho con textos enormes, así que conviene mantenerlos sencillos.",
      faq: [["¿Puedo utilizar grupos de captura?","Sí. En el modo de expresiones regulares, $1, $2 y los siguientes hacen referencia a los grupos capturados en el texto de reemplazo."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "markdown-preview": {
      how: ["Escribe o pega el contenido Markdown en el editor.","Añade títulos, listas, enlaces o bloques de código con la sintaxis Markdown.","Revisa la vista previa y copia el contenido fuente o el resultado según necesites."],
      who: "Para desarrolladores que redactan un README, blogueros que preparan una publicación y estudiantes que toman apuntes en Markdown.",
      ex: "Por ejemplo, redacta un README con títulos y listas y comprueba cómo se verá al publicarlo.",
      lim: "Admite un subconjunto práctico de Markdown. No se muestran tablas, notas al pie, listas de tareas ni HTML sin procesar; el HTML se muestra como texto por seguridad.",
      faq: [["¿Se sanea el HTML?","Sí. El código fuente se escapa antes de formatearlo y los enlaces se limitan a http, https, mailto y URL relativas."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "word-frequency": {
      how: ["Pega el texto que quieres analizar.","Ejecuta el recuento y revisa la lista de términos ordenados por frecuencia.","Utiliza los resultados para detectar repeticiones; las palabras comunes pueden influir en el orden."],
      who: "Para redactores que detectan palabras repetidas, especialistas SEO que revisan la distribución de términos y estudiantes que analizan textos.",
      ex: "Por ejemplo, analiza un borrador para detectar términos que se repiten con demasiada frecuencia.",
      lim: "Las palabras se detectan con un patrón compatible con Unicode y se convierten a minúsculas, por lo que «Run» y «run» se cuentan juntas. No se aplica lematización: «run» y «running» siguen siendo distintas.",
      faq: [["¿Qué se considera una palabra?","Una secuencia de letras o dígitos que puede contener un apóstrofo o un guion."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "regex-tester": {
      how: ["Introduce la expresión regular y selecciona sus modificadores.","Escribe el texto de prueba en el campo correspondiente.","Revisa las coincidencias resaltadas y ajusta el patrón hasta obtener el resultado esperado."],
      who: "Para desarrolladores que escriben reglas de validación, analistas que extraen datos de registros y personas que aprenden expresiones regulares.",
      ex: "Por ejemplo, prueba un patrón para localizar direcciones de correo dentro de un conjunto de texto ficticio.",
      lim: "Utiliza el motor de expresiones regulares de JavaScript, que difiere de PCRE y Python en algunas construcciones. La búsqueda se detiene tras 2.000 resultados para mantener la página ágil.",
      faq: [["¿Por qué la opción g está siempre activada?","El comprobador necesita una búsqueda global para resaltar todas las coincidencias. Tu patrón sigue funcionando del mismo modo."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "jwt-decoder": {
      how: ["Pega el token JWT completo en el campo de entrada.","Examina las secciones de encabezado y carga útil decodificadas.","No compartas tokens activos: decodificar un JWT no verifica su firma ni demuestra que sea auténtico."],
      who: "Para desarrolladores que depuran autenticación, equipos de soporte que leen las declaraciones de un token y revisores de seguridad que comprueban fechas de expiración.",
      ex: "Por ejemplo, inspecciona las declaraciones de un token de prueba; la herramienta no valida su firma.",
      lim: "Decodificar no equivale a verificar. Esta herramienta no comprueba la firma, el emisor ni la audiencia, y no puede confirmar que un token sea auténtico. No pegues tokens de producción en ningún sitio web.",
      faq: [["¿Puede verificar una firma?","No. La verificación requiere la clave pública o el secreto del emisor, que nunca debe pegarse en una página web."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "html-entities": {
      how: ["Pega el texto o el fragmento HTML que quieres convertir.","Selecciona codificar caracteres especiales o decodificar entidades HTML.","Copia el resultado y comprueba cómo se mostrará en el contexto donde lo utilizarás."],
      who: "Para desarrolladores que escapan entradas de usuario, redactores que corrigen caracteres especiales en un CMS y quienes necesitan representar un carácter como entidad HTML.",
      ex: "Por ejemplo, convierte el signo «&» en su entidad HTML para insertarlo de forma segura en un fragmento.",
      lim: "La decodificación reconoce las entidades con nombre más comunes y todas las entidades numéricas. Las entidades menos habituales se dejan sin cambios en lugar de adivinarlas.",
      faq: [["¿La codificación protege el texto frente a XSS?","Hace que el texto sea seguro en un contexto de texto HTML. Los atributos, JavaScript y las URL requieren sus propias reglas de escape."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "timestamp-converter": {
      how: ["Introduce la marca de tiempo Unix en segundos o milisegundos, según corresponda.","Selecciona la conversión a fecha legible o el proceso inverso.","Comprueba la zona horaria indicada y copia el valor convertido."],
      who: "Para desarrolladores que leen respuestas de API, equipos de soporte que comprueban cuándo se creó un registro y quienes convierten valores epoch manualmente.",
      ex: "Por ejemplo, convierte una marca de tiempo Unix de un registro técnico en una fecha legible.",
      lim: "Los números ambiguos se interpretan por su magnitud: 10 dígitos como segundos y 13 como milisegundos. Las zonas horarias proceden del navegador, por lo que los valores locales dependen de la configuración del dispositivo.",
      faq: [["¿Qué es una marca de tiempo Unix?","Es el número de segundos transcurridos desde el 1 de enero de 1970 a las 00:00 UTC, sin contar los segundos intercalares."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "url-parser": {
      how: ["Pega la dirección URL completa en el campo de análisis.","Examina el protocolo, dominio, ruta, parámetros y fragmento identificados.","Copia el componente que necesitas y evita incluir credenciales privadas en una URL."],
      who: "Para desarrolladores que depuran redirecciones, profesionales de marketing que revisan parámetros de seguimiento y quienes comprueban el destino real de un enlace.",
      ex: "Por ejemplo, separa el dominio, la ruta y los parámetros de una URL para depurar un enlace.",
      lim: "Utiliza el analizador URL del navegador, que normaliza algunos valores, como convertir el host a minúsculas. No sigue redirecciones ni descarga la página.",
      faq: [["¿Qué ocurre si omito https://?","La herramienta supone que se utiliza https:// y te indica que lo ha añadido."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "number-base-converter": {
      how: ["Introduce el número que deseas convertir.","Selecciona la base de origen y la base de destino.","Consulta el resultado y comprueba que el número de entrada sea válido para la base seleccionada."],
      who: "Para desarrolladores que trabajan con máscaras de bits, estudiantes que aprenden sistemas numéricos y quienes decodifican valores hexadecimales.",
      ex: "Por ejemplo, convierte el número decimal 255 a hexadecimal para trabajar con valores técnicos.",
      lim: "Solo admite números enteros. No admite fracciones ni bases negativas. Los valores muy largos se procesan con BigInt para no perder dígitos.",
      faq: [["¿Para qué sirve la base 36?","Permite representar números grandes mediante cadenas alfanuméricas cortas, algo útil para identificadores breves."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "qr-code-generator": {
      how: ["Elige el tipo de código QR: URL de un sitio web, texto, red Wi-Fi, email, teléfono, SMS o tarjeta de contacto (vCard).","Introduce los datos del tipo elegido. Para Wi-Fi, escribe el nombre exacto de la red (SSID), la contraseña y el tipo de seguridad.","Selecciona el tamaño de salida, el nivel de corrección de errores y colores con buen contraste entre el código y el fondo.","Genera el código, descarga PNG para uso habitual o SVG para impresión escalable y escanéalo con un teléfono antes de compartirlo."],
      who: "Útil para pequeños negocios, cafeterías, restaurantes, organizadores de eventos, escuelas y personas que quieren compartir un sitio web, menú, red Wi-Fi, formulario de registro o datos de contacto sin pedir que los escriban.",
      ex: "Un restaurante puede añadir un código QR de su sitio web a un menú impreso para que los clientes lo abran en el móvil. También puede crear otro código QR de Wi-Fi para que los visitantes se conecten sin escribir la contraseña.",
      lim: "Esta herramienta crea códigos QR estáticos: la información queda guardada en el propio código, por lo que no se puede editar el destino ni consultar aquí las estadísticas de escaneo. Un QR de sitio web solo abre la página mientras la URL siga disponible. El contenido largo crea códigos más densos y difíciles de escanear en tamaños pequeños. Usa un código oscuro sobre fondo claro, deja libre el margen y prueba el archivo descargado al tamaño final. No incluyas contraseñas ni datos privados en un código público.",
      faq: [["¿Cómo creo un código QR gratis para un sitio web?","Elige URL de sitio web, introduce la dirección completa y genera el código. Descarga PNG o SVG y escanéalo con un teléfono para confirmar que abre la página correcta."],["¿Puedo crear un código QR para Wi-Fi?","Sí. Elige Red Wi-Fi e introduce el nombre exacto de la red (SSID), la contraseña y el tipo de seguridad. Los invitados podrán escanearlo para conectarse sin escribir los datos."],["¿Qué tipos de códigos QR puedo crear?","Puedes crear códigos QR para URL, texto, redes Wi-Fi, email, números de teléfono, mensajes SMS y tarjetas de contacto (vCard)."],["¿Puedo personalizar y descargar mi código QR?","Sí. Elige el tamaño, el nivel de corrección de errores y los colores del código y del fondo. Descarga PNG para uso común o SVG para impresión escalable."],["¿Los códigos QR caducan o registran escaneos?","El código QR es estático y guarda la información directamente, por lo que este generador no lo desactiva ni registra escaneos. No puedes cambiar el destino después de descargarlo; un enlace web funciona mientras la URL siga activa."]]
    },
    "bmi-calculator": {
      how: ["Introduce tu altura y peso en las unidades indicadas.","Comprueba que las unidades seleccionadas sean correctas.","Consulta el índice calculado; es una medida orientativa y no un diagnóstico médico."],
      who: "Para adultos que desean una referencia rápida y quienes quieren consultar el intervalo de peso orientativo según su estatura.",
      ex: "Por ejemplo, calcula el IMC a partir de la altura y el peso como referencia general, no como diagnóstico.",
      lim: "El IMC no distingue entre músculo y grasa y no es válido para niños, embarazo ni algunos grupos étnicos. Es una herramienta de cribado, no un diagnóstico.",
      faq: [["¿Es preciso el IMC para deportistas?","No siempre. El músculo es más denso que la grasa, por lo que una persona musculosa puede tener un IMC alto y poca grasa corporal."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "statistics-calculator": {
      how: ["Introduce los valores numéricos separados según las instrucciones.","Ejecuta el cálculo estadístico.","Consulta medidas como media, mediana y dispersión cuando estén disponibles; revisa los datos atípicos."],
      who: "Para estudiantes que revisan ejercicios, analistas que resumen conjuntos de datos pequeños y quienes comparan dos grupos de mediciones.",
      ex: "Por ejemplo, calcula la media y la mediana de una lista de resultados para resumir un conjunto de datos.",
      lim: "Trata los números como una muestra de forma predeterminada y muestra tanto la varianza muestral como la poblacional. No realiza pruebas de hipótesis ni admite datos ponderados.",
      faq: [["¿Qué desviación estándar debo utilizar?","Utiliza la versión muestral cuando tus datos sean una muestra de una población mayor, y la versión poblacional cuando incluyan toda la población."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "fraction-calculator": {
      how: ["Introduce el numerador y denominador de cada fracción.","Selecciona la operación matemática que deseas realizar.","Consulta el resultado simplificado y comprueba que ningún denominador sea cero."],
      who: "Para estudiantes que comprueban ejercicios de fracciones, cocineros que ajustan recetas y quienes trabajan con medidas en pulgadas.",
      ex: "Por ejemplo, suma 1/2 y 1/4 y revisa el resultado simplificado.",
      lim: "Solo admite numeradores y denominadores enteros. Permite fracciones negativas, pero los números mixtos deben introducirse como fracciones impropias: 1 1/2 se escribe 3/2.",
      faq: [["¿Cómo se simplifica el resultado?","El numerador y el denominador se dividen por su máximo común divisor; por eso, 6/8 se convierte en 3/4."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "random-number-generator": {
      how: ["Indica el valor mínimo y máximo del intervalo.","Selecciona cuántos números quieres generar y las opciones disponibles.","Genera los valores y vuelve a intentarlo si necesitas una nueva selección."],
      who: "Para docentes que eligen estudiantes, organizadores de sorteos y desarrolladores que generan datos de prueba.",
      ex: "Por ejemplo, genera un número entre 1 y 100 para una prueba o una selección informal.",
      lim: "La aleatoriedad procede del generador criptográfico del navegador, pero un sorteo en línea no puede ser auditado por terceros. Para una lotería regulada, utiliza un procedimiento certificado.",
      faq: [["¿Puedo generar decimales?","No. El generador produce números enteros; utiliza la calculadora científica para obtener valores decimales."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "scientific-calculator": {
      how: ["Introduce la operación con los botones o el teclado compatible.","Utiliza las funciones científicas y paréntesis según la expresión.","Revisa el resultado y comprueba el modo angular cuando uses funciones trigonométricas."],
      who: "Para estudiantes que calculan trigonometría o logaritmos, ingenieros que realizan operaciones rápidas y desarrolladores que prueban fórmulas.",
      ex: "Por ejemplo, calcula potencias, raíces o funciones trigonométricas y revisa el modo angular.",
      lim: "Utiliza coma flotante de doble precisión, por lo que los valores extremadamente grandes o pequeños pierden precisión. Los factoriales superiores a 170 desbordan el rango. El analizador acepta un solo argumento por función.",
      faq: [["¿Se utiliza eval?","No. Un analizador pequeño lee la expresión y la calcula mediante reglas explícitas, por lo que el texto pegado no puede ejecutar código."],["¿Cómo funcionan los porcentajes?","Un signo % al final divide el número entre 100; por tanto, 50 % equivale a 0,5."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."]]
    },
    "days-until": {
      how: ["Selecciona la fecha futura que quieres alcanzar.","Comprueba la fecha de referencia utilizada por la calculadora.","Consulta los días restantes y ten en cuenta si el cálculo incluye o excluye el día actual."],
      who: "Para contar los días que faltan para unas vacaciones, una fecha límite, una boda o el lanzamiento de un producto.",
      ex: "Por ejemplo, consulta cuántos días faltan para una fecha de entrega o un evento.",
      lim: "La cuenta atrás utiliza el reloj del dispositivo. Si cambias la hora del sistema, el resultado también cambia. El momento objetivo es la medianoche al inicio de la fecha elegida en tu zona horaria local.",
      faq: [["¿Incluye el día de hoy?","La cuenta atrás mide el tiempo exacto restante, por lo que hoy solo cuenta por las horas que quedan hasta la medianoche."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "business-days": {
      how: ["Introduce la fecha inicial y la fecha final del periodo.","Selecciona los días de la semana que cuentan como laborables, si la opción está disponible.","Consulta el total; los festivos locales solo se descuentan si se incluyen expresamente."],
      who: "Para responsables de proyectos que estiman plazos de entrega, equipos de RR. HH. que calculan preavisos y autónomos que planifican alrededor de festivos.",
      ex: "Por ejemplo, calcula los días laborables entre dos fechas para estimar un plazo administrativo.",
      lim: "Supone una semana laboral de lunes a viernes. No conoce los festivos de tu país, por lo que debes añadirlos manualmente.",
      faq: [["¿Se excluyen dos veces los festivos que caen en fin de semana?","No. Los festivos que coinciden con un fin de semana ya se excluyen como días de fin de semana y no se cuentan dos veces."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "gradient-generator": {
      how: ["Selecciona dos o más colores para el degradado.","Ajusta la dirección y el tipo de transición.","Previsualiza el resultado y copia la regla CSS generada."],
      who: "Para diseñadores web que crean secciones principales, desarrolladores que prueban temas y quienes necesitan un degradado sin abrir un programa de diseño.",
      ex: "Por ejemplo, crea un degradado de dos colores y copia el CSS para el fondo de una sección.",
      lim: "Genera degradados CSS estándar. Es posible que los navegadores antiguos no admitan degradados cónicos, y los degradados con muchos colores pueden mostrar bandas en pantallas de 8 bits.",
      faq: [["¿Puedo añadir más colores?","Sí, hasta cinco puntos de color. Arrastra el control de posición para decidir dónde aparece cada color."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "box-shadow-generator": {
      how: ["Ajusta los desplazamientos horizontal y vertical, el desenfoque y la expansión.","Elige el color, la opacidad y si la sombra es interior o exterior.","Previsualiza la sombra y copia el código CSS para tu hoja de estilos."],
      who: "Para desarrolladores front-end que reproducen un diseño, diseñadores que exploran niveles de profundidad y quienes aprenden a utilizar sombras CSS.",
      ex: "Por ejemplo, diseña una sombra suave para una tarjeta y copia la declaración CSS resultante.",
      lim: "Genera una sola capa de sombra. Los diseños complejos pueden necesitar varias sombras separadas por comas, que puedes combinar manualmente.",
      faq: [["¿Qué hace la expansión Spread?","Aumenta o reduce la sombra antes del desenfoque. Un valor negativo mantiene la sombra más recogida bajo el elemento."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "image-filters": {
      how: ["Selecciona la imagen que quieres modificar.","Prueba los filtros y ajusta su intensidad cuando la herramienta lo permita.","Compara la vista previa con el original y descarga la imagen editada."],
      who: "Para ajustar fotos rápidamente, probar filtros CSS o aclarar imágenes de productos antes de publicarlas.",
      ex: "Por ejemplo, aplica un filtro en escala de grises o ajusta el aspecto de una imagen antes de descargarla.",
      lim: "Utiliza la API de filtros de Canvas, compatible con las versiones actuales de Chrome, Edge, Firefox y Safari. Las imágenes muy grandes pueden tardar en volver a dibujarse.",
      faq: [["¿Modifica el archivo original?","No. El archivo original solo se lee; la descarga es una nueva imagen PNG."],["¿El tamaño de la imagen afecta al procesamiento?","Sí. El tamaño práctico depende de la memoria disponible en tu dispositivo y del navegador. Las imágenes muy grandes pueden tardar más en redibujarse o superar la memoria disponible."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."]]
    },
    "image-to-base64": {
      how: ["Selecciona una imagen desde tu dispositivo.","Espera a que el navegador convierta sus datos a Base64.","Copia la cadena generada; ten en cuenta que puede ser mucho más grande que el archivo original."],
      who: "Para desarrolladores que insertan iconos pequeños en CSS, diseñadores de correo que incrustan logotipos y quienes decodifican URI de datos de una hoja de estilos.",
      ex: "Por ejemplo, convierte un pequeño icono a Base64 para incluirlo en un prototipo que admita URI de datos.",
      lim: "Base64 ocupa aproximadamente un 33 % más que el archivo binario y no se puede almacenar en caché por separado; por eso conviene para iconos pequeños, no para fotografías. La entrada está limitada a 10 MB.",
      faq: [["¿Cuándo conviene utilizar una URI de datos?","Para recursos pequeños que cambian pocas veces, como iconos o un logotipo en un correo electrónico. Para archivos grandes, utiliza un archivo normal."],["¿Hay un tamaño máximo de imagen?","La memoria disponible y el navegador influyen en el procesamiento, pero esta herramienta también establece un límite fijo de entrada de 10 MB. El resultado Base64 ocupa aproximadamente un 33 % más que los datos binarios originales."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."]]
    },
    "pdf-rotate": {
      how: ["Selecciona el archivo PDF que quieres modificar.","Indica las páginas y el ángulo de giro que deseas aplicar.","Guarda el nuevo PDF y comprueba la orientación de las páginas."],
      who: "Para corregir escaneos girados, preparar documentos para imprimir y digitalizar formularios en una oficina.",
      ex: "Por ejemplo, gira una página escaneada que aparece de lado y guarda una copia corregida.",
      lim: "La herramienta gira la visualización de la página, no el contenido subyacente, tal como esperan los lectores de PDF. Se rechazan los archivos cifrados.",
      faq: [["¿Puedo girar solo una página?","Sí. Introduce el número de página en el campo correspondiente, por ejemplo, 4."],["¿Hay un tamaño máximo para el PDF?","El límite práctico depende de la memoria disponible en tu dispositivo y del navegador. Los PDF grandes pueden tardar más o superar la memoria disponible; los archivos más pequeños suelen ser más fiables."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."]]
    },
    "password-strength": {
      how: ["Introduce una contraseña de ejemplo que no utilices en ninguna cuenta real.","Consulta la estimación y las recomendaciones que muestra el comprobador.","Crea una contraseña única y guárdala en un gestor; no compartas contraseñas reales."],
      who: "Para comprobar si una contraseña existente es adecuada y para equipos que revisan sus recomendaciones de seguridad.",
      ex: "Por ejemplo, evalúa una contraseña ficticia para entender cómo influyen la longitud y la variedad de caracteres.",
      lim: "La entropía es una estimación basada en la longitud y variedad de caracteres, no una simulación real de ataques. Una contraseña aparentemente fuerte puede seguir siendo débil si se reutiliza o se ha filtrado.",
      faq: [["¿Se envía mi contraseña a algún sitio?","No. La comprobación se ejecuta con JavaScript en esta pestaña."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."],["¿Los resultados generados se guardan automáticamente?","No des por hecho que se guardan. Copia o exporta lo que necesites y almacena las contraseñas en un gestor de contraseñas fiable, no como texto sin protección."]]
    },
    "random-picker": {
      how: ["Introduce los elementos de la lista, uno por línea o según el formato indicado.","Selecciona cuántos elementos quieres elegir y las opciones disponibles.","Ejecuta la selección aleatoria y copia el resultado."],
      who: "Para docentes que eligen alumnos, equipos que organizan sorteos y familias que deciden dónde comer.",
      ex: "Por ejemplo, elige al azar un nombre de una lista para realizar un sorteo informal.",
      lim: "El sorteo es aleatorio, pero no puede auditarse de forma independiente. Para premios públicos o regulados, conserva la lista y utiliza un procedimiento transparente.",
      faq: [["¿Puedo tirar dados aquí?","Sí. La sección de dados admite d4 a d20 y también incluye un lanzamiento de moneda."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    },
    "text-to-speech": {
      how: ["Escribe o pega el texto que quieres escuchar.","Selecciona una voz y un idioma disponibles en tu navegador.","Pulsa reproducir y ajusta la velocidad o el tono si esas opciones están disponibles."],
      who: "Para revisar textos escuchándolos, personas que prefieren oír en lugar de leer y desarrolladores que prueban la salida de voz.",
      ex: "Por ejemplo, escucha un párrafo para revisar su fluidez o seguir el texto mientras realizas otra tarea.",
      lim: "Las voces proceden del sistema operativo y del navegador; su disponibilidad varía y algunas requieren conexión de red desde el propio navegador. El texto está limitado a 20.000 caracteres.",
      faq: [["¿Por qué solo veo una voz?","Algunos navegadores cargan las voces de forma asíncrona o solo muestran la voz predeterminada del sistema. Instala más voces desde la configuración del sistema operativo."],["¿Esta herramienta es gratuita?","Sí. Las herramientas de Quicktoolls son gratuitas y no requieren una cuenta ni un plan de pago."],["¿Se envían mis datos o archivos a un servidor?","No. La herramienta procesa la entrada en tu navegador y no la sube a los servidores de Quicktoolls."],["¿Puedo usarla desde un teléfono?","Sí. Abre la página en un navegador móvil moderno. Los archivos grandes pueden tardar más en dispositivos con memoria limitada."],["¿Necesito instalar una aplicación?","No. Solo necesitas un navegador moderno con JavaScript activado; no hace falta instalar otra aplicación."]]
    }
  },
  ar: {
    "word-counter": {
      how: ["اكتب النص أو الصقه في المربع.", "تتحدث الإحصاءات تلقائيًا أثناء الكتابة، واستخدم جدول الكلمات المفتاحية لملاحظة الكلمات المتكررة.", "اضغط على نسخ الإحصاءات لنقل الملخص إلى مستند أو رسالة بريد."],
      who: "تفيد الكتّاب الذين يلتزمون بعدد كلمات محدد، والطلاب الذين يحسبون كلمات المقالات، وكل من يجهز خطابًا ويريد تقدير وقت قراءته.",
      ex: "يعرض مقال من ١٢٠٠ كلمة وقت قراءة يقارب ٦ دقائق عند سرعة ٢٠٠ كلمة في الدقيقة، وهو تقدير مفيد لمقالات المدونات.",
      lim: "أوقات القراءة والإلقاء تقديرية. يعتمد اكتشاف الجمل على علامات الترقيم، لذلك قد يُحسب النص الخالي من النقاط على أنه جملة واحدة.",
      faq: [["هل تُحتسب الرموز التعبيرية أحرفًا؟","يُحتسب طول النص وفق وحدات ترميز JavaScript؛ لذلك قد يُحتسب الرمز التعبيري المؤلف من وحدتي ترميز على أنه وحدتان، بينما تعرضه معظم معالجات النصوص رمزًا واحدًا."],["هل يُرفع نصي إلى خادم؟","لا. يجري التحليل في علامة التبويب الحالية، ولا يُرسل النص إلى أي خادم."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "case-converter": {
      how: ["الصق النص في مربع الإدخال.", "اختر نمط حالة الأحرف من الأزرار.", "انسخ النتيجة أو نزّلها في ملف نصي."],
      who: "تفيد المطورين الذين يحولون أسماء المتغيرات إلى camelCase أو snake_case، والمحررين الذين يصححون كتابة العناوين، وكل من أدخل نصًا بحالة أحرف غير مناسبة.",
      ex: "يتحول النص quick tools for the web إلى quickToolsForTheWeb بنمط camelCase، وإلى QUICK_TOOLS_FOR_THE_WEB بنمط CONSTANT_CASE.",
      lim: "يحوّل نمط العنوان الحرف الأول من كل كلمة إلى كبير، حتى الكلمات القصيرة مثل of وthe. أما أنماط البرمجة فتقسّم النص عند المسافات وعلامات الترقيم والحروف الكبيرة، وقد تتعامل مع الاختصارات بطريقة غير متوقعة.",
      faq: [["هل يعمل مع العربية أو النصوص غير اللاتينية؟","لا يوجد اختلاف بين الأحرف الكبيرة والصغيرة إلا في الأبجديات التي تدعم ذلك. وتحافظ أنماط البرمجة على أحرف مختلف اللغات، لكنها لا تجري نقلًا صوتيًا إلى الأبجدية اللاتينية."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "text-diff": {
      how: ["الصق النص الأصلي في الجهة اليسرى والنص المعدّل في الجهة اليمنى.", "يمكنك تجاهل اختلاف حالة الأحرف أو المسافات الزائدة أو إخفاء الأسطر التي لم تتغير.", "راجع الأسطر الملوّنة بالأحمر والأخضر وملخص عدد التغييرات."],
      who: "تفيد المحررين الذين يقارنون مسودتين، والمطورين الذين يراجعون تغييرات الإعدادات، وكل من يريد معرفة ما تغير بين نسختين من عقد أو مقال.",
      ex: "تكشف مقارنة نسختين من سياسة الخصوصية الجمل التي أُضيفت والجمل التي حُذفت بدقة.",
      lim: "تعتمد المقارنة على الأسطر؛ لذلك قد يظهر نقل فقرة إلى سطر واحد على أنه تغيير كبير. يقتصر كل جانب على نحو ٢٠٠٠ سطر للحفاظ على سرعة المتصفح.",
      faq: [["هل تُرسل المقارنة إلى أي جهة؟","لا. تعمل خوارزمية مقارنة النصوص محليًا باستخدام JavaScript في متصفحك."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."],["هل تدعم الأداة النصوص العربية؟","نعم، يمكنك إدخال النص العربي. وتُطبّق تحويلات الأحرف الكبيرة والصغيرة فقط على اللغات التي تميّز بين حالتي الأحرف."]]
    },
    "json-formatter": {
      how: ["الصق بيانات JSON في المحرر.", "اختر المسافة البادئة ثم اضغط تنسيق أو ضغط أو ترتيب المفاتيح.", "إذا كانت البيانات غير صحيحة، فستعرض رسالة الخطأ رقم السطر والعمود."],
      who: "تفيد المطورين الذين يفحصون استجابة API، والمحللين الذين يقرؤون البيانات المصدّرة، وكل من يريد جعل ملف JSON واضحًا قبل مشاركته.",
      ex: "تتحول استجابة API المكتوبة في سطر واحد إلى بنية مرتبة بأسطر ومسافات بادئة، ويُحدّد موضع الفاصلة الزائدة في السطر الذي ظهرت فيه.",
      lim: "تُقبل صيغة JSON القياسية فقط. التعليقات والفواصل الختامية والسلاسل المحاطة بعلامات اقتباس مفردة غير صالحة وستظهر كأخطاء.",
      faq: [["هل يؤدي التنسيق إلى تغيير البيانات؟","لا. يغيّر التنسيق المسافات البيضاء فقط. أما ترتيب المفاتيح فيغيّر ترتيب خصائص الكائن، وهو أمر نادر الأهمية لكنه قد يؤثر في التواقيع الرقمية."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "base64": {
      how: ["اختر تحويل النص إلى Base64 أو فك Base64 إلى نص.", "الصق المدخل وفعّل خيار URL-safe إذا كنت ستضع النتيجة في معلمات رابط.", "انسخ النتيجة أو بدّل اللوحتين لعكس العملية."],
      who: "تفيد المطورين الذين يضمّنون بيانات في رابط أو عنوان data URI، وكل من يريد فك سلسلة Base64 موجودة في ملف إعدادات أو ترويسة بريد إلكتروني.",
      ex: "يتحول النص Hello, world إلى SGVsbG8sIHdvcmxk، وتبقى النصوص العربية والرموز التعبيرية سليمة بعد التحويل العكسي لأن الأداة تتعامل مع بايتات UTF-8.",
      lim: "تتعامل الأداة مع النصوص. لتحويل الملفات الثنائية استخدم أداة تحويل الصور إلى Base64. يرفض فك الترميز المدخلات غير الصحيحة بدلًا من تخمين محتواها.",
      faq: [["هل يُعد Base64 تشفيرًا؟","لا. إنه ترميز قابل للعكس وليس وسيلة لإخفاء الأسرار؛ إذ يستطيع أي شخص فك ترميزه."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "url-codec": {
      how: ["الصق رابطًا كاملًا أو قيمة معلمة واحدة.", "اختر الترميز أو فك الترميز؛ واستخدم وضع الرابط الكامل للحفاظ على معنى الرموز : / ? #.", "انسخ النتيجة أو اضغط تبديل لعكس العملية."],
      who: "تفيد المطورين الذين ينشئون معلمات الروابط، والمسوقين الذين يصلحون روابط التتبع، وكل من تصله روابط تحتوي على رموز مثل %20 و%D8.",
      ex: "يتحول البحث عن hello world & more إلى hello%20world%20%26%20more عند استخدام وضع ترميز المكوّن.",
      lim: "يتعامل فك الترميز مع علامة + على أنها مسافة، وهو صحيح لبيانات النماذج لكنه لا ينطبق على كل الروابط. تؤدي تسلسلات النسبة المئوية غير المكتملة إلى ظهور خطأ بدلًا من نتيجة جزئية.",
      faq: [["ما الفرق بين الوضعين؟","يرمّز وضع المكوّن جميع المحارف المحجوزة، وهو المناسب لقيمة معامل واحد. أما وضع الرابط الكامل فيُبقي المحارف : / ? # & = كما هي للحفاظ على بنية الرابط."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "password-generator": {
      how: ["حدد طول كلمة المرور واختر أنواع الأحرف المطلوبة.", "حدد عدد كلمات المرور التي تريد إنشاءها ثم اضغط الزر.", "انسخ كلمة مرور واحدة أو انسخ القائمة كاملة."],
      who: "تفيد كل من ينشئ حسابًا جديدًا، والمطورين الذين ينشئون بيانات دخول للاختبار، والفرق التي تحتاج إلى عدة كلمات مرور قوية دفعة واحدة.",
      ex: "تحتوي كلمة مرور من ٢٠ محرفًا تستخدم فئات الأحرف الأربع على نحو ١٣٠ بتًا من العشوائية، وهو مستوى يصعب جدًا الوصول إليه بالتجربة القسرية.",
      lim: "لا تفيد كلمة المرور القوية ما لم تُخزّن بأمان. استخدم مدير كلمات مرور ولا تكرر كلمة المرور نفسها في مواقع مختلفة. تُنشأ كلمات المرور في الذاكرة ولا يتم حفظها.",
      faq: [["هل تستخدم الأداة Math.random؟","لا. تستخدم مولّدًا آمنًا عبر crypto.getRandomValues مع أخذ عينات بالرفض، بحيث تكون فرصة اختيار كل محرف متساوية."],["لماذا تُستبعد المحارف المتشابهة؟","يسهل الخلط بين محارف مثل I وl و1 وO و0 عند قراءة كلمة المرور بصوت مرتفع أو نسخها يدويًا."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."]]
    },
    "percentage-calculator": {
      how: ["اختر السؤال الذي يطابق المسألة التي تريد حلها.", "أدخل الرقمين؛ ستتحدث النتيجة أثناء الكتابة.", "راجع المعادلة أسفل النتيجة إذا كنت تحتاج إلى توضيح طريقة الحساب."],
      who: "تفيد المتسوقين الذين يحسبون الخصومات، والطلاب الذين يراجعون الواجبات، والمحللين الذين يقارنون رقمين.",
      ex: "إذا ارتفع السعر من ٨٠ إلى ١٠٠ فالتغير يساوي ‎+٢٥٪ وليس ‎+٢٠٪، لأن مقدار الزيادة يُقسم على القيمة الأصلية.",
      lim: "تكون النسب دقيقة وفق الأرقام المدخلة، لكن القيم الكبيرة جدًا أو الصغيرة جدًا تُقرّب عند العرض. لا تحسب الأداة التغيرات المركبة عبر عدة فترات.",
      faq: [["لماذا يُحسب التغير المئوي باستخدام القيمة المطلقة لـ A؟","يحافظ ذلك على اتجاه التغير الصحيح عندما تكون قيمة A سالبة، كما في الخسائر أو تغيرات درجات الحرارة."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "age-calculator": {
      how: ["اختر تاريخ الميلاد.", "اختر التاريخ الذي تريد حساب العمر عنده؛ ويكون اليوم هو الاختيار الافتراضي.", "اقرأ العمر الدقيق وإجمالي الأيام وموعد عيد الميلاد القادم."],
      who: "تفيد من يريد معرفة عمره الدقيق لنموذج رسمي، والآباء الذين يتابعون مراحل نمو أطفالهم، وكل من يخطط لعيد ميلاد.",
      ex: "يبلغ عمر شخص وُلد في ٢٩ فبراير ٢٠٠٠ نحو ٢٦ سنة و٩ أشهر في ٣٠ نوفمبر ٢٠٢٦، ويوافق عيد ميلاده القادم ٢٨ فبراير ٢٠٢٧ في السنوات غير الكبيسة.",
      lim: "تُحسب الأعمار وفق UTC حتى لا يؤثر التوقيت الصيفي في النتيجة. ويُضبط تاريخ عيد الميلاد القادم إلى آخر يوم صالح من الشهر عندما لا يوجد ٢٩ فبراير.",
      faq: [["هل يُحتسب يوم الميلاد نفسه؟","يُحسب العمر الدقيق بالسنوات والأشهر والأيام المكتملة؛ لذلك يكون عمر المولود صفر يوم في يوم ولادته."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "date-calculator": {
      how: ["استخدم اللوحة الأولى لحساب المدة بين تاريخين.", "استخدم اللوحة الثانية لإضافة السنوات والأشهر والأسابيع والأيام إلى تاريخ أو طرحها منه.", "تتضمن النتيجة يوم الأسبوع والتاريخ بصيغة ISO."],
      who: "تفيد مديري المشاريع الذين يحسبون المواعيد النهائية، والمسافرين الذين يتحققون من فترات التأشيرات، وكل من يريد معرفة التاريخ بعد ٩٠ يومًا.",
      ex: "تؤدي إضافة ٩٠ يومًا إلى ١ ديسمبر ٢٠٢٦ إلى ١ مارس ٢٠٢٧، وتعرض اللوحة يوم الأسبوع الموافق لذلك التاريخ.",
      lim: "تُضبط حسابات الأشهر إلى آخر يوم صالح؛ فإضافة شهر إلى ٣١ يناير تعطي ٢٨ أو ٢٩ فبراير، وليس ٣ مارس. وتستخدم جميع العمليات تواريخ التقويم وفق UTC.",
      faq: [["هل تُستبعد عطلات نهاية الأسبوع؟","لا في هذه الأداة. استخدم حاسبة أيام العمل لحساب الأيام من الاثنين إلى الجمعة."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "unit-converter": {
      how: ["اختر فئة مثل الطول أو درجة الحرارة.", "أدخل القيمة وحدد وحدة التحويل الأصلية والوحدة المستهدفة.", "يعرض الجدول الكامل القيمة نفسها بكل وحدات الفئة."],
      who: "تفيد الطهاة الذين يحولون الأكواب إلى ملليلترات، والمهندسين الذين يفحصون الضغط، والمسافرين الذين يقارنون الأميال بالكيلومترات، والطلاب.",
      ex: "يساوي الرطل الواحد ٠٫٤٥٣٥٩٢٣٧ كيلوغرام بالضبط؛ لذلك تساوي ١٠ أرطال ٤٫٥٣٥٩٢٣٧ كيلوغرام.",
      lim: "تعتمد عوامل التحويل على التعريفات الدولية. تختلف الغالونات الأمريكية عن الإمبراطورية، لذلك توضح أسماء الوحدات النوع المقصود. وتحويلات استهلاك الوقود غير خطية وتُعالج بشكل منفصل.",
      faq: [["لماذا لا تساوي 0 درجة مئوية 0 درجة فهرنهايت؟","لأن مقياسي الحرارة لهما نقطتا صفر مختلفتان؛ لذلك يتطلب التحويل بينهما معادلات، وليس مجرد الضرب في معامل ثابت."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "color-converter": {
      how: ["اختر لونًا أو أدخل قيمة HEX.", "راجع قيم HEX وRGB وHSL وHSV وCMYK.", "اضغط على درجة أفتح أو أغمق للانتقال إلى ذلك اللون، أو انسخ أي صيغة."],
      who: "تفيد مصممي الويب الذين ينقلون ألوان العلامة التجارية بين الأدوات، والمطورين الذين يكتبون متغيرات CSS، ومصممي الطباعة الذين يحتاجون إلى تقدير CMYK.",
      ex: "اللون ‎#4f46e5 يعادل rgb(79, 70, 229) وhsl(243, 75%, 59%)، وتقريبًا cmyk(65%, 69%, 0%, 10%).",
      lim: "قيم CMYK تقريب رياضي وليست تحويلًا مُدارًا للألوان. تعتمد نتيجة الطباعة على آلة الطباعة والحبر والورق.",
      faq: [["هل تدعم الأداة الشفافية؟","تتعامل الأداة مع ألوان HEX المعتمة ذات الستة أرقام، ولا تتضمن قناة ألفا للشفافية."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "image-tool": {
      how: ["اختر صورة؛ وستظهر أبعادها الحالية وحجم ملفها.", "حدد أقصى عرض أو ارتفاع، واختر الصيغة والجودة، أو أدخل حجمًا مستهدفًا بالكيلوبايت.", "اضغط ضغط وتحويل، ثم نزّل النتيجة."],
      who: "تفيد أصحاب المدونات الذين يريدون تسريع صفحاتهم، والبائعين الذين يجهزون صور المنتجات، وكل من يحتاج إلى صورة JPG أصغر أو نسخة WebP من لقطة شاشة.",
      ex: "قد يؤدي تصغير صورة بعرض ٤٠٠٠ بكسل إلى ١٦٠٠ بكسل بجودة ٨٠٪ إلى جعل حجم الملف عُشر حجمه الأصلي تقريبًا.",
      lim: "صيغة PNG لا تفقد الجودة، لذلك لا ينطبق عليها شريط الجودة. تعتمد AVIF على دعم المتصفح. تفقد صور GIF المتحركة حركتها وتُستخدم الإطار الأول فقط.",
      faq: [["هل تُرفع صورتي إلى خادم؟","لا. يفك المتصفح ترميز الصورة ويعيد رسمها على لوحة Canvas على جهازك."],["لماذا لا يطابق الحجم الهدف أحيانًا؟","إذا تجاوز حجم الصورة حتى عند أدنى جودة الحجم المستهدف، فستحتاج إلى تغيير أبعادها أولًا. وستوضح لك الأداة ذلك."],["هل يعتمد الحد الأقصى لحجم الصورة على جهازي؟","نعم. يعتمد الحجم العملي على الذاكرة المتاحة في جهازك والمتصفح. قد تستغرق الصور الكبيرة جدًا وقتًا أطول أو يتعذر معالجتها؛ جرّب تقليل أبعاد الصورة إذا نفدت ذاكرة الجهاز."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."]]
    },
    "discount-calculator": {
      how: ["أدخل السعر الأصلي ونسبة الخصم.", "راجع السعر النهائي ومقدار التوفير.", "استخدم اللوحة الثانية لاستخراج السعر الأصلي من سعر التخفيض."],
      who: "تفيد المتسوقين الذين يقارنون بطاقات التخفيض، وموظفي المتاجر الذين يراجعون الأسعار المخفضة، وكل من يحسب خصم الموظفين.",
      ex: "إذا كان سعر المنتج ١٢٠ والخصم ٣٠٪، يصبح السعر ٨٤ وتكون قيمة التوفير ٣٦.",
      lim: "لا تجمع الحاسبة عدة خصومات ولا تضيف الضريبة. استخدم حاسبة ضريبة المبيعات لحساب المبلغ النهائي عند الدفع.",
      faq: [["هل يعادل خصمان بنسبة 20% خصمًا إجماليًا بنسبة 40%؟","لا. يُطبّق الخصمان بالتتابع: يصبح السعر 100 ثم 80 ثم 64، أي إن الخصم الإجمالي 36%."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "sales-tax-calculator": {
      how: ["حدد ما إذا كان المبلغ يتضمن الضريبة بالفعل.", "أدخل المبلغ ونسبة الضريبة.", "راجع السعر قبل الضريبة ومقدار الضريبة والإجمالي شاملًا الضريبة."],
      who: "تفيد المتسوقين الذين يراجعون الإيصالات، والمستقلين الذين يصدرون فواتير للعملاء، والمنشآت الصغيرة التي تفصل ضريبة القيمة المضافة عن الإجمالي.",
      ex: "يتضمن إجمالي قدره ١٠٨ مع ضريبة ٨٪ سعرًا أساسيًا قدره ١٠٠ وضريبة قدرها ٨.",
      lim: "تُطبق نسبة ثابتة واحدة. قد تتضمن الأنظمة الضريبية الحقيقية نسبًا مخفضة وإعفاءات وقواعد تقريب لا تحاكيها هذه الحاسبة البسيطة.",
      faq: [["كيف أزيل الضريبة من إجمالي السعر؟","اختر «الإجمالي يشمل الضريبة — استخراجها». تقسم الأداة الإجمالي على 1 + معدل الضريبة بدلًا من ضربه فيه."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "tip-calculator": {
      how: ["أدخل قيمة الفاتورة ونسبة الإكرامية وعدد الأشخاص.", "راجع الإكرامية والإجمالي والمبلغ المستحق على كل شخص.", "استخدم خيار التقريب للأعلى إذا أردت مبلغًا صحيحًا لكل شخص."],
      who: "تفيد رواد المطاعم الذين يقسمون الفاتورة، والمسافرين الذين يحسبون رسوم الخدمة، وكل من يريد حساب إكرامية عامل التوصيل.",
      ex: "فاتورة بقيمة ٦٠ مع إكرامية ١٨٪ تصبح ٧٠٫٨٠ إجمالًا، أي ٣٥٫٤٠ لكل شخص عند التقسيم بين شخصين.",
      lim: "تُحسب الإكرامية من قيمة الفاتورة قبل أي ضريبة أو رسوم خدمة تضيفها بشكل منفصل. وتختلف أعراف الإكرامية من بلد إلى آخر.",
      faq: [["هل أحسب البقشيش على المبلغ قبل الضريبة؟","تختلف العادات؛ فكثيرون يحسبونه على المبلغ قبل الضريبة. تستخدم الحاسبة قيمة الفاتورة التي تدخلها، أيًا كانت."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "loan-calculator": {
      how: ["أدخل مبلغ القرض ومعدل الفائدة السنوي ومدة السداد.", "راجع القسط الشهري وإجمالي الفائدة.", "أضف مبلغًا شهريًا إضافيًا لمعرفة مقدار الفائدة التي يمكن توفيرها."],
      who: "تفيد مشتري المنازل الذين يقارنون التمويل العقاري، ومشتري السيارات الذين يراجعون عروض التمويل، وكل من يخطط لسداد قرض بمبالغ إضافية.",
      ex: "قرض بقيمة ١٠٬٠٠٠ وبفائدة ٦٪ لمدة خمس سنوات تبلغ أقساطه نحو ١٩٣٫٣٣ شهريًا، وتبلغ فائدته الإجمالية نحو ١٬٥٩٩٫٨٠.",
      lim: "تفترض الحاسبة معدل فائدة ثابتًا وأقساطًا متساوية دون رسوم أو تأمين أو غرامات سداد مبكر. النتيجة تقديرية وليست عرضًا من جهة تمويل.",
      faq: [["كيف يُحسب القسط الشهري؟","باستخدام معادلة سداد القرض القياسية: P × r ÷ (1 − (1 + r)^−n)، حيث r معدل الفائدة الشهري وn عدد الأشهر."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "compound-interest-calculator": {
      how: ["أدخل الرصيد الابتدائي والإيداع الشهري ومعدل العائد السنوي والمدة.", "اختر عدد مرات احتساب الفائدة المركبة.", "افتح الجدول السنوي لمتابعة نمو الرصيد."],
      who: "تفيد المدخرين الذين يتوقعون نمو حساب الإيداع، والمستثمرين الذين يختبرون سيناريوهات مختلفة، والطلاب الذين يتعلمون الفرق بين النمو البسيط والمركب.",
      ex: "قد تنمو ١٠٠٠ مع إيداع ١٠٠ شهريًا وعائد ٥٪ لمدة ١٠ سنوات إلى نحو ١٦٬٤٧٠، منها قرابة ٣٬٤٧٠ فوائد.",
      lim: "تفترض الحاسبة ثبات العائد. قد ترتفع الأسواق أو تنخفض، ولا تحسب التضخم أو الضرائب. هذه مجرد توقعات وليست نصيحة مالية.",
      faq: [["متى تُضاف الإيداعات؟","تُضاف في نهاية كل شهر، بعد احتساب فائدة ذلك الشهر."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "line-tools": {
      how: ["الصق قائمة تحتوي على عنصر واحد في كل سطر.", "اضغط على العملية المطلوبة مثل إزالة التكرارات أو الترتيب من أ إلى ي.", "أضف بادئة أو لاحقة إذا كنت تريد تحويل الأسطر إلى شيفرة أو استعلام."],
      who: "تفيد المطورين الذين ينظفون قوائم المعرّفات، والمسوقين الذين يزيلون عناوين البريد المكررة، وكل من يرتب قائمة تسوق أو ضيوف.",
      ex: "يؤدي لصق ٥٠٠ معرّف ثم إزالة المكرر وترتيب القائمة إلى قائمة نظيفة جاهزة للصق في استعلام.",
      lim: "تُنفذ العمليات واحدة تلو الأخرى وتستبدل محتوى مربع النتيجة، مع الاحتفاظ بالنص الأصلي لتتمكن من البدء من جديد.",
      faq: [["هل يمكن تجاهل اختلاف حالة الأحرف عند اكتشاف التكرار؟","نعم. فعّل الخيار ليُعامل السطران Apple وapple على أنهما السطر نفسه."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "text-cleaner": {
      how: ["الصق النص غير المنسق.", "حدد خطوات التنظيف التي تحتاج إليها.", "انسخ النص المنظف أو نزّله."],
      who: "تفيد الكتّاب الذين ينسخون النص من ملفات PDF، والمطورين الذين ينظفون سجلات النظام، وكل من يريد إصلاح نص يحتوي على فواصل أسطر غير مرغوبة أو علامات اقتباس منحنية.",
      ex: "يمكن إعادة جمع نص منسوخ من PDF يحتوي على فاصل سطر بعد كل سطر مرئي ليصبح فقرات متصلة.",
      lim: "تعتمد إعادة جمع الأسطر الملتفة على التخمين، وقد تدمج أسطرًا كان من المفترض أن تبقى منفصلة. راجع النتيجة قبل نشرها.",
      faq: [["هل يؤدي حذف HTML إلى إزالة السكربتات؟","نعم. تُزال كتل script وstyle أولًا، ثم تُزال جميع الوسوم المتبقية."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "uuid-generator": {
      how: ["اختر عدد معرّفات UUID التي تحتاج إليها.", "يمكنك اختياريًا إزالة الشرطات أو استخدام الأحرف الكبيرة أو إحاطة المعرّفات بأقواس معقوفة.", "انسخ القائمة كاملة أو اختر القيم بشكل منفرد."],
      who: "تفيد المطورين الذين يجهزون قاعدة بيانات، والمختبرين الذين ينشئون بيانات تجريبية، وكل من يحتاج إلى معرّف فريد دون خادم.",
      ex: "يبدو UUID من الإصدار الرابع مثل 3f2b8c1e-9a4d-4f6b-8c2e-1d7a5b9c0e3f، ويحتوي على ١٢٢ بتًا عشوائيًا.",
      lim: "معرّفات UUID v4 عشوائية وليست متسلسلة، لذلك لا تناسب دائمًا المفاتيح الأساسية في قواعد البيانات الموزعة. وهي ليست سرًا ولا ينبغي استخدامها كرمز مصادقة.",
      faq: [["هل هذه قيم UUID v4 حقيقية؟","نعم. تُضبط بتات الإصدار والنمط وفق معيار RFC 4122."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "hash-generator": {
      how: ["اكتب نصًا أو الصقه، أو اختر ملفًا لحساب بصمته.", "راجع بصمات SHA-1 وSHA-256 وSHA-384 وSHA-512.", "الصق بصمة SHA-256 متوقعة للتحقق من سلامة ملف تم تنزيله."],
      who: "تفيد من يتحقق من ملف تثبيت تم تنزيله، والمطورين الذين يقارنون نسخ الملفات، وكل من يريد التأكد من أن ملفًا لم يتلف أثناء النقل.",
      ex: "ينتج عن ملفين يختلفان ببايت واحد فقط بصمتا SHA-256 مختلفتان تمامًا.",
      lim: "تُعرض SHA-1 للتوافق، لكنها لم تعد مقاومة للتصادمات ولا ينبغي استخدامها للتوقيعات. يتطلب حساب بصمة الملف قراءته في الذاكرة، لذلك توجد حدود للملفات الكبيرة جدًا.",
      faq: [["هل يمكن عكس قيمة التجزئة؟","لا. التجزئة عملية أحادية الاتجاه. ومع ذلك، يمكن تخمين كلمات المرور القصيرة أو الشائعة بتجربة احتمالات مختلفة؛ لذلك تحتاج كلمات المرور إلى salt وخوارزمية تجزئة بطيئة."],["هل يُرفع الملف إلى خادم؟","لا. يقرأ المتصفح الملف محليًا باستخدام File API."],["هل يوجد حد أقصى لحجم الملف؟","يعتمد الحد العملي على الذاكرة المتاحة في جهازك والمتصفح. تحتاج الملفات الكبيرة إلى ذاكرة أكبر وقد تستغرق وقتًا أطول لحساب البصمة؛ جرّب ملفًا أصغر إذا تعذرت المعالجة."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."]]
    },
    "csv-viewer": {
      how: ["اختر ملف CSV أو الصق محتواه النصي.", "حدد الفاصل بين الأعمدة أو اترك الأداة تكتشفه تلقائيًا.", "استخدم مربع البحث لتصفية الصفوف، وفعّل خيار الترويسة إذا كان الصف الأول يحتوي على أسماء الأعمدة."],
      who: "تفيد المحللين الذين يفحصون ملفًا قبل استيراده، وموظفي الدعم الذين يقرؤون ملفات العملاء، وكل من يريد معاينة ملف دون فتح برنامج جداول بيانات.",
      ex: "يُكتشف ملف مُصدّر من جدول بيانات أوروبي يستخدم الفاصلة المنقوطة ويُعرض بالأعمدة الصحيحة.",
      lim: "يحتفظ العارض بالملف كاملًا في الذاكرة ويعرض أول ٥٠٠ صف مطابق. تُرفض الملفات التي يزيد حجمها على ٢٠ ميغابايت لحماية علامة التبويب.",
      faq: [["هل تتعامل الأداة مع الفواصل داخل الحقول المحاطة بعلامات اقتباس؟","نعم. يمكن للحقول المحاطة بعلامتي اقتباس مزدوجتين أن تحتوي على الفاصل وأسطر جديدة وعلامات اقتباس مهروبة."],["هل يعتمد الحد الأقصى لحجم CSV على جهازي؟","تؤثر الذاكرة المتاحة في جهازك والمتصفح في سلاسة فتح ملفات CSV. وتفرض هذه الأداة أيضًا حدًا ثابتًا لحجم الملف يبلغ 20 ميجابايت، كما تعرض حتى 500 صف مطابق."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."]]
    },
    "csv-json-converter": {
      how: ["الصق ملف CSV أو مصفوفة JSON في حقل الإدخال.", "اضغط CSV إلى JSON أو JSON إلى CSV.", "انسخ النتيجة أو نزّلها كملف."],
      who: "تفيد المطورين الذين يستوردون بيانات الجداول إلى تطبيق، والمحللين الذين يحولون استجابة API إلى جدول بيانات، وكل من ينقل البيانات بين الأدوات.",
      ex: "يتحول ملف CSV يحتوي على عمودَي الاسم والبريد الإلكتروني إلى مصفوفة من الكائنات تستخدم هذين الاسمين كمفاتيح.",
      lim: "يتوقع التحويل من JSON إلى CSV مصفوفة مسطحة من الكائنات. تُكتب الكائنات المتداخلة كنص JSON داخل الخلية. وتُضاف علامة اقتباس مفردة إلى الخلايا التي تبدأ بالرموز = أو + أو - أو @ لمنع حقن صيغ الجداول.",
      faq: [["ماذا يحدث عند تكرار أسماء الأعمدة؟","تُضاف لاحقة مثل _2 و_3 إلى الأسماء المكررة حتى لا تضيع أي بيانات."],["هل يوجد حد أقصى لحجم الملف؟","يعتمد الحد العملي على الذاكرة المتاحة في جهازك والمتصفح. قد تستغرق الملفات الكبيرة وقتًا أطول أو تتجاوز الذاكرة المتاحة؛ قسّم الملف إذا تعذرت معالجته."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."]]
    },
    "contrast-checker": {
      how: ["اختر لون النص ولون الخلفية.", "راجع نسبة التباين وجدول النجاح أو الإخفاق وفق WCAG.", "اضغط إصلاح لون النص لمعيار AA للحصول على أقرب درجة تحقق المتطلبات."],
      who: "تفيد مصممي الويب الذين يفحصون سهولة الوصول، والمطورين الذين يراجعون نظام التصميم، وكتّاب المحتوى الذين يريدون التأكد من وضوح النص.",
      ex: "يحقق النص الأسود على خلفية بيضاء نسبة ٢١:١؛ بينما يحقق الرمادي الفاتح ‎#cccccc على الأبيض نحو ١٫٦:١، وهي نسبة لا تحقق أي مستوى.",
      lim: "التباين وفق WCAG جزء واحد فقط من سهولة الوصول. يؤثر حجم الخط ووزنه وعمى الألوان والحركة أيضًا. يضبط زر الإصلاح درجة الإضاءة فقط.",
      faq: [["ماذا تعني AA وAAA؟","هما مستويان من مستويات التوافق مع WCAG. يتطلب AA نسبة تباين 4.5:1 للنص العادي و3:1 للنص الكبير؛ ويرفع AAA النسبتين إلى 7:1 و4.5:1."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "palette-generator": {
      how: ["اختر اللون الأساسي.", "راجع لوحات الألوان المتكاملة والمتجاورة والثلاثية والمنقسمة التكامل.", "اضغط على عينة لنسخ رمز HEX الخاص بها، أو انسخ المجموعة كاملة كمتغيرات CSS."],
      who: "تفيد المصممين الذين يبدأون لوحة ألوان لهوية تجارية، والمطورين الذين ينسقون واجهة المستخدم، والطلاب الذين يتعلمون نظرية الألوان.",
      ex: "ينتج عن اللون الأساسي ‎#4f46e5 لون مكمل يقع قرب ٢٤٣ درجة وآخر قرب ٦٣ درجة على عجلة الألوان.",
      lim: "تُنشأ التناغمات عبر تدوير درجة اللون في HSL مع تثبيت التشبع والإضاءة. وهي نقطة بداية وليست لوحة جاهزة ومتاحة الوصول؛ افحص التباين قبل استخدامها للنصوص.",
      faq: [["هل يمكنني تصدير لوحة الألوان؟","نعم. يمكنك نسخ قائمة HEX أو نسخ كتلة CSS تحتوي على خصائص مخصصة داخل :root."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "stopwatch-timer": {
      how: ["اضغط بدء في ساعة الإيقاف، واضغط تسجيل دورة لحفظ الأزمنة المرحلية.", "للمؤقت التنازلي، أدخل الدقائق والثواني أو اختر إعدادًا مسبقًا.", "اضغط بدء العد التنازلي؛ وستصدر نغمة عند انتهاء الوقت."],
      who: "تفيد كل من يقيس وقت التمرين أو الطهي أو العرض التقديمي أو جلسة عمل مركزة.",
      ex: "اختر إعداد ٢٥ دقيقة لجلسة بومودورو، ثم ابدأ استراحة مدتها خمس دقائق عند انتهائها.",
      lim: "تعمل المؤقتات داخل الصفحة وقد يخفّض المتصفح سرعة تحديثها في علامة تبويب بالخلفية؛ لذلك يُصحح الوقت المعروض عند العودة إليها. تحتاج النغمة إلى السماح بالصوت في المتصفح.",
      faq: [["هل يستمر المؤقت عند الانتقال إلى علامة تبويب أخرى؟","نعم. يعتمد العد التنازلي على ساعة النظام، ولذلك يظل دقيقًا حتى عندما يقلّل المتصفح من تحديث الصفحة في الخلفية."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "checklist": {
      how: ["اكتب المهمة واضغط Enter أو إضافة.", "ضع علامة على المهام المكتملة؛ وسيتحدث شريط التقدم تلقائيًا.", "امسح المهام المكتملة أو صدّر القائمة أو احذف جميع العناصر."],
      who: "تفيد كل من يخطط لرحلة أو قائمة تسوق أو انتقال إلى منزل جديد أو روتين يومي دون تثبيت تطبيق.",
      ex: "يمكن تصدير قائمة تجهيز الانتقال إلى ملف نصي قبل مسح بيانات المتصفح.",
      lim: "تُحفظ القائمة في هذا المتصفح فقط. سيؤدي مسح بيانات الموقع أو استخدام التصفح الخاص أو الانتقال إلى جهاز آخر إلى فقدانها ما لم تصدّر نسخة منها.",
      faq: [["هل تتم مزامنة قائمة المهام؟","لا. لا يوجد حساب مستخدم أو خادم للمزامنة؛ تُحفظ البيانات في التخزين المحلي على هذا الجهاز."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "time-zone-converter": {
      how: ["اختر التاريخ والوقت.", "حدد المنطقة الزمنية المصدر والمنطقة الزمنية المستهدفة.", "راجع الوقت المحلي في المنطقتين والفارق بينهما."],
      who: "تفيد فرق العمل عن بُعد التي تنسق الاجتماعات، والمسافرين الذين يتحققون من مواعيد الوصول، والعائلات التي تتواصل عبر دول مختلفة.",
      ex: "الساعة ١٥:٠٠ في الرياض تساوي ١٢:٠٠ في لندن شتاءً، لكنها تساوي ١٣:٠٠ في لندن صيفًا بسبب التوقيت الصيفي.",
      lim: "تستخدم الأداة قاعدة المناطق الزمنية IANA المدمجة في متصفحك. قد تختلف التغييرات الرسمية القديمة جدًا أو الحديثة جدًا عن قاعدة البيانات الرسمية. وقد تكون الأوقات الواقعة داخل فجوة التوقيت الصيفي ملتبسة.",
      faq: [["لماذا يتغير فرق التوقيت حسب التاريخ؟","يؤدي التوقيت الصيفي إلى تقديم الساعة أو تأخيرها خلال جزء من السنة، وتختلف قواعد تطبيقه من بلد إلى آخر."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "image-crop-rotate": {
      how: ["اختر صورة؛ وستظهر أبعادها الكاملة في حقول القص.", "حدد موضع القص من اليسار والأعلى والعرض والارتفاع بالبكسل.", "اختر زاوية الدوران أو اقلب الصورة إذا لزم الأمر، ثم نزّل النتيجة."],
      who: "تفيد من يجهز صورة ملف شخصي، أو يزيل إطارًا من مسح ضوئي، أو يصحح صورة حُفظت بالاتجاه الجانبي.",
      ex: "يؤدي قص مساحة ٨٠٠ × ٨٠٠ من مركز صورة بعرض ٣٠٠٠ بكسل إلى إنشاء صورة رمزية مربعة دون تشويه.",
      lim: "تُدخل حدود القص كأرقام بدلًا من سحب إطار بالماوس. لا يُحافظ على حركة GIF؛ ويكون الناتج صورة ثابتة بصيغة PNG أو JPG.",
      faq: [["هل يؤدي التدوير إلى فقدان الجودة؟","التدوير بخطوات 90 درجة لا يفقد بيانات البكسلات. لكن الحفظ بصيغة JPG يعيد ضغط الصورة وقد يسبب فقدانًا طفيفًا للجودة."],["هل يعتمد الحد الأقصى لحجم الصورة على جهازي؟","نعم. يعتمد الحجم العملي على الذاكرة المتاحة في جهازك والمتصفح. قد تستغرق الصور الكبيرة جدًا وقتًا أطول أو يتعذر معالجتها؛ جرّب صورة أصغر عند الحاجة."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."]]
    },
    "image-watermark": {
      how: ["اختر صورة واكتب نص العلامة المائية.", "اضبط الحجم والشفافية والزاوية واللون، ثم اختر موضع العلامة.", "طبّق العلامة المائية ونزّل الصورة بصيغة PNG."],
      who: "تفيد المصورين الذين يضعون علامات على الصور التجريبية، والبائعين الذين يحمون صور المنتجات، وكل من يضيف إشعار حقوق النشر قبل مشاركة صورة.",
      ex: "تظهر علامة مائية بحجم ٦٪ وشفافية ٦٠٪ في الزاوية السفلية اليمنى دون أن تغطي العنصر الأساسي في الصورة.",
      lim: "تحد العلامة المائية من النسخ العفوي لكنها لا تمنعه. ويكون الناتج دائمًا PNG، وقد يجعل ذلك الصور أكبر بكثير من ملف JPEG الأصلي.",
      faq: [["هل يمكن تكرار العلامة المائية على كامل الصورة؟","نعم. فعّل خيار «تكرار النص على الصورة» لتوزيع النص بالزاوية التي تختارها."],["هل يعتمد الحد الأقصى لحجم الصورة على جهازي؟","نعم. يعتمد الحجم العملي على الذاكرة المتاحة في جهازك والمتصفح. قد تستغرق الصور الكبيرة جدًا وقتًا أطول أو يتعذر معالجتها؛ جرّب صورة أصغر عند الحاجة."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."]]
    },
    "pdf-merge": {
      how: ["حدد ملفي PDF أو أكثر.", "استخدم الأسهم لضبط الترتيب وأزل الملفات التي لا تحتاج إليها.", "اضغط دمج ونزّل ملف PDF الناتج."],
      who: "تفيد كل من يريد جمع صفحات ممسوحة ضوئيًا أو فواتير أو عقود أو مستندات طلب في ملف واحد.",
      ex: "يؤدي دمج صفحة غلاف موقعة مع عقد من ٢٠ صفحة إلى إنشاء ملف PDF واحد يتكون من ٢١ صفحة.",
      lim: "لا يمكن قراءة ملفات PDF المشفرة أو المحمية بكلمة مرور. وقد لا تبقى حقول النماذج والإشارات المرجعية بعد الدمج. وتوجد حدود للملفات الكبيرة جدًا للحفاظ على استجابة المتصفح.",
      faq: [["هل تُرفع ملفات PDF إلى خادم؟","لا. محرك PDF مرفق بالموقع ويعمل داخل متصفحك."],["هل يوجد حد أقصى لحجم ملفات PDF؟","يعتمد الحد العملي على الذاكرة المتاحة في جهازك والمتصفح. قد تستغرق ملفات PDF الكبيرة وقتًا أطول أو تتجاوز الذاكرة المتاحة؛ تكون الملفات الأصغر أكثر موثوقية."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "pdf-extract-pages": {
      how: ["اختر ملف PDF وحدد وضع استخراج الصفحات أو تقسيم الملف.", "أدخل نطاقات مثل 1-3,7، أو حدد عدد الصفحات في كل جزء.", "نزّل الملف المستخرج أو كل جزء على حدة."],
      who: "تفيد من يحتاج إلى فصل فصل واحد من تقرير أو صفحة من ملف ممسوح ضوئيًا أو تقسيم ملف PDF كبير إلى ملفات أصغر لإرسالها بالبريد.",
      ex: "يؤدي إدخال 2-4,9 إلى الاحتفاظ بالصفحات ٢ و٣ و٤ و٩ بهذا الترتيب.",
      lim: "يبقى النص قابلًا للتحديد لأن الصفحات تُنسخ ولا تتحول إلى صور. تُرفض الملفات المشفرة، ولا ينشئ التقسيم أكثر من ٥٠ جزءًا في المرة الواحدة.",
      faq: [["هل يمكنني إعادة ترتيب الصفحات؟","تحافظ هذه الأداة على الترتيب الذي تحدده. لإعادة ترتيب الصفحات، استخرجها بالترتيب المطلوب أو ادمج الأجزاء لاحقًا."],["هل يوجد حد أقصى لحجم ملف PDF؟","يعتمد الحد العملي على الذاكرة المتاحة في جهازك والمتصفح. قد تستغرق ملفات PDF الكبيرة وقتًا أطول أو تتجاوز الذاكرة المتاحة؛ تكون الملفات الأصغر أكثر موثوقية."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."]]
    },
    "images-to-pdf": {
      how: ["حدد الصور بالترتيب الذي تريد ظهورها به.", "اختر حجم الصفحة والاتجاه والهوامش والجودة.", "اضغط إنشاء PDF ونزّل الملف."],
      who: "تفيد من يحول صور مستندات الهاتف إلى ملف PDF واحد، ومن يجمع ملف أعمال، ومن يرسل إيصالات ممسوحة ضوئيًا.",
      ex: "يمكن تحويل عشر صور هاتف لنموذج موقع إلى ملف PDF من عشر صفحات بحجم A4 وهوامش متساوية.",
      lim: "تتحول كل صورة إلى صفحة واحدة. يعاد ترميز الصور إلى JPEG إذا لم تكن بصيغة JPEG أو PNG، وقد يؤدي ذلك إلى تقليل وضوح النصوص الدقيقة. الحد الأقصى لكل ملف ٥٠ ميغابايت.",
      faq: [["هل ستتمدد الصور أو تتشوّه؟","لا. تُغيّر أبعاد الصور لتناسب الصفحة مع الحفاظ على نسبة العرض إلى الارتفاع."],["هل يعتمد الحد الأقصى لحجم الصورة على جهازي؟","تؤثر الذاكرة المتاحة في جهازك والمتصفح في المعالجة، لكن هذه الأداة تفرض أيضًا حدًا ثابتًا يبلغ 50 ميجابايت لكل صورة. عادةً ما تتم معالجة الصور الأصغر بسلاسة أكبر."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."]]
    },
    "compress-pdf-to-100kb": {
      how: ["اختر ملف PDF من جهازك.","أكد أنك تعرف أن صفحات الملف الناتج ستتحول إلى صور، ويمكنك اختيار تحويلها إلى تدرج رمادي.","اضغط زر ضغط PDF إلى 100 كيلوبايت، ثم نزّل النتيجة وافحص حجمها ووضوحها."],
      who: "مفيدة لمن يرفع الشهادات والنماذج والخطابات والمستندات الممسوحة ضوئيًا إلى بوابات تفرض حدًا صارمًا يبلغ 100 كيلوبايت.",
      ex: "يمكن لطالب محاولة تقليل شهادة ممسوحة ضوئيًا من صفحة واحدة إلى 100 كيلوبايت قبل إرفاقها بطلب إلكتروني.",
      lim: "تعيد طريقة الضغط القوي بناء كل صفحة كصورة JPEG، لذلك لن يبقى النص قابلًا للتحديد أو البحث، ولن تُحفظ الروابط وحقول النماذج. لا يمكن ضمان الوصول إلى 100 كيلوبايت لكل ملف؛ فقد تظل الملفات الطويلة أو كثيرة التفاصيل أكبر أو تصبح صعبة القراءة. الحد الأقصى 25 ميغابايت و20 صفحة، ولا تدعم الأداة ملفات PDF المحمية بكلمة مرور.",
      faq: [["هل يمكن ضغط كل ملفات PDF إلى أقل من 100 كيلوبايت؟","لا. تجرب الأداة أحجام صور ومستويات جودة مختلفة، لكن بعض الملفات الطويلة أو الغنية بالتفاصيل لا تصل إلى الحد مع بقاء النص واضحًا. تعرض الأداة أصغر حجم وصلت إليه."],["هل يبقى النص قابلًا للتحديد والبحث؟","لا. لتقليل الحجم كثيرًا، تتحول كل صفحة إلى صورة. احتفظ بالملف الأصلي إذا كنت تحتاج إلى نسخ النص أو البحث داخله."],["هل تُرفع ملفات PDF إلى خادم؟","لا. تتم معالجة الملف داخل متصفحك ولا يُرسل إلى أي خادم."],["هل يمكن ضغط ملف PDF متعدد الصفحات إلى 100 كيلوبايت؟","يمكنك المحاولة حتى 20 صفحة، لكن الحجم المستهدف يشمل الملف كاملًا. قد لا يصل المستند الطويل إلى الحد مع جودة قراءة مناسبة."],["ماذا أفعل إذا بقي الملف أكبر من 100 كيلوبايت؟","جرّب التدرج الرمادي، أو احذف الصفحات غير الضرورية بأداة استخراج صفحات PDF، أو استخدم هدف 200 كيلوبايت. افتح الملف الناتج وتأكد من وضوح التفاصيل المهمة."]]
    },
    "compress-pdf-to-200kb": {
      how: ["اختر ملف PDF من جهازك.","أكد أنك تعرف أن صفحات الملف الناتج ستتحول إلى صور، ويمكنك اختيار تحويلها إلى تدرج رمادي.","اضغط زر ضغط PDF إلى 200 كيلوبايت، ثم نزّل النتيجة وافحص حجمها ووضوحها."],
      who: "مفيدة للمتقدمين للوظائف والطلاب ولكل من يرسل شهادات أو كشوفًا أو نماذج ممسوحة ضوئيًا إلى بوابات تفرض حدًا يبلغ 200 كيلوبايت.",
      ex: "يمكن لمتقدم لوظيفة تقليل شهادة ممسوحة ضوئيًا من صفحتين باتجاه 200 كيلوبايت قبل رفعها إلى بوابة التوظيف.",
      lim: "تعيد طريقة الضغط القوي بناء كل صفحة كصورة JPEG، لذلك لن يبقى النص قابلًا للتحديد أو البحث، ولن تُحفظ الروابط وحقول النماذج. لا يمكن ضمان الوصول إلى 200 كيلوبايت لكل ملف؛ فقد تظل الملفات الطويلة أو كثيرة التفاصيل أكبر أو تصبح صعبة القراءة. الحد الأقصى 25 ميغابايت و20 صفحة، ولا تدعم الأداة ملفات PDF المحمية بكلمة مرور.",
      faq: [["هل يمكن ضغط كل ملفات PDF إلى أقل من 200 كيلوبايت؟","ليس دائمًا. تجرب الأداة أحجام صور ومستويات جودة مختلفة، لكن بعض الملفات الطويلة أو المليئة بالصور لا تصل إلى الحد مع وضوح مناسب."],["هل يمكنني نسخ النص من ملف PDF المضغوط؟","لا. تتحول كل صفحة إلى صورة لتقليل الحجم. احتفظ بالملف الأصلي إذا كنت تحتاج إلى نص قابل للبحث أو النسخ."],["هل تُرسل مستنداتي إلى Quicktoolls؟","لا. تتم معالجة الملف محليًا داخل متصفحك ولا يتم رفعه إلى Quicktoolls."],["هل يدعم هدف 200 كيلوبايت ملفات متعددة الصفحات؟","نعم، حتى 20 صفحة وحجم أصلي 25 ميغابايت. ينطبق الحد على ملف PDF كاملًا وليس على كل صفحة منفردة."],["ماذا أفعل إذا تجاوزت النتيجة 200 كيلوبايت؟","جرّب التدرج الرمادي أو احذف الصفحات التي لا تحتاج إليها أو استخدم حدًا أكبر. تأكد من وضوح النصوص والتوقيعات قبل إرسال الملف."]]
    },
    "compress-image-to-50kb": {
      how: ["اختر صورة JPG أو PNG أو WebP أو GIF أو BMP من جهازك.","تجرب الأداة خفض جودة JPEG أولًا، ثم تقلل أبعاد الصورة عند الحاجة فقط.","اضغط زر ضغط الصورة إلى 50 كيلوبايت، ثم نزّل ملف JPG وافحص حجمه ومظهره."],
      who: "مفيدة لتجهيز الصور الشخصية والصور الممسوحة ضوئيًا للطلبات الإلكترونية والمواقع والبوابات التي تشترط ألا يتجاوز حجم الصورة 50 كيلوبايت.",
      ex: "يمكنك قص صورة شخصية وتقليل جودة JPG حتى يصبح الملف الذي تنزله مناسبًا لحد رفع يبلغ 50 كيلوبايت.",
      lim: "الناتج صورة JPEG، لذلك تُستبدل المناطق الشفافة بخلفية بيضاء وقد تصبح الصورة أقل حدة من الأصل. قد تحتاج الصور كثيرة التفاصيل إلى قص أدق أو أبعاد أصغر للوصول إلى 50 كيلوبايت. تتم المعالجة داخل المتصفح ولا تُرفع الصورة.",
      faq: [["هل يمكن ضغط صورة PNG إلى 50 كيلوبايت؟","نعم. اختر صورة PNG، وستحوّلها الأداة إلى JPG وتقلل الجودة، ثم الأبعاد عند الحاجة، لمحاولة الوصول إلى 50 كيلوبايت."],["هل سيصبح حجم الصورة 50 كيلوبايت دائمًا؟","تحاول الأداة الوصول إلى 50 كيلوبايت أو أقل. قد لا تكفي الجودة والأبعاد المتاحة لبعض الصور المعقدة؛ عندها تعرض الأداة أصغر نتيجة وصلت إليها."],["هل تدعم الأداة الصور ذات الخلفية الشفافة؟","نعم، لكن صيغة JPG لا تدعم الشفافية. تتحول المناطق الشفافة إلى خلفية بيضاء في الصورة المنزّلة."],["هل تُرفع صوري إلى خادم؟","لا. تتم معالجة الصورة داخل متصفحك ولا تُرفع إلى Quicktoolls."],["كيف أحافظ على وضوح الصورة تحت 50 كيلوبايت؟","ابدأ بقص الجزء المهم من الصورة، وقلل تفاصيل الخلفية غير الضرورية، واستخدم أكبر أبعاد ممكنة تسمح بالوصول إلى الحجم المطلوب."]]
    },
    "lorem-ipsum-generator": {
      how: ["اختر إنشاء فقرات أو جمل أو كلمات وحدد العدد المطلوب.", "يمكنك اختياريًا إحاطة كل فقرة بوسوم <p>.", "انسخ النص أو نزّله."],
      who: "تفيد المصممين الذين يملؤون تخطيطًا تجريبيًا، والمطورين الذين يختبرون الخطوط، والكتّاب الذين يحتاجون إلى نص مؤقت قبل وصول المحتوى الحقيقي.",
      ex: "تكفي ثلاث فقرات من Lorem Ipsum لتقييم طول السطر والمسافات في قالب مدونة.",
      lim: "النص لاتيني تجريبي لا يحمل معنى. وهو ليس ترجمة ولا ينبغي نشره على أنه محتوى حقيقي.",
      faq: [["هل يمكنني الحصول على HTML؟","نعم. فعّل خيار «إحاطة الفقرات بوسوم <p>» قبل إنشاء النص."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "slug-generator": {
      how: ["اكتب عنوان الصفحة أو العبارة.", "اختر الفاصل وحدد حدًا أقصى اختياريًا للطول.", "انسخ slug واستخدمه في الرابط."],
      who: "تفيد المدونين ومستخدمي أنظمة إدارة المحتوى الذين ينشئون روابط واضحة، والمطورين الذين يبنون المسارات، ومتخصصي SEO الذين ينظفون الروابط الدائمة.",
      ex: "يتحول العنوان 10 Ways to Speed Up Your Website إلى 10-ways-to-speed-up-your-website.",
      lim: "تُنشئ الأداة slug من النص الذي تدخله، لكنها لا تستطيع التأكد من أن الاسم غير مستخدم مسبقًا في موقعك. تُحفظ أنظمة الكتابة غير اللاتينية ما لم تفعّل خيار ASCII فقط.",
      faq: [["هل ينبغي حذف الكلمات الشائعة؟","تكون الروابط القصيرة أسهل قراءة، لكن حذف الكلمات قد يجعل معنى الرابط ملتبسًا. جرّب النسختين واحتفظ بالأوضح."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "find-replace": {
      how: ["الصق النص الأصلي واكتب الجزء الذي تريد البحث عنه.", "أدخل النص البديل واختر خيارات حالة الأحرف أو الكلمة الكاملة أو التعبيرات النمطية.", "انسخ النتيجة أو طبّق التغييرات على النص الأصلي."],
      who: "تفيد الكتّاب الذين يستبدلون مصطلحًا في مقال، والمطورين الذين يعدّلون ملف إعدادات، وكل من يريد إصلاح خطأ مطبعي متكرر.",
      ex: "يؤدي استبدال colour بـ color في مستند مع تجاهل حالة الأحرف إلى إصلاح كل من Colour وcolour.",
      lim: "تستخدم التعبيرات النمطية صياغة JavaScript. وقد يكون النمط المعقد جدًا بطيئًا مع النصوص الكبيرة، لذا اجعل الأنماط بسيطة قدر الإمكان.",
      faq: [["هل يمكنني استخدام مجموعات الالتقاط؟","نعم. في وضع التعبيرات النمطية، تشير الرموز $1 و$2 وما يليها إلى مجموعات الالتقاط في النص البديل."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "markdown-preview": {
      how: ["اكتب Markdown أو الصقه في الجهة اليسرى.", "تتحدث المعاينة في الجهة اليمنى أثناء الكتابة.", "فعّل عرض HTML الناتج إذا أردت نسخ الشيفرة."],
      who: "تفيد المطورين الذين يكتبون README، والمدونين الذين يجهزون مقالات، والطلاب الذين ينظمون ملاحظاتهم باستخدام Markdown.",
      ex: "يظهر العنوان والقائمة النقطية وكتلة الشيفرة المحاطة بعلامات كما ستظهر على GitHub.",
      lim: "تدعم الأداة مجموعة عملية من Markdown. لا تُعرض الجداول والحواشي وقوائم المهام وHTML الخام؛ بل يظهر HTML الخام كنص حفاظًا على الأمان.",
      faq: [["هل تتم تنقية HTML؟","نعم. يُهرّب النص المصدر قبل التنسيق، وتُقيّد الروابط بالبروتوكولات http وhttps وmailto والروابط النسبية."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "word-frequency": {
      how: ["الصق النص الذي تريد تحليله.", "حدد أقل طول للكلمة وعدد النتائج المطلوب عرضها.", "يمكنك إخفاء الكلمات الشائعة أو تضمين العبارات المكونة من كلمتين."],
      who: "تفيد الكتّاب الذين يراجعون الكلمات المتكررة، ومتخصصي SEO الذين يراجعون توزيع الكلمات المفتاحية، والطلاب الذين يدرسون نصًا.",
      ex: "إذا استخدمت مقالة كلمة platform عدد ١٨ مرة في ١٠٠٠ كلمة، فقد يكون ذلك تكرارًا زائدًا.",
      lim: "تُطابق الكلمات باستخدام نمط يدعم Unicode وتحول إلى أحرف صغيرة؛ لذلك تُحسب Run وrun معًا. لا تُجرى عملية اشتقاق جذور الكلمات، لذا تبقى run وrunning منفصلتين.",
      faq: [["ما الذي يُحتسب كلمة؟","تُحتسب سلسلة من الأحرف أو الأرقام، ويمكن أن تتضمن فاصلة عليا أو واصلة."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "regex-tester": {
      how: ["اكتب النمط وحدد الأعلام المطلوبة.", "الصق النص الذي تريد اختباره.", "راجع المطابقات المظللة وجدول مجموعات الالتقاط."],
      who: "تفيد المطورين الذين يكتبون قواعد التحقق، والمحللين الذين يستخرجون بيانات من السجلات، وكل من يتعلم التعبيرات النمطية.",
      ex: "يطابق النمط (\\w+)@(\\w+\\.\\w+) عنوان بريد إلكتروني ويلتقط الجزء المحلي والنطاق كلًا على حدة.",
      lim: "تستخدم الأداة محرك التعبيرات النمطية في JavaScript، وهو يختلف عن PCRE وPython في بعض التركيبات. يتوقف البحث بعد ٢٠٠٠ نتيجة للحفاظ على سرعة الصفحة.",
      faq: [["لماذا يكون الخيار g مفعّلًا دائمًا؟","يحتاج المختبر إلى البحث العام لإبراز جميع التطابقات. ويظل نمطك يعمل بالطريقة نفسها."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "jwt-decoder": {
      how: ["الصق JWT مع بادئة Bearer أو بدونها.", "راجع الترويسة والحمولة بعد فك ترميزهما.", "افحص المطالبات المسجلة وتحقق مما إذا كانت صلاحية الرمز قد انتهت."],
      who: "تفيد المطورين الذين يصححون مشكلات المصادقة، ومهندسي الدعم الذين يقرؤون مطالبات الرمز، ومراجعي الأمن الذين يفحصون وقت انتهاء الصلاحية.",
      ex: "سيُرفض غالبًا لدى معظم واجهات API رمز انتهت قيمة exp فيه حتى لو كان توقيعه صحيحًا.",
      lim: "فك الترميز لا يعني التحقق من الصحة. لا تفحص هذه الأداة التوقيع أو الجهة المُصدرة أو الجمهور، ولا تستطيع تأكيد أن الرمز أصلي. لا تلصق رموز الإنتاج في أي موقع.",
      faq: [["هل يمكن للأداة التحقق من التوقيع؟","لا. يتطلب التحقق المفتاح العام للجهة المُصدرة أو السر، ولا ينبغي لصق الأسرار في صفحة ويب."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "html-entities": {
      how: ["الصق النص واضغط ترميز لتحويل المحارف إلى صيغة HTML الآمنة.", "أو الصق HTML يحتوي على كيانات واضغط فك الترميز.", "انسخ النتيجة إلى صفحتك أو قالبك."],
      who: "تفيد المطورين الذين يهربون مدخلات المستخدم، والكتّاب الذين يصلحون ظهور &amp; في نظام إدارة المحتوى، وكل من يحتاج إلى كتابة محرف خاص ككيان HTML.",
      ex: "يتحول 5 < 10 إلى 5 &lt; 10 ليظهر بشكل صحيح في HTML بدلًا من تفسيره على أنه وسم.",
      lim: "يفهم فك الترميز الكيانات المسماة الشائعة وجميع الكيانات الرقمية. أما الأسماء الأقل شيوعًا فتُترك كما هي بدلًا من تخمين معناها.",
      faq: [["هل يجعل الترميز النص آمنًا من هجمات XSS؟","يجعل النص آمنًا عند وضعه في سياق نص HTML. أما سمات HTML وJavaScript وعناوين URL فتحتاج إلى قواعد تهريب خاصة بكل سياق."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "timestamp-converter": {
      how: ["الصق طابعًا زمنيًا بنظام Unix بالثواني أو المللي ثانية، أو أدخل سلسلة تاريخ.", "تكتشف الأداة الصيغة وتعرض القيم المقابلة.", "اضغط استخدام الوقت الحالي لإدخال اللحظة الحالية."],
      who: "تفيد المطورين الذين يقرؤون استجابة API، وموظفي الدعم الذين يتحققون من وقت إنشاء سجل، وكل من يحول قيمة epoch يدويًا.",
      ex: "القيمة 1700000000 تمثل ١٤ نوفمبر ٢٠٢٣ عند ٢٢:١٣:٢٠ وفق UTC.",
      lim: "تُفسّر القيم الرقمية الملتبسة وفق حجمها: ١٠ أرقام للثواني و١٣ رقمًا للمللي ثانية. تأتي المناطق الزمنية من متصفحك، لذلك تعتمد القيم المحلية على إعدادات جهازك.",
      faq: [["ما الطابع الزمني Unix؟","هو عدد الثواني منذ 1 يناير 1970 عند الساعة 00:00 بالتوقيت العالمي UTC، مع تجاهل الثواني الكبيسة."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "url-parser": {
      how: ["الصق رابطًا كاملًا.", "راجع البروتوكول والمضيف والمسار والجزء اللاحق لعلامة #.", "افحص جدول معلمات الاستعلام وانسخه بصيغة JSON."],
      who: "تفيد المطورين الذين يصححون إعادة التوجيه، والمسوقين الذين يراجعون معلمات التتبع، وكل من يريد معرفة الوجهة الحقيقية للرابط.",
      ex: "يكشف رابط يحتوي على ?utm_source=newsletter&utm_campaign=launch قيمتي التتبع في الجدول.",
      lim: "تستخدم الأداة محلل الروابط في المتصفح، الذي يوحد بعض القيم مثل تحويل اسم المضيف إلى أحرف صغيرة. ولا تتبع عمليات إعادة التوجيه ولا تجلب محتوى الصفحة.",
      faq: [["ماذا يحدث إذا لم أكتب https://؟","تفترض الأداة استخدام https:// وتوضح لك أنها أضافته تلقائيًا."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "number-base-converter": {
      how: ["أدخل عددًا صحيحًا واختر أساسه.", "راجع القيمة بالنظام الثنائي والثماني والعشري والسادس عشري والأساس ٣٦.", "حدد أساسًا مخصصًا لعرض أي نظام من ٢ إلى ٣٦."],
      who: "تفيد المطورين الذين يعملون بأقنعة البتات، والطلاب الذين يتعلمون أنظمة العد، وكل من يفك قيمة بالنظام السادس عشري.",
      ex: "يمثل العدد ٢٥٥ القيمة 11111111 بالنظام الثنائي و377 بالنظام الثماني وFF بالنظام السادس عشري.",
      lim: "تتعامل الأداة مع الأعداد الصحيحة فقط. لا تدعم الكسور أو الأساسات السالبة. وتُعالج القيم الطويلة باستخدام BigInt حتى لا تضيع أي أرقام.",
      faq: [["لماذا يُعد الأساس 36 مفيدًا؟","يسمح بتمثيل أعداد كبيرة بسلاسل قصيرة من الأحرف والأرقام، وهو مفيد للمعرّفات القصيرة."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "qr-code-generator": {
      how: ["اختر نوع رمز QR: رابط موقع إلكتروني أو نص أو شبكة Wi-Fi أو بريد إلكتروني أو هاتف أو رسالة SMS أو بطاقة اتصال (vCard).","أدخل بيانات النوع المحدد. لشبكة Wi-Fi، اكتب اسم الشبكة (SSID) وكلمة المرور ونوع الحماية بدقة.","حدد حجم الصورة ومستوى تصحيح الأخطاء، واختر لونًا داكنًا للرمز وخلفية فاتحة لضمان وضوح المسح.","أنشئ الرمز ونزّله بصيغة PNG للاستخدام اليومي أو SVG للطباعة والتكبير، ثم اختبره بكاميرا الهاتف قبل مشاركته."],
      who: "مفيد لأصحاب المتاجر والمقاهي والمطاعم ومنظمي الفعاليات والمدارس، ولكل من يريد مشاركة رابط موقع أو قائمة طعام أو شبكة Wi-Fi أو نموذج تسجيل أو بيانات اتصال دون مطالبة الآخرين بكتابتها.",
      ex: "يمكن لمطعم إضافة رمز QR لرابط قائمة الطعام إلى النسخة المطبوعة كي يفتحها العملاء على الهاتف. ويمكنه إنشاء رمز آخر لشبكة Wi-Fi حتى يتصل الزوار دون كتابة كلمة المرور.",
      lim: "تنشئ هذه الأداة رموز QR ثابتة؛ تُخزَّن المعلومات داخل الرمز نفسه، لذلك لا يمكن تعديل الوجهة بعد التنزيل ولا تعرض الأداة إحصاءات المسح. يظل رمز الموقع مفيدًا ما دام الرابط الأصلي يعمل. المحتوى الطويل ينتج رمزًا أكثر كثافة وقد يصعب مسحه عند الطباعة بحجم صغير. استخدم لونًا داكنًا على خلفية فاتحة، واترك الهامش المحيط بالرمز واضحًا، واختبر الملف بالحجم النهائي. لا تضع كلمات مرور أو بيانات خاصة في رمز سيُعرض للعامة.",
      faq: [["كيف أنشئ رمز QR مجانيًا لموقع إلكتروني؟","اختر رابط موقع، وأدخل العنوان كاملًا، ثم أنشئ الرمز. نزّل PNG أو SVG وامسحه بكاميرا الهاتف للتأكد من فتح الصفحة الصحيحة."],["هل يمكن إنشاء رمز QR لشبكة Wi-Fi؟","نعم. اختر شبكة Wi-Fi وأدخل اسم الشبكة (SSID) وكلمة المرور ونوع الحماية. يمكن للضيوف مسح الرمز للاتصال دون كتابة البيانات."],["ما أنواع رموز QR التي يمكن إنشاؤها؟","يمكنك إنشاء رموز للروابط والنصوص وشبكات Wi-Fi والبريد الإلكتروني وأرقام الهواتف ورسائل SMS وبطاقات الاتصال (vCard)."],["هل أستطيع تخصيص رمز QR وتنزيله؟","نعم. اختر حجم الصورة ومستوى تصحيح الأخطاء ولون الرمز والخلفية. نزّل PNG للاستخدام المعتاد أو SVG للطباعة والتكبير."],["هل تنتهي صلاحية رموز QR أو تتبع عمليات المسح؟","الرمز ثابت ويحفظ البيانات داخله، لذلك لا تعطل هذه الأداة الرمز ولا تتبع عمليات المسح. لا يمكنك تغيير الوجهة بعد التنزيل، ويظل رابط الموقع يعمل ما دامت صفحته متاحة."]]
    },
    "bmi-calculator": {
      how: ["اختر الوحدات المترية أو الإمبراطورية.", "أدخل الطول والوزن.", "راجع مؤشر كتلة الجسم وتصنيف منظمة الصحة العالمية ونطاق الوزن الصحي لطولك."],
      who: "تفيد البالغين الذين يريدون رقمًا سريعًا للفحص الأولي، وكل من يريد معرفة نطاق الوزن الصحي المناسب لطوله.",
      ex: "يعطي طول ١٫٧٥ متر ووزن ٧٠ كيلوغرام مؤشر كتلة جسم يساوي ٢٢٫٩، وهو ضمن النطاق الصحي.",
      lim: "لا يميز مؤشر كتلة الجسم بين العضلات والدهون، ولا يصلح للأطفال أو أثناء الحمل أو لبعض المجموعات العرقية. وهو أداة فحص أولي وليس تشخيصًا.",
      faq: [["هل مؤشر كتلة الجسم دقيق للرياضيين؟","ليس دائمًا. فالعضلات أكثر كثافة من الدهون؛ لذلك قد يكون مؤشر الشخص ذي الكتلة العضلية المرتفعة عاليًا رغم انخفاض نسبة الدهون لديه."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "statistics-calculator": {
      how: ["الصق الأرقام مفصولة بفواصل أو مسافات أو أسطر جديدة.", "راجع المتوسط والوسيط والمنوال والمدى والربيعات.", "افحص القائمة المرتبة في الأسفل لاكتشاف الأخطاء المطبعية."],
      who: "تفيد الطلاب الذين يراجعون الواجبات، والمحللين الذين يلخصون مجموعة بيانات صغيرة، وكل من يقارن مجموعتين من القياسات.",
      ex: "للأرقام ١٢ و١٥ و١١ و١٩ و٢٤ و١٥ يكون المتوسط ١٦ والوسيط ١٥ والمنوال ١٥.",
      lim: "تتعامل الحاسبة مع الأرقام على أنها عينة افتراضيًا، وتعرض تباين العينة وتباين المجتمع. ولا تختبر الفرضيات ولا تتعامل مع البيانات الموزونة.",
      faq: [["أي نوع من الانحراف المعياري ينبغي أن أستخدم؟","استخدم انحراف العينة المعياري عندما تمثل أرقامك عينة من مجتمع أكبر، واستخدم انحراف المجتمع عندما تشمل بياناتك المجتمع كله."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "fraction-calculator": {
      how: ["أدخل البسط والمقام لكل كسر.", "اختر الجمع أو الطرح أو الضرب أو القسمة.", "راجع الكسر المبسط والعدد الكسري والقيمة العشرية."],
      who: "تفيد الطلاب الذين يراجعون مسائل الكسور، والطهاة الذين يغيرون مقادير الوصفات، وكل من يعمل بقياسات البوصة.",
      ex: "١/٢ + ١/٣ = ٥/٦، أي نحو ٠٫٨٣٣.",
      lim: "تقبل الأداة البسوط والمقامات الصحيحة فقط. تعمل الكسور السالبة، لكن يجب إدخال الأعداد الكسرية ككسور غير فعلية؛ فـ 1 1/2 تكتب 3/2.",
      faq: [["كيف تُبسّط النتيجة؟","يُقسم البسط والمقام على القاسم المشترك الأكبر؛ لذلك تتحول 6/8 إلى 3/4."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "random-number-generator": {
      how: ["حدد الحد الأدنى والحد الأقصى.", "اختر عدد القيم التي تحتاج إليها.", "فعّل القيم الفريدة إذا كنت تريد سحبًا دون تكرار، ثم ابدأ الإنشاء."],
      who: "تفيد المعلمين الذين يختارون طالبًا، ومنظمي السحوبات، والمطورين الذين ينشئون بيانات للاختبار.",
      ex: "يمكن لستة أرقام فريدة بين ١ و٤٩ أن تمثل سحبًا مشابهًا لسحب اليانصيب.",
      lim: "تأتي العشوائية من المولد التشفيري في المتصفح، لكن لا يمكن تدقيق أي سحب عبر الإنترنت من جهة مستقلة. استخدم إجراءً معتمدًا في السحوبات المنظمة والخاضعة للأنظمة.",
      faq: [["هل يمكنني إنشاء أعداد عشرية؟","لا. تنشئ الأداة أعدادًا صحيحة؛ استخدم الآلة الحاسبة العلمية للقيم العشرية."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "scientific-calculator": {
      how: ["اكتب تعبيرًا باستخدام الأرقام والعوامل والدوال.", "اضغط Enter أو احسب.", "راجع النتيجة أو اختر تعبيرًا سابقًا من السجل."],
      who: "تفيد الطلاب الذين يراجعون حساب المثلثات أو اللوغاريتمات، والمهندسين الذين يجرون حسابًا سريعًا، والمطورين الذين يختبرون معادلة.",
      ex: "يعطي التعبير sqrt(2) * sin(30) عند تفعيل الدرجات نتيجة تقارب 0.7071.",
      lim: "تستخدم الحاسبة أعداد الفاصلة العائمة مزدوجة الدقة؛ لذلك تفقد القيم الكبيرة جدًا أو الصغيرة جدًا بعض الدقة. تتجاوز المضروبّات التي تزيد على ١٧٠ الحد العددي. ويقبل المحلل وسيطًا واحدًا لكل دالة.",
      faq: [["هل تستخدم الأداة eval؟","لا. يقرأ محلّل صغير التعبير ويحسبه وفق قواعد صريحة، لذلك لا يمكن للنص الملصق تشغيل تعليمات برمجية."],["كيف تعمل النسب المئوية؟","تقسم علامة % في نهاية العدد على 100؛ لذلك تعني 50% القيمة 0.5."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."]]
    },
    "days-until": {
      how: ["اختر التاريخ المستهدف ويمكنك كتابة اسم المناسبة.", "راجع العد التنازلي المباشر بالأيام والساعات والدقائق والثواني.", "تحقق من إجمالي الأسابيع وأيام العمل أسفل النتيجة."],
      who: "تفيد كل من يعد الأيام المتبقية حتى إجازة أو موعد نهائي أو حفل زفاف أو إطلاق منتج.",
      ex: "الفترة من ٣٠ نوفمبر إلى ٢٥ ديسمبر تساوي ٢٥ يومًا أو ١٨ يوم عمل.",
      lim: "يعتمد العد التنازلي على ساعة جهازك؛ وتغيير وقت النظام يغيّر النتيجة. اللحظة المستهدفة هي منتصف الليل في بداية التاريخ المختار وفق منطقتك الزمنية المحلية.",
      faq: [["هل يشمل العدّ التنازلي اليوم؟","يقيس العدّ التنازلي الوقت المتبقي بدقة؛ لذلك يُحتسب من اليوم الوقت المتبقي حتى منتصف الليل فقط."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "business-days": {
      how: ["اختر تاريخ البداية والنهاية.", "حدد ما إذا كان ينبغي احتساب يوم النهاية.", "أضف الإجازات، كل تاريخ بصيغة YYYY-MM-DD في سطر، ثم راجع إجمالي أيام العمل."],
      who: "تفيد مديري المشاريع الذين يقدرون مدة التسليم، وفرق الموارد البشرية التي تحسب فترات الإشعار، والمستقلين الذين يخططون حول العطلات الرسمية.",
      ex: "من ١ إلى ٣١ ديسمبر ٢٠٢٦، وبعد استبعاد عطلات نهاية الأسبوع وإجازتين، يتبقى ٢١ يوم عمل.",
      lim: "تفترض الحاسبة أسبوع عمل من الاثنين إلى الجمعة. ولا تعرف العطلات الرسمية في بلدك، لذلك يجب إضافتها بنفسك.",
      faq: [["هل تُستبعد العطلات الواقعة في عطلة نهاية الأسبوع مرتين؟","لا. تُستبعد العطلات التي تصادف عطلة نهاية الأسبوع ضمن أيام نهاية الأسبوع أصلًا، ولا تُحتسب مرتين."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "gradient-generator": {
      how: ["اختر تدرجًا خطيًا أو شعاعيًا أو مخروطيًا.", "اضبط الزاوية ونقاط توقف الألوان.", "انسخ قاعدة الخلفية التي تم إنشاؤها."],
      who: "تفيد مصممي الويب الذين ينشئون قسمًا رئيسيًا، والمطورين الذين يختبرون سمة تصميم، وكل من يحتاج إلى تدرج دون فتح برنامج تصميم.",
      ex: "تنشئ القاعدة linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%) خلفية قطرية تنتقل من النيلي إلى السماوي.",
      lim: "تنشئ الأداة تدرجات CSS القياسية. قد لا تدعم المتصفحات القديمة التدرجات المخروطية، وقد تظهر نطاقات لونية في التدرجات الغنية بالألوان على الشاشات ذات ٨ بت.",
      faq: [["هل يمكنني إضافة ألوان أخرى؟","نعم، يمكنك إضافة ما يصل إلى خمس نقاط لونية. اسحب منزلق الموضع للتحكم في مكان ظهور كل لون."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "box-shadow-generator": {
      how: ["حرّك أشرطة الإزاحة والتمويه والانتشار والشفافية.", "اختر لونًا وفعّل خيار الظل الداخلي إذا احتجت إليه.", "انسخ قاعدة box-shadow النهائية."],
      who: "تفيد مطوري الواجهة الأمامية الذين يطابقون تصميمًا، والمصممين الذين يختبرون العمق البصري، وكل من يتعلم طريقة عمل ظلال CSS.",
      ex: "تنتج القاعدة 0 18px 35px -8px rgba(30, 27, 75, 0.25) ظلًا ناعمًا للبطاقة دون حافة حادة.",
      lim: "تنشئ الأداة طبقة ظل واحدة. قد تحتاج التصاميم المعقدة إلى عدة ظلال مفصولة بفواصل، ويمكنك دمجها يدويًا.",
      faq: [["ما وظيفة قيمة الانتشار Spread؟","توسّع الظل أو تقلّصه قبل تطبيق التمويه. وتُبقي القيمة السالبة الظل أقرب إلى العنصر."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "image-filters": {
      how: ["اختر صورة.", "اضبط السطوع والتباين والتشبع والتمويه وبقية أشرطة التحكم.", "نزّل صورة PNG بعد تطبيق الفلاتر أو انسخ قاعدة CSS filter."],
      who: "تفيد كل من يريد تعديل صورة بسرعة، والمطورين الذين يختبرون فلاتر CSS، والبائعين الذين يحسنون إضاءة صور المنتجات.",
      ex: "تمنح القيم brightness(110%) contrast(105%) saturate(120%) الصورة حيوية إضافية دون الحاجة إلى برنامج تحرير.",
      lim: "تستخدم الأداة واجهة canvas filter المدعومة في الإصدارات الحديثة من Chrome وEdge وFirefox وSafari. وقد تستغرق إعادة رسم الصور الكبيرة جدًا وقتًا أطول.",
      faq: [["هل تغيّر الأداة الملف الأصلي؟","لا. تتم قراءة الملف الأصلي فقط، ويكون التنزيل صورة PNG جديدة."],["هل يؤثر حجم الصورة في المعالجة؟","نعم. يعتمد حجم الصورة العملي على الذاكرة المتاحة في جهازك والمتصفح. قد تستغرق الصور الكبيرة جدًا وقتًا أطول لإعادة الرسم أو تتجاوز الذاكرة المتاحة."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."]]
    },
    "image-to-base64": {
      how: ["اختر صورة للحصول على عنوان data URI الخاص بها.", "انسخ العنوان أو المقاطع الجاهزة بصيغتي CSS وHTML.", "الصق data URI في اللوحة الثانية لمعاينته وحفظه كصورة."],
      who: "تفيد المطورين الذين يضمّنون أيقونة صغيرة في CSS، ومطوري البريد الإلكتروني الذين يضعون شعارًا داخل الرسالة، وكل من يفك عنوان data URI من ملف أنماط.",
      ex: "تتحول أيقونة بحجم ٢ كيلوبايت إلى data URI يمكن وضعه مباشرة داخل قاعدة background-image.",
      lim: "يزيد Base64 الحجم بنحو ٣٣٪ مقارنة بالملف الثنائي ولا يمكن تخزينه مؤقتًا بشكل مستقل؛ لذلك يناسب الأيقونات الصغيرة وليس الصور الفوتوغرافية. الحد الأقصى للمدخل ١٠ ميغابايت.",
      faq: [["متى أستخدم URI للبيانات؟","استخدمه للموارد الصغيرة التي نادرًا ما تتغير، مثل الأيقونات أو شعار داخل رسالة بريد إلكتروني. أما الملفات الكبيرة فالأفضل تقديمها كملفات مستقلة."],["هل يوجد حد أقصى لحجم الصورة؟","تؤثر الذاكرة المتاحة في جهازك والمتصفح في المعالجة، لكن هذه الأداة تفرض أيضًا حدًا ثابتًا لحجم الإدخال يبلغ 10 ميجابايت. ويكون ناتج Base64 أكبر بنحو 33٪ من البيانات الثنائية الأصلية."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."]]
    },
    "pdf-rotate": {
      how: ["اختر ملف PDF.", "اترك حقل الصفحات فارغًا لتدوير كل الصفحات، أو اكتب نطاقات مثل 1-3,7.", "اختر زاوية الدوران ونزّل ملف PDF المصحح."],
      who: "تفيد كل من يريد إصلاح مسح ضوئي جانبي، أو تجهيز مستند للطباعة، أو رقمنة نماذج ورقية في المكتب.",
      ex: "يمكن تصحيح مسح ضوئي حُفظ رأسًا على عقب بتدوير جميع الصفحات ١٨٠ درجة.",
      lim: "تدوّر الأداة طريقة عرض الصفحة بدلًا من محتوى المستند نفسه، كما تتوقع برامج قراءة PDF. وتُرفض الملفات المشفرة.",
      faq: [["هل يمكنني تدوير صفحة واحدة فقط؟","نعم. أدخل رقم الصفحة في حقل الصفحات، مثل 4."],["هل يوجد حد أقصى لحجم ملف PDF؟","يعتمد الحد العملي على الذاكرة المتاحة في جهازك والمتصفح. قد تستغرق ملفات PDF الكبيرة وقتًا أطول أو تتجاوز الذاكرة المتاحة؛ تكون الملفات الأصغر أكثر موثوقية."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."]]
    },
    "password-strength": {
      how: ["اكتب كلمة المرور أو الصقها.", "راجع تقدير العشوائية ووقت تخمينها والتصنيف.", "استخدم قائمة النصائح لتحسينها، ثم أنشئ كلمة أقوى إذا لزم الأمر."],
      who: "تفيد كل من يريد التحقق من كفاية كلمة مرور موجودة، والفرق التي تراجع إرشادات كلمات المرور.",
      ex: "تصنّف كلمة مرور من ١٦ محرفًا تجمع الأحرف الكبيرة والصغيرة والأرقام والرموز على أنها قوية جدًا، بينما تُكتشف كلمة password123 مباشرة على أنها ضعيفة.",
      lim: "العشوائية تقدير يعتمد على الطول وتنوع المحارف، وليست محاكاة لهجوم حقيقي. وقد تبدو كلمة المرور قوية لكنها تظل ضعيفة إذا أُعيد استخدامها أو تسربت.",
      faq: [["هل تُرسل كلمة مروري إلى أي جهة؟","لا. يجري فحص قوة كلمة المرور باستخدام JavaScript داخل علامة التبويب الحالية."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."],["هل تُحفظ النتائج التي تنشئها تلقائيًا؟","لا تفترض أنها محفوظة. انسخ أو صدّر ما تحتاج إليه، واحفظ كلمات المرور في مدير كلمات مرور موثوق بدلًا من تخزينها كنص عادي."]]
    },
    "random-picker": {
      how: ["الصق اسمًا أو عنصرًا واحدًا في كل سطر.", "اختر عدد العناصر المطلوب سحبها واضغط الزر.", "احذف الفائزين تلقائيًا إذا أردت إجراء سحب جديد دون تكرارهم."],
      who: "تفيد المعلمين الذين يختارون الطلاب، والفرق التي تنظم هدايا، والعائلات التي تقرر مكان تناول الطعام.",
      ex: "يؤدي اختيار فائزين من قائمة تضم ٥٠ اسمًا إلى حذفهما من القائمة حتى لا يتكررا في السحب التالي.",
      lim: "السحب عشوائي لكنه غير قابل للتدقيق المستقل. في السحوبات العامة أو الخاضعة للأنظمة، احتفظ بالقائمة واستخدم إجراءً شفافًا.",
      faq: [["هل يمكنني رمي النرد هنا؟","نعم. يدعم قسم النرد الأنواع من d4 إلى d20، كما يتضمن خيار رمي العملة أدناه."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    },
    "text-to-speech": {
      how: ["الصق النص الذي تريد سماعه.", "اختر صوتًا واضبط السرعة ودرجة الصوت.", "اضغط تحدث، ثم استخدم إيقاف مؤقت أو استئناف أو إيقاف حسب الحاجة."],
      who: "تفيد من يراجع النصوص بالاستماع، ومن يفضل الاستماع على القراءة، والمطورين الذين يختبرون إخراج الصوت.",
      ex: "تستغرق قراءة مقال من ٥٠٠ كلمة بسرعة ١٫٢ ضعف نحو ثلاث دقائق.",
      lim: "تأتي الأصوات من نظام التشغيل والمتصفح؛ ويختلف توفرها وقد تتطلب بعض الأصوات اتصالًا بالشبكة من المتصفح نفسه. يقتصر طول النص على ٢٠٬٠٠٠ محرف.",
      faq: [["لماذا لا يظهر لي سوى صوت واحد؟","تحمّل بعض المتصفحات الأصوات بشكل غير متزامن أو تعرض صوت النظام الافتراضي فقط. ثبّت أصواتًا إضافية من إعدادات نظام التشغيل."],["هل استخدام هذه الأداة مجاني؟","نعم، يمكنك استخدامها مجانًا دون إنشاء حساب أو الاشتراك في خطة مدفوعة."],["هل تُرفع بياناتي أو ملفاتي إلى خادم؟","لا. تُنفّذ الأداة المعالجة داخل متصفحك ولا ترسل مدخلاتك إلى خوادم Quicktoolls."],["هل تعمل على الهاتف؟","نعم، يمكنك فتح الصفحة في متصفح حديث على الهاتف أو الجهاز اللوحي أو الكمبيوتر. وقد تعتمد سرعة معالجة الملفات الكبيرة على إمكانيات الجهاز."],["هل أحتاج إلى تثبيت برنامج؟","لا. افتح الصفحة في متصفح حديث مع تفعيل JavaScript؛ لا يلزم تثبيت تطبيق منفصل."]]
    }
  }
};
