# CajaChica - Demo móvil

Demo web móvil funcional de CajaChica para una exposición de 45 a 60 segundos. Replica el flujo principal de solicitud de gasto con datos de demostración y persistencia local en el navegador.

## Stack

- React 19 + TypeScript
- Vite
- React Router
- CSS plano

## Comandos exactos

Instalar dependencias:

```bash
npm install
```

Levantar la app en desarrollo (expone la red local):

```bash
npm run dev
```

Compilar para producción:

```bash
npm run build
```

Ejecutar lint:

```bash
npm run lint
```

Vista previa de producción:

```bash
npm run preview
```

## Abrir desde un celular en la misma red

1. Ejecuta `npm run dev`.
2. Asegúrate de que tu computador y tu celular estén conectados a la misma red Wi-Fi.
3. En la terminal, Vite mostrará una URL local y una URL de red, por ejemplo `http://192.168.x.x:5173/`.
4. Abre esa URL de red desde el navegador del celular.
5. Si no carga, revisa que el firewall de Windows permita conexiones entrantes para Node.js en redes privadas.

## Recorrido sugerido (45 a 60 segundos)

1. **Inicio (5s):** Muestra el encabezado CajaChica, el saludo "Hola, Irving", el saldo `S/ 450.00`, los gastos `S/ 150.00` y las solicitudes recientes.
2. **Nueva solicitud (8s):** Toca "Solicitar" en la barra inferior. Completa Categoría, Monto, Descripción / Motivo y adjunta un sustento.
3. **Error y corrección (12s):** Presiona "Enviar Solicitud" con campos vacíos para mostrar los errores junto a cada campo. Corrige los datos ingresados, manteniendo la información ya escrita.
4. **Envío exitoso (10s):** Envía el formulario válido. Se muestra el botón deshabilitado con "Enviando…" y luego la confirmación con el importe real.
5. **Mis solicitudes (12s):** Toca "Ver Mis Solicitud". La nueva solicitud aparece primero con estado "Pendiente", agrupada por día. Prueba los filtros de Todos, Categoría, Estado y Fecha.
6. **Persistencia (5s):** Recarga la página y verifica que la solicitud creada se mantiene en el mismo navegador.

## Notas

- Los datos son de demostración y se guardan en `localStorage` del navegador.
- Para la demo, el sustento conserva solo el nombre del archivo; no se almacena el archivo completo en `localStorage`.
- Las referencias visuales están en `referencias/`. Este entorno no pudo renderizar imágenes del modelo para cotejo visual píxel a píxel; los detalles no verificables contra Figma se aproximaron siguiendo las descripciones del prompt y las capturas disponibles en el repositorio.
