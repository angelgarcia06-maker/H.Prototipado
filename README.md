# CajaChica - Prototipo web móvil

Prototipo web móvil de CajaChica continuado sobre la base existente en `H.Prototipado`. Implementa los flujos de colaborador y administrador con datos de demostración compartidos en el mismo navegador, persistencia local y protección de rutas por rol.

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
2. Conecta tu computador y tu celular a la misma red Wi-Fi.
3. En la terminal, Vite mostrará una URL de red, por ejemplo `http://192.168.x.x:5173/`.
4. Abre esa URL desde el navegador del celular.
5. Si no carga, revisa que el firewall de Windows permita conexiones entrantes para Node.js en redes privadas.

## Cuentas de demostración

| Rol | Correo | Contraseña | Inicio |
| --- | --- | --- | --- |
| Colaborador | `colaborador@cajachica.pe` | `colab123` | `/` |
| Administrador | `admin@cajachica.pe` | `admin123` | `/admin` |

El registro público crea únicamente cuentas con rol **colaborador**. No existe una ruta ni campo para asignarse rol administrador desde el registro.

## Rutas implementadas

### Públicas

| Ruta | Pantalla | Descripción |
| --- | --- | --- |
| `/login` | Login | Inicio de sesión con validación y redirección por rol. |
| `/registro` | Registro | Registro de colaborador. Confirma solo si el guardado local se completó. |

### Colaborador (protegidas)

| Ruta | Pantalla | Descripción |
| --- | --- | --- |
| `/` | Inicio | Saludo, saldo, gastos y solicitudes recientes. |
| `/solicitar` | Nueva Solicitud | Formulario con validación, error, envío, confirmación y reintento recuperable. |
| `/mis-solicitudes` | Mis Solicitudes | Historial con filtros, estados actualizados y motivo de rechazo. |
| `/notificaciones` | Notificaciones | Notificaciones del colaborador, lectura individual/todas. |
| `/perfil` | Perfil | Datos del usuario y cierre de sesión. |

### Administrador (protegidas)

| Ruta | Pantalla | Descripción |
| --- | --- | --- |
| `/admin` | Inicio | Resumen de pendientes, total aprobado y solicitudes recientes. |
| `/admin/aprobaciones` | Aprobaciones | Listado de solicitudes con filtro por estado. |
| `/admin/aprobaciones/:id` | Detalle de solicitud | Detalle completo, aprobar o rechazar si está pendiente. |
| `/admin/aprobaciones/:id/rechazo` | Rechazo con motivo | Formulario dedicado de rechazo; exige motivo. |
| `/admin/cajas` | Cajas | Listado y formulario de creación/edición con confirmación. |
| `/admin/gestion` | Gestión | Listado y formulario de categorías/áreas con confirmación. |
| `/admin/notificaciones` | Notificaciones | Notificaciones del administrador. |
| `/admin/perfil` | Perfil | Datos del usuario y cierre de sesión. |

## Flujo funcional conservado

- El formulario de Nueva Solicitud conserva estados de error, envío y confirmación.
- Con datos inválidos se conserva lo ingresado, se muestran errores junto a cada campo y se enfoca el primero.
- El envío válido bloquea duplicados, muestra "Enviando…", guarda la solicitud y abre confirmación con el importe real.
- Si falla el guardado, se muestra error recuperable y se habilita reintento.
- "Ver Mis Solicitud" abre el historial; la solicitud aparece primero como Pendiente y se refleja en Inicio.
- El administrador puede aprobar o rechazar una solicitud pendiente. El rechazo exige motivo.
- La decisión se refleja en el historial del colaborador (incluido motivo de rechazo) y en el listado del administrador.

## Datos y persistencia

- Estado de demostración compartido entre roles en el mismo navegador.
- Se persisten en `localStorage` (`cajachica_app_v2`): sesión, usuarios registrados, solicitudes, decisiones, notificaciones, cajas y gestión.
- Para la demo, el sustento conserva solo el nombre del archivo; no se almacena el archivo completo en `localStorage`.
- Las solicitudes semilla incluyen una aprobada, una pendiente y una rechazada para facilitar la revisión.

## Notas de diseño y referencias

- Se priorizó la fidelidad visual siguiendo el sistema existente del proyecto y las capturas en `referencias/`.
- Este entorno no pudo extraer programáticamente los frames del enlace de Figma (la página es JS-heavy y no hay acceso MCP/Figma disponible) y el modelo actual no puede inspeccionar visualmente los PNG de `referencias/`. Por ello, las vistas nuevas/ajustadas se implementaron con aproximación razonada basada en el estilo existente y en los requisitos del encargo.
- Cajas y Gestión se implementaron como módulos administrativos con formularios y confirmaciones: **Cajas** para administrar cajas chicas (nombre, responsable, saldo, estado) y **Gestión** para administrar categorías/áreas. Sus funciones se infieren porque los frames de Figma no fueron accesibles en este entorno; deben cotejarse con Figma.
- Se verificó el layout móvil en 390 × 844 y se añadió ajuste para 360 px de ancho sin desplazamiento horizontal.

## Prueba de punta a punta recomendada

1. Entrar como colaborador (`colaborador@cajachica.pe` / `colab123`).
2. Ir a **Solicitar**, enviar vacío para ver errores, corregir y adjuntar sustento.
3. Enviar solicitud válida, confirmar "Enviando…" y ver confirmación con importe.
4. Ir a **Mis Solicitudes** y verificar que aparece como Pendiente.
5. Cerrar sesión, entrar como administrador (`admin@cajachica.pe` / `admin123`).
6. Abrir **Aprobaciones**, entrar al detalle y aprobar o rechazar la solicitud (probar ambas decisiones en ejecuciones distintas).
7. Volver al colaborador y verificar estado actualizado; si fue rechazada, verificar motivo.
8. Recargar la página y confirmar persistencia.
9. Probar acceso directo a rutas del otro rol (ej. colaborador en `/admin`) y verificar redirección.

## Verificación realizada

- `npm run build`: OK.
- `npm run lint`: OK.
- Revisión de rutas protegidas por rol en el router.
- Revisión del flujo de formulario: validación, foco en primer error, estado Enviando, confirmación, reintento recuperable.
- Revisión de persistencia en `localStorage` para estado compartido.
