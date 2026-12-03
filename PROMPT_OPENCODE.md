# Prompt para OpenCode · CajaChica móvil

Implementa la demo web móvil funcional de CajaChica para una exposición de 45 a 60 segundos. La prioridad es reproducir el diseño de mi equipo en Figma y completar el recorrido de una solicitud de gasto.

## Fuentes y proyecto

- Figma: https://www.figma.com/design/aT4yVukr8aQtqSVnomQzyI/H.Prototipo?node-id=0-1
- Repositorio de trabajo candidato: https://github.com/angelgarcia06-maker/H.Prototipado. Inspecciona el directorio actual, el remoto y las instrucciones del repositorio. Si estás en ese proyecto, aprovecha su stack y estructura. Si el directorio está vacío, usa React, TypeScript y Vite. Conserva el trabajo existente y entrega cambios locales para revisión.
- Lee las seis imágenes de `referencias/` antes de editar. Son capturas recortadas de los frames. Algunos bordes inferiores incluyen una pequeña superposición del editor. Omítela en la implementación. Las imágenes son referencias visuales, mientras que el frame original mide 390 × 844 px. Obtén medidas y estilos exactos del Figma si tienes acceso. Declara los detalles que queden aproximados.
- Implementa componentes HTML interactivos y CSS, con etiquetas accesibles. Usa el logo e iconos del proyecto cuando estén disponibles y conserva el estilo visual de Figma.

| Archivo | Qué reproducir |
| --- | --- |
| 01-inicio.png | Encabezado CajaChica, campana y avatar IS. Saludo «Hola, Irving». Saldo S/ 450.00, gastos S/ 150.00 y solicitudes recientes con estados de color. |
| 02-nueva-solicitud.png | Tarjeta blanca con Categoría, Monto en soles, Descripción / Motivo, Foto / Sustento y botón azul «Enviar Solicitud». |
| 03-error.png | Bordes rojos y mensajes junto a los campos. El frame marca también Foto / Sustento como obligatorio. |
| 04-enviando.png | Mismo formulario, con botón deshabilitado y texto «Enviando…». |
| 05-confirmar.png | Hoja inferior blanca sobre fondo atenuado, icono de éxito, importe real de la solicitud y botón «Ver Mis Solicitud» según la referencia. |
| 06-mis-solicitudes.png | Historial con filtros Todos, Categoría, Estado y Fecha, agrupación por día, tarjetas y etiquetas de estado. |

## Diseño y recorrido

- Replica tipografía, márgenes, radios, bordes, colores, iconos y jerarquía. Usa un encabezado y una barra inferior compartidos con Inicio, Solicitar y Mis Solicitudes, iconos, destino activo y espacio para el área segura. En escritorio centra la vista móvil. Comprueba 390 × 844 y 360 px de ancho sin desplazamiento horizontal. Permite que el formulario se desplace si los errores requieren más espacio.
- Inicio muestra las tarjetas y datos de ejemplo de Figma. Conecta Solicitar, Mis Solicitudes y Todos mis gastos. Si hay referencias suficientes, Perfil y Notificaciones pueden quedar como destinos secundarios después de verificar el flujo principal.
- Nueva solicitud acepta categoría, monto positivo con hasta dos decimales, motivo y sustento. Considera el sustento obligatorio porque ErrorForm lo valida así. Permite seleccionar una imagen o PDF y quitar el archivo. Con datos inválidos, conserva lo ingresado, muestra los errores junto a cada campo y lleva el foco al primero. Permite corregir y reenviar.
- Con datos válidos, muestra «Enviando…» brevemente y bloquea duplicados. Guarda una sola solicitud y abre la confirmación con el monto ingresado. Si falla el guardado, conserva el formulario y habilita el reintento. El estado de envío siempre debe terminar en confirmación o error recuperable.
- «Ver Mis Solicitud» abre el historial. La nueva solicitud aparece primero, como Pendiente, y se refleja en Inicio. Conecta los filtros del historial a los datos mostrados. Persiste las solicitudes en el mismo navegador tras recargar. Si solo conservas el nombre del sustento para la demo, explícalo en el README.
- Usa datos de demostración y almacenamiento local. Termina el flujo de usuario antes de añadir funciones administrativas. El alcance actual es la demo móvil y su ejecución local.

## Verificación y entrega

1. Implementa los archivos y ejecuta el build y las comprobaciones disponibles de tipos y lint. Corrige los errores de tu implementación.
2. Compara las seis vistas con las imágenes. Ajusta primero las diferencias visibles en Inicio, Nueva solicitud y Mis solicitudes. Verifica que el teclado móvil y la barra inferior permitan completar el formulario.
3. Prueba Inicio → Solicitar → envío vacío → corrección → envío válido → Enviando → Confirmación → Mis solicitudes. Verifica el sustento, el importe, el estado Pendiente, la persistencia tras recargar, los filtros y que un doble toque no duplique el envío.
4. Deja un README con comandos exactos para levantar la app, cómo abrirla desde un celular en la misma red y un recorrido de 45 a 60 segundos que muestre corrección de errores y envío exitoso.
5. Entrega un resumen de pantallas, pruebas realizadas, URL local si arrancaste la app y diferencias visuales que quedaron pendientes de cotejo.
