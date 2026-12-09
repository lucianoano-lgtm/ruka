# Auditoría de UI y UX · Ruka (prototipo de alta fidelidad)

- **Fecha:** 9 dic 2026
- **Código auditado:** `lucianoano-lgtm/ruka-` (commit `f2770ee`, «first commit»). Solo lectura: no se cambió código.
- **Cómo se probó:** `npm run build` + `next start -p 3100`. Recorrido con Playwright (Chromium) por las **50 rutas** de `src/app/**/page.tsx` en **390×844, 360×740 y 1280×800**, con flujos reales: registro → plan → QR → miembros → inicio, completar tarea, nueva tarea, gastos (prorrateo, publicar, borrador, liquidar, comprobante, confirmar), despensa (restar a 0, lista, comprar, añadir, eliminar) y ajustes completo. El perfil de prueba es **«Lucía Pérez»**, para ver qué pasa cuando no eres Sofía.
- **Capturas:** `docs/capturas/auditoria/` (97 archivos). `390_<ruta>.png`: una por ruta. `flujo_NN_*.png`: pasos de los flujos. `360_*` y `1280_*`: comparación entre tamaños.
- **Severidad:** **crítica**: rompe la ilusión de app real o da datos falsos. **Alta**: confunde o bloquea una tarea frecuente. **Media**: fricción o inconsistencia visible. **Baja**: pulido.

---

## 1. Resumen ejecutivo

1. La base visual es correcta: paleta cálida, Inter y tokens declarados. Pero la app se arma con un solo patrón, título más pila de `InfoCard` (89 usos), y en la práctica toda pantalla se ve igual: no hay jerarquía, ni listas, ni hojas, ni estados.
2. **La navbar no queda fija.** Queda debajo del contenido en 6 de 39 pantallas con navbar a 390 px (las 4 pestañas raíz entre ellas) y en 15 de 39 a 360 px. La causa es `sticky` dentro de un contenedor con `overflow-hidden`.
3. **El usuario actual no es coherente.** Si te registras como Lucía, la app sigue hablando de «Carlos → Sofía», «las cuentas entre Sofía y Carlos» y «Sofía $22.500»; además Lucía hereda el RUT y la cuenta bancaria de Sofía.
4. **Gastos mezcla roles.** La misma persona es acreedora («A recibir por Lucía») y deudora («Liquida tu deuda», «Ya transferí»). Si pagó Carlos, la deuda **de Carlos** sube. Después de saldar, aparece «Saldo al día · $18.000 CLP».
5. **El plan elegido no se respeta.** Eliges Dúo y te dicen «Quedan 3 cupos en Plan Hogar» y «Plan Hogar activo, 3 de 5». En Integrantes sale «3 de 5 cupos · Quedan 3»: la resta está mal.
6. **17 de las 50 rutas son pantallas de «listo»** (por ejemplo «Cambios guardados» o «Producto añadido») que deberían ser toasts o sheets. Eso duplica la profundidad de cada flujo.
7. Inicio mezcla tus tareas con las del hogar, y se puede marcar como hecha **la tarea de otra persona** con un toque, sin confirmar.
8. Ajustes es un formulario de perfil y banco con 6 botones arriba. No hay avatar, ni perfil, ni apariencia o accesibilidad. «Suscripción» está escondida dentro de Integrantes.
9. **Accesibilidad.** El naranjo como texto da 2,7:1, los bordes de campo 1,27:1, y el foco de los inputs es solo un cambio de color de borde (2,7:1). Volver mide 16 px de alto y los toques van de 32 a 44 px. No hay `prefers-reduced-motion`, ni `aria-current`, ni roles de radio o switch.
10. Faltan los fundamentos de una app real: splash u onboarding, favicon (404), ícono o manifest, tema oscuro y estado de carga (hoy la pantalla queda en blanco al hidratar). Además, «Cerrar sesión» no cierra nada.

### Top 10 de prioridades

| # | Qué | IDs | Sev. |
|---|---|---|---|
| 1 | Shell único con navbar `fixed` + safe area, el contenido con `padding-bottom` y la navbar fuera de cada página | UX-SHL-01, 02 | Crítica |
| 2 | Un «usuario actual» real en el store: nombres, banco y textos derivados de `members`/`currentUserId`, sin «Sofía» ni «Carlos» escritos en el código | UX-ACC-05, UX-GAS-01, UX-AJU-04 | Crítica |
| 3 | Modelo de saldos por persona: quién debe a quién, con «Te deben» y «Debes» separados | UX-GAS-02, 03, 04 | Crítica |
| 4 | Plan → cupos → textos derivados de `selectedPlan` y `members.length`, y plan sugerido según cuántos son | UX-ACC-02, 03, UX-AJU-05 | Alta |
| 5 | Inicio: «Lo tuyo hoy» arriba, «En el hogar» abajo, tira semanal o calendario, y confirmar o deshacer al marcar tareas ajenas | UX-INI-01, 02, 03 | Alta |
| 6 | Reemplazar las 17 pantallas de confirmación por toast con «Deshacer», bottom sheet o diálogo | UX-SHL-05 | Alta |
| 7 | Nueva arquitectura: pestaña Tareas, avatar → «Tú» (perfil, apariencia y accesibilidad) y página «Hogar» (integrantes, plan, reglas) | §2 | Alta |
| 8 | Tokens accesibles: `brand-text`, `border-control`, `focus-ring`, pares de estado, toques de 48 px y roles ARIA | §7, UX-A11Y-* | Alta |
| 9 | Guía de tono, quitando el lenguaje de prototipo de la UI («Demostración», «Datos ficticios», «Revisar como Sofía») | §6 | Media |
| 10 | Splash + onboarding + favicon/ícono/manifest + tema oscuro + skeleton de carga | UX-SHL-06, 07, 08 | Media |

---

## 2. Mapa de pantallas y propuesta de reorganización

### 2.1 Árbol actual (50 rutas)

```
/  → redirige a /acceso/registro
ACCESO (sin navbar; en desktop, tarjeta de 460 px)
├─ registro ─ «Paso 1 de 3» ─→ plan (2 de 3) ─→ generar-qr (3 de 3) ─→ miembros-confirmados ─→ /inicio
│                                   └─→ unirse-hogar
├─ login ─→ /inicio (si no hay perfil, el shell te devuelve a registro)
│   ├─ recuperar → correo-enviado → nueva-contrasena → contrasena-actualizada → login
│   └─ escanear-qr → unirse-hogar → miembros-confirmados
INICIO (pestaña)
├─ armonia                 (detalle del índice)
├─ turnos                  (lista completa de tareas)
│   └─ nueva-tarea → tarea-guardada ✔
└─ tarea-cumplida ✔        (HUÉRFANA: ninguna ruta enlaza aquí)
GASTOS (pestaña)
├─ prorrateo (registrar gasto) → cobro-publicado ✔ | borrador ✔
├─ detalle (resumen de cuentas, filtros, publicar borrador)
├─ liquidar → subir-comprobante → comprobante-adjunto → comprobante-enviado ✔ → revisar-comprobante → pago-confirmado ✔
├─ datos-copiados ✔        (HUÉRFANA: «Copiar datos» ya usa un toast)
DESPENSA (pestaña)
├─ lista → confirmar-compra → compra-confirmada ✔
│   └─ anadir-a-lista → producto-en-lista ✔
├─ anadir-producto → producto-anadido ✔
└─ eliminar (confirmación como página)
AJUSTES (pestaña = formulario de perfil y banco + 6 botones)
├─ perfil-guardado ✔ (también se usa, con texto equivocado, tras cambiar rol, plan, reglas, notificaciones o privacidad)
├─ integrantes → gestionar-miembro → perfil-guardado ✔
│   └─ suscripcion (solo se llega desde aquí)
├─ notificaciones · reglas-prorrateo · privacidad → terminos
│   └─ privacidad → «Cambiar contraseña» → /acceso/nueva-contrasena (sale del shell; volver lleva a «correo-enviado»)
├─ soporte → consulta-enviada ✔
└─ cerrar-sesion → /acceso/login
✔ = pantalla de confirmación de página completa (17 en total contando eliminar y cerrar-sesion)
```

La profundidad máxima es de **6 pantallas** para pagar una deuda (Gastos → Liquidar → Subir → Adjunto → Enviado → Revisar → Confirmado), y todas llevan la navbar con «Gastos» activo.

### 2.2 Árbol propuesto

```
ARRANQUE
splash (logo, 600 ms) → intro (3 láminas, se puede saltar) → ¿Creas o te unes?
├─ Crear hogar: tú (nombre, correo, clave) → tu hogar (nombre + ¿cuántos viven? → plan sugerido, carrusel) → invitar (QR o enlace, cupos según el plan) → «primeras tareas» (plantillas) → Hoy
└─ Unirme: escanear o pegar código → vista previa del hogar → tú → Hoy
login / recuperar (se mantienen; correo-enviado y contraseña-actualizada pasan a estados de la misma pantalla)

BARRA INFERIOR (fija, 4 pestañas + acción central)
┌ Hoy ──────── saludo + avatar (→ «Tú») + selector del hogar (→ «Hogar»)
│              «Lo tuyo hoy» (tus tareas, lo que debes o te deben, lo que te toca comprar)
│              Tira semanal (L M M J V S D) con puntos por persona → toca un día → sheet con tareas de ese día
│              Índice de Armonía (compacto) → sheet «Cómo se calcula»
│              «En el hogar» (tareas de otras personas, actividad reciente)
├ Tareas ────── Calendario semana o mes + filtro por persona (Todas · Yo · Carlos · Sofía…)
│              Lista agrupada por día; deslizar para completar; «Pedir cambio de turno»
│              [+] → sheet «Nueva tarea» (título, responsable, día, repetir)
├ (+) ───────── acción central → sheet: Nueva tarea · Nuevo gasto · Añadir a la compra
├ Gastos ────── «Te deben» / «Debes» (tarjetas por persona) · Movimientos (lista, filtros como tabs)
│              Gasto → sheet de detalle (editar, borrador, eliminar)
│              «Saldar con Carlos» → hoja con datos bancarios (copiar = toast) → adjuntar comprobante (sheet) → toast «Enviado a Carlos»
│              Quien recibe: aviso en Hoy + sheet «Revisar comprobante» → toast «Pago confirmado»
└ Despensa ─── Segmentos: Despensa | Lista de compras (badge)
               Productos por categoría (lista compacta con contador); deslizar → eliminar + toast «Deshacer»
               Comprar → sheet «¿Cuántas compraste?» (+ opción «registrar como gasto»)

FUERA DE LA BARRA
«Tú» (desde el avatar, en todas las pestañas)
├─ Perfil (foto/emoji, nombre, correo) · Datos para recibir transferencias
├─ Apariencia y accesibilidad (tema claro/oscuro/sistema, tamaño de texto, reducir movimiento, alto contraste)
├─ Notificaciones (switches) · Privacidad y seguridad (biometría, cambiar contraseña dentro del shell)
├─ Ayuda y soporte · Términos
└─ Cerrar sesión (diálogo)
«Hogar» (desde el nombre del hogar en el encabezado)
├─ Integrantes y roles (rol → sheet) · Invitar
├─ Plan y cupos · Reglas de reparto
└─ Salir del hogar (diálogo)
```

**Por qué:**

- **Tareas sube a pestaña.** Es la dimensión que más se usa y la que alimenta el Índice. Hoy vive dos niveles abajo («Inicio → Ver todos los turnos»). Las tres dimensiones del brief (tareas, gastos, despensa) pasan a tener cada una su pestaña, y **Hoy** las cruza.
- **Ajustes sale de la barra.** Se usa poco. Un avatar arriba a la derecha es el patrón que la gente ya espera (iOS, Android, Splitwise, Tricount, Notion) y deja la barra para lo frecuente.
- **«Tú» y «Hogar» van separados**, porque son dos dueños distintos. «Tú» son mis datos y preferencias (accesibilidad incluida). «Hogar» lo administra quien tiene rol de admin. Hoy están mezclados en un mismo formulario.
- **Acción central «+»**, porque las tres acciones de creación hoy están dispersas en botones al final de cada página, a veces debajo del pliegue.
- **Confirmaciones → toasts y sheets.** El usuario se queda en contexto y el flujo de pago baja de 6 a 3 pasos.

### 2.3 Qué pasa con cada pantalla de confirmación

| Ruta actual | Propuesta |
|---|---|
| `inicio/tarea-cumplida` (huérfana) | Toast «¡Listo! Cocina limpia» + Deshacer (ya existe; borrar la ruta) |
| `inicio/tarea-guardada` | Toast «Tarea para Carlos el domingo» + «Ver» |
| `gastos/cobro-publicado` | Toast «Gasto publicado · Carlos te debe $18.000» + «Ver» |
| `gastos/borrador` | Toast «Guardado como borrador» |
| `gastos/datos-copiados` (huérfana) | Ya es toast; borrar la ruta |
| `gastos/comprobante-adjunto` | Paso dentro del sheet «Adjuntar comprobante» (vista previa + Enviar) |
| `gastos/comprobante-enviado` | Toast «Comprobante enviado a Sofía» + estado «En revisión» en la tarjeta de deuda |
| `gastos/pago-confirmado` | Toast + celebración breve en la tarjeta (respetando reduced motion) |
| `despensa/compra-confirmada` | Toast «Leche repuesta (2)» + Deshacer (ya existe el toast; quitar la página) |
| `despensa/producto-anadido` | Toast «Arroz en Despensa seca» |
| `despensa/producto-en-lista` | Toast «Detergente a la lista» o «Ya estaba en la lista» |
| `despensa/eliminar` | Deslizar o menú «Eliminar» + toast con Deshacer (`lastRemovedPantryItem` ya existe y no se usa) |
| `ajustes/perfil-guardado` | Toast «Cambios guardados» |
| `ajustes/consulta-enviada` | Estado de éxito dentro de la misma hoja de soporte |
| `ajustes/cerrar-sesion` | Diálogo nativo de 2 botones |
| `acceso/correo-enviado`, `contrasena-actualizada` | Estados de la misma pantalla (`recuperar` y `nueva-contrasena`) |
| `acceso/miembros-confirmados` | Se fusiona con «Invitar»: la lista de integrantes aparece debajo del QR a medida que se unen |

---

## 3. Hallazgos por módulo

### 3.1 Shell y navegación

**UX-SHL-01 · Crítica · La navbar no queda fija en el viewport.**
Evidencia: `src/components/layout/BottomBar.tsx:23` (`sticky bottom-0`) se renderiza dentro de cada página, cuyo contenedor raíz es `flex flex-1 flex-col overflow-hidden` (p. ej. `src/app/inicio/page.tsx:37`). Ese `overflow-hidden` vuelve al contenedor un *scroll container*, así que el `sticky` se calcula contra él y no contra la ventana. Como el shell usa `min-h-[100dvh]` (`PrototypeShell.tsx:124`), la página crece y el documento hace scroll con la barra al final. Mediciones: a 390×844 la barra queda fuera de vista en `/inicio`, `/gastos`, `/gastos/detalle`, `/gastos/prorrateo`, `/despensa` y `/ajustes` (6 de 39, con datos semilla; crece con más datos). A 360×740 son 15, entre ellas `/inicio/armonia`, `/gastos/liquidar`, `/despensa/confirmar-compra` y `/ajustes/integrantes`. Capturas: `390_despensa.png`, `360_despensa.png`, `flujo_19_despensa.png` (sin barra visible).
Mejora: sacar `BottomBar` de las páginas y renderizarla **una vez** en el shell, como `position: fixed; inset-inline:0; bottom:0`, con `padding-bottom: env(safe-area-inset-bottom)`. Dar al `<main>` `padding-bottom: calc(72px + env(safe-area-inset-bottom))` y dejar que haga scroll el documento (quitar `overflow-hidden` y `overflow-y-auto` anidados). La pestaña activa se deduce de `usePathname()`, como ya hace el sidebar de desktop.

**UX-SHL-02 · Alta · Navbar móvil y sidebar desktop divergen.**
Evidencia: `PrototypeShell.tsx:76-108` define `navItems` **con badges** (3 tareas, $57.500, 3 compras) solo para el sidebar. `BottomBar.tsx` repite las pestañas **sin badges** y sin `aria-current`. En móvil tampoco existe «Reiniciar datos demo» (`PrototypeShell.tsx:198`, solo `md:`).
Mejora: una única fuente de pestañas (`navItems`) para los dos componentes. Badges también en móvil (punto o número; el monto en CLP es demasiado ancho para un badge móvil: usar un punto y mostrar el monto en Hoy). `aria-current="page"` en la pestaña activa. Llevar «Reiniciar demo» a «Tú → Acerca de» o a un gesto oculto (mantener presionado el logo).

**UX-SHL-03 · Alta · El encabezado no orienta: «Depto 402» a la derecha en todas las pantallas y volver de 16 px.**
Evidencia: `RukaHeader.tsx:14-17`. El lado derecho siempre muestra el nombre del hogar en gris, sin función. El enlace izquierdo «‹ Gastos» mide 179×16 px (medido en `/gastos/prorrateo`). El carácter «‹» no es un ícono. En las pestañas raíz el izquierdo repite el nombre de la pestaña («Inicio», «Gastos»), que luego vuelve a aparecer como H1 con otro nombre («Cuentas claras»).
Mejora: encabezado de 56 px con: botón volver (ícono `ChevronLeft`, área de 48×48, `aria-label="Volver a Gastos"`), título centrado o grande a la izquierda en pestañas raíz y, a la derecha, el **avatar** (→ «Tú») en pestañas raíz o una acción contextual en subpáginas. El nombre del hogar va como selector bajo el saludo en Hoy.

**UX-SHL-04 · Media · Toast persistido y encima del CTA.**
Evidencia: `toast` forma parte del estado persistido (`useRukaStore.ts:319` y `persist` sin `partialize`, línea 661). Sobrevive a recargas y se arrastra entre pestañas: el toast de una tarea aparece en Gastos y tapa «Registrar nuevo gasto» (`flujo_10_gastos.png`). Está en `bottom-[84px]` (`PrototypeShell.tsx:214`), calculado para una barra que en realidad no está fija.
Mejora: `partialize` para excluir `toast`, `lastCompletedTaskId` y `lastPurchasedInfo`. Toast anclado sobre la barra fija (`bottom: calc(72px + 12px + safe-area)`). Duración de 4–6 s, pausa al tener foco y acción «Deshacer» de 44×44 px como mínimo.

**UX-SHL-05 · Alta · Exceso de pantallas de «éxito».**
Evidencia: 15 rutas de éxito + 2 de confirmación (§2.3). Todas repiten la misma plantilla (H1 + 2–3 `InfoCard` + botones), por ejemplo `ajustes/perfil-guardado/page.tsx`.
Mejora: ver §2.3. Crear un `Sheet` (bottom sheet con `role="dialog"`, foco atrapado y cierre por swipe o Escape) y un `Dialog` de confirmación.

**UX-SHL-06 · Media · Pantalla en blanco al cargar y redirecciones sin aviso.**
Evidencia: `PrototypeShell.tsx:119-121` renderiza un `div` vacío hasta hidratar. Si no hay perfil, `router.replace("/acceso/registro")` te saca sin explicación, también desde «Iniciar sesión» (prueba F0: login con cualquier correo → termina en registro).
Mejora: splash con logo mientras se hidrata (ver §5). En login sin cuenta, un mensaje: «No encontramos una cuenta con ese correo. ¿Creamos una?».

**UX-SHL-07 · Media · No hay favicon, ícono, manifest ni theme-color.**
Evidencia: `GET /favicon.ico` → 404. No existe `public/` ni `app/icon.*`. `layout.tsx` solo define `title` y `description`. El «logo» es una «R» en un cuadrado naranjo dentro del sidebar (`PrototypeShell.tsx:136`).
Mejora: `app/icon.svg` + `app/apple-icon.png` (180), `manifest.webmanifest` (name, short_name, 192/512, `display: standalone`, `theme_color` #f47a38, `background_color` #faf7f2) y `export const viewport = { themeColor: [{media:'(prefers-color-scheme: light)', color:'#faf7f2'}, {media:'(prefers-color-scheme: dark)', color:'#14110f'}], viewportFit: 'cover' }`. **`viewportFit: 'cover'` es obligatorio** para que `env(safe-area-inset-bottom)` valga algo en iPhone; hoy no está.

**UX-SHL-08 · Media · No hay tema oscuro ni preferencias de apariencia.** Ver §7.

**UX-SHL-09 · Baja · README desactualizado.** Menciona `/design-system` (no existe) y «marco móvil 390×844 con accesos rápidos» (en desktop hay sidebar a ancho completo). Confunde a quien revise el prototipo.

**UX-SHL-10 · Media · Desktop: dos lenguajes distintos.** Acceso se ve como tarjeta de 460 px centrada (`PrototypeShell.tsx:111-112`) y la app ocupa ancho completo con sidebar (`1280_inicio.png`), con la línea del encabezado cortada. Está bien que desktop sea secundario, pero hay que decidir: o **marco de teléfono** centrado (para presentar el prototipo) o layout de escritorio pulido. Para un prototipo móvil de alta fidelidad se recomienda el marco de teléfono con el estado del dispositivo (notch, barra de estado) y, a un costado, el panel «Demo» (reiniciar, cambiar de persona: «Ver como Carlos»).

### 3.2 Acceso y onboarding

**UX-ACC-01 · Alta · No hay splash, intro ni bienvenida.** `/` redirige directo a un formulario de registro (`src/app/page.tsx`). Lo primero que ve una persona es «BIENVENIDA A RUKA · Crea tu propio perfil» y un texto que habla de «roomies de prueba» (`registro/page.tsx:41`). Mejora: ver §5.3.

**UX-ACC-02 · Crítica · Elegir Dúo no cambia nada.** `acceso/generar-qr/page.tsx:62` escribe fijo «Quedan 3 cupos libres en Plan Hogar», y `miembros-confirmados/page.tsx:26-27` escribe fijo «✓ Plan Hogar activo · {n} de 5». Con Dúo y 3 integrantes (tú + Sofía + Carlos), el plan ni siquiera alcanza. Capturas: `flujo_02_plan_duo.png` → `flujo_03_qr_tras_duo.png` → `flujo_04_miembros_tras_duo.png`. Mejora: `const PLANES = {duo:{nombre,cupos:2}, …}` en el store; los textos se derivan (`cupos - members.length`). Si `members.length > cupos`, bloquear el plan («Dúo es para 2. Ustedes son 3.») o sugerir el siguiente.

**UX-ACC-03 · Alta · Paso 2 poco visual y con la información clave en 11 px naranjo.** `plan/page.tsx:62-69`: la cantidad de integrantes («Hasta 2 integrantes · Gratis») va como `text-caption-micro` (11 px) en `#f47a38` sobre blanco: **2,73:1**, falla AA. El radio es un carácter «●/○» (`:64`), sin `role="radio"`. No hay precio en Hogar ni en Residencia. Plan Hogar dice «Recomendado» sin decir para quién. Mejora: §4 punto 2 y §5.3 (carrusel con número grande de personas, precio y un «Para ustedes» calculado).

**UX-ACC-04 · Media · El texto de los pasos no calza con el flujo.** «Paso 1 de 3» en registro, pero después de «3 de 3» viene una cuarta pantalla (miembros-confirmados) y desde Plan se puede saltar a «unirse-hogar», que no tiene paso. El subtítulo de Plan escribe fijo «Depto 402» (`plan/page.tsx:44`) aunque hayas puesto otro nombre de hogar. Mejora: indicador de progreso visual (barra o puntos) derivado de una lista de pasos y textos con `householdName`.

**UX-ACC-05 · Crítica · Registrarte con otro nombre no te convierte en el usuario.** `useRukaStore.ts:351-398`: `createUserProfile` agrega a «Sofía Martínez» como *Miembro* y solo reasigna la tarea `t2` y `paidBy`. `profile` mantiene el banco, RUT y cuenta de Sofía (`:376-381` hace `...state.profile`). En otras 24 apariciones en `src/app` siguen escritos «Sofía» y «Carlos»: «Transferencia de Carlos a Sofía» (`gastos/subir-comprobante/page.tsx:38`), «Las cuentas entre Sofía y Carlos» (`pago-confirmado:33`), «programadas entre Sofía y Carlos» (`inicio/armonia:46`), «Sofía $22.500» (`ajustes/reglas-prorrateo:65`), «Sofía y Carlos ven…» (`ajustes/privacidad:53`), «Revisar como Sofía» (`comprobante-enviado:47`) y «Administrado por Sofía Martínez · 2 de 5» (`unirse-hogar:38`). Mejora: `currentUserId` + selectores (`useYo()`, `useOtros()`); prohibir nombres literales en `app/`; datos bancarios vacíos para un perfil nuevo, con un estado «Agrega tus datos para recibir transferencias».

**UX-ACC-06 · Alta · El login no autentica y cerrar sesión no cierra.** `login/page.tsx:18-22` acepta cualquier cosa. Después de «Sí, cerrar sesión», `/inicio` sigue accesible (prueba F6), porque el shell mira `hasCreatedProfile`, no `isLoggedIn`. Para un prototipo no hace falta seguridad real, pero el recorrido debe *sentirse* real: si `!isLoggedIn`, las rutas de la app deben llevar a login, y el login debe dar error con una clave vacía o mal escrita.

**UX-ACC-07 · Media · Formularios demasiado precargados.** `nueva-contrasena` trae «Ruka2026!» escrita dos veces, `recuperar` trae «sofia@ruka.cl» y `unirse-hogar` trae el código propio del hogar. Para una demo guiada es cómodo, pero rompe la sensación de app real y enseña un patrón inseguro (contraseña prellenada). Mejora: placeholders + un botón «Autocompletar demo» discreto en el panel de demo.

**UX-ACC-08 · Media · Términos aceptados por defecto y sin enlace.** `registro/page.tsx:18` (`accepted=true`). El «checkbox» es un botón con el texto «✓/○». No hay enlace a los términos. Mejora: un checkbox real, desmarcado, con enlace a «Términos» y «Privacidad».

**UX-ACC-09 · Baja · Contraseña sin ver/ocultar ni requisitos en vivo.** Agregar el botón «Mostrar» y una lista de requisitos que se marca mientras se escribe. `autocomplete="new-password"`/`"email"`/`"name"` (hoy no hay ningún `autocomplete`).

**UX-ACC-10 · Baja · Escanear QR no simula nada.** «Permitir acceso a cámara» salta directo a «unirse-hogar». Mejora: un visor animado de 1–2 s con el texto «Código detectado · Depto 402», o bien un diálogo de permiso simulado.

### 3.3 Inicio (tareas y armonía)

**UX-INI-01 · Alta · «Tus próximos turnos» muestra tareas ajenas primero.** `inicio/page.tsx:28-29,74-76` toma las 2 primeras pendientes del hogar, sin filtrar por persona. La primera es «Limpieza de cocina profunda · Carlos · Hoy» (`flujo_05_inicio.png`). Mejora: sección «Lo tuyo hoy» (filtrada por `assigneeId === yo`) y otra «En el hogar», con avatares. Ver §4 punto 4.

**UX-INI-02 · Alta · Se marca la tarea de otra persona con un toque y sin confirmar.** Toda la tarjeta es el botón (`TaskRow.tsx:48-57`). El texto de ayuda lo explica en 11 px («Toca una tarea para marcarla…»), pero el toque accidental mientras haces scroll marca la tarea de Carlos y sube el Índice de 8,5 a 9,0 (prueba F2). Mejora: el área de completar es solo el círculo (48×48) y el resto de la fila abre el detalle. Si la tarea no es tuya, abrir un sheet: «¿Carlos ya limpió la cocina? Marcarla por Carlos / Recordarle». El cambio queda registrado como «Marcada por Lucía».

**UX-INI-03 · Media · Ni calendario ni noción de fechas.** `dueLabel` es texto libre («Hoy», «Mañana», «Este domingo»). No se puede responder «¿qué toca el jueves?». Mejora: `dueDate` ISO + tira semanal + pestaña Tareas con calendario (§4 punto 4, §5.1).

**UX-INI-04 · Media · El Índice no explica qué hacer.** «8,5 de 10 · 17 de 20 tareas realizadas a tiempo» mezcla una base inventada (17/20) con las 3 tareas reales. El botón «Cómo se calcula» abre una página con 3 `InfoCard` en vez de un sheet. En el anillo, el naranjo sobre `brand-soft` da 2,38:1 y la pista blanca sobre `brand-soft` 1,15:1: el progreso no se distingue bien (`HarmonyIndex.tsx:36-55`). Además el Índice solo mira tareas, aunque el brief dice que «todo alimenta» el Índice (gastos y despensa no cuentan). Mejora: §5.2.

**UX-INI-05 · Media · Nueva tarea pobre.** Responsable con chips de 36 px, plazo como texto libre («Este domingo»), sin repetición ni rotación configurable, aunque la confirmación promete «rotará automáticamente». Valores prellenados («Limpiar refrigerador»). Mejora: un sheet con título, responsable (avatares, 48 px), día (mini calendario), «Repetir: nunca / cada semana / rotar entre…» y un aviso de quién recibe la notificación.

**UX-INI-06 · Baja · Jerarquía del saludo.** «INICIO · ¡HOLA, LUCÍA!» en mayúsculas de 11 px sobre un H1 genérico, «Un hogar en equilibrio». El nombre de la persona debería ser el H1: «Hola, Lucía». El subtítulo puede ser dinámico: «Hoy te toca 1 tarea y tienes $57.500 por cobrar».

**UX-INI-07 · Baja · `tarea-cumplida` es una ruta huérfana** (nadie navega a ella) y la pantalla duplica el toast. Eliminarla.

### 3.4 Gastos

**UX-GAS-01 · Crítica · Los nombres del flujo de pago están escritos en el código.** Ver UX-ACC-05. «Adjunta tu comprobante · Transferencia de Carlos a Sofía» cuando el usuario es Lucía (`flujo_12_subir_comprobante.png`). «Pago confirmado · Las cuentas entre Sofía y Carlos están al día» (`flujo_15_pago_confirmado.png`).

**UX-GAS-02 · Crítica · La misma persona cobra y paga.** El resumen dice «A recibir por Lucía · Carlos debe transferir» (`gastos/page.tsx:27-38`), pero «Liquidar deudas» lleva a «**Liquida tu deuda** · Carlos → Lucía» con «Ya transferí · Subir comprobante» (`liquidar/page.tsx:29-41,70`), y muestra **tus** datos bancarios como si tuvieras que transferirte a ti misma. Después «Revisar como Sofía» confirma la recepción. Mejora: separar con claridad las dos vistas, «Te deben» (acciones: recordar, marcar recibido, revisar comprobante) y «Debes» (acciones: ver datos de quien cobra, copiar, adjuntar comprobante). Para la demo, un selector «Ver como: Lucía · Carlos» en el panel de demo, no botones dentro de la UI.

**UX-GAS-03 · Crítica · Si pagó otra persona, igual sube lo que te deben.** `publishExpense` (`useRukaStore.ts:426-449`) siempre suma la parte de «Carlos» a `pendingDebtAmount`, aunque `paidBy` sea Carlos. Prueba F4: Carlos paga $45.000 (60/40) y el saldo de Lucía queda en $18.000 a su favor. Además el reparto es entre «pagador» y «resto del hogar» (`prorrateo/page.tsx:113,140`), pero hay 3 personas y solo Carlos aparece como deudor. Mejora: modelo de saldos `balances[deudor][acreedor]` y reparto entre los integrantes seleccionados (por defecto todos, en partes iguales según la regla del hogar), con un monto por persona visible antes de publicar.

**UX-GAS-04 · Crítica · «Saldo al día · $18.000 CLP».** Tras confirmar un pago `debtStatus` queda en `"confirmado"` para siempre. Un nuevo gasto sube el monto pero el rótulo sigue en «Saldo al día · No hay transferencias pendientes» (`gastos/page.tsx:28,34`; `flujo_18_gastos_tras_cobro_carlos.png`). Mejora: derivar el estado del saldo (0 → al día) y del último comprobante, no de un flag global.

**UX-GAS-05 · Alta · El resumen no muestra movimientos.** La pestaña tiene 1 cifra + 3 tarjetas-enlace («3 cuentas registradas», «Ver resumen de cuentas ›», «Liquidar deudas ›») + un texto huérfano («El flujo de transferencia se muestra desde la vista de liquidación.») + 2 botones, uno de los cuales repite la tarjeta «Liquidar deudas». Mejora: «Te deben / Debes» arriba, lista de movimientos recientes (ícono de categoría, título, quién pagó, tu parte) y filtros Todos/Publicados/Borradores como segmentos, todo en la misma pestaña. `gastos/detalle` desaparece como ruta.

**UX-GAS-06 · Alta · El formulario de prorrateo es largo y redundante.** A 390 px mide 1.150 px (`flujo_16_prorrateo.png`): descripción, monto, 4 categorías, «Pagado por», 4 atajos de %, 2 campos de % que repiten los atajos, una tarjeta «✓ 100% distribuido» que siempre es verdad, una tarjeta de resultado y 3 botones («Publicar», «Volver a 50/50», «Guardar como borrador»). El 60/40 viene preseleccionado aunque la regla del hogar sea «equitativa» (`draftSplitSofiaPct: 60`, `useRukaStore.ts:236`). Monto con `type="number"` (sin separador de miles, flechas en desktop, `e` permitida). Mejora: pantalla en 2 pasos o un sheet, con el **monto grande primero** (teclado numérico, `inputMode="numeric"`, formato $45.000 en vivo), después «¿Quién pagó?» (avatares) y «¿Entre quiénes?» (avatares con su monto; «Ajustar» abre % o montos). «Borrador» como acción secundaria en el menú. La regla del hogar se aplica por defecto.

**UX-GAS-07 · Media · Comprobante «Verificado» sin verificar.** «Archivo listo para enviar · Verificado» (`comprobante-adjunto:38`). Ruka no verifica nada. Mejora: miniatura del archivo + «Revisa que se vean el monto, la fecha y a quién transferiste».

**UX-GAS-08 · Media · Lenguaje de prototipo en la UI.** «Datos ficticios para revisión. No transferir.» (`liquidar:54`, `datos-copiados:50`, `ajustes:117`), «Seleccionar comprobante (demo)», «Revisar como Sofía». Mejora: llevarlos a un panel o franja «Modo demo» única y discreta, fuera del contenido.

**UX-GAS-09 · Baja · Sin categorías visuales.** Categorías sin ícono ni color. «Otros» y «Hogar» se pisan. Sugerencia: Supermercado 🛒, Servicios ⚡, Arriendo 🏠, Internet 📶, Otros, con íconos lucide y un color por categoría (tokens).

### 3.5 Despensa

**UX-DES-01 · Alta · Controles pequeños y destructivos al alcance.** Basurero, «−» y «+» de 32×32 (`ItemCard.tsx:83`, `StepperButton.tsx:25`), con el basurero a la izquierda, junto al pulgar. Medidos: 16 objetivos menores de 44 px en `/despensa`. Mejora: stepper de 44–48 px a la derecha y eliminar dentro de un menú «⋯» o con deslizar.

**UX-DES-02 · Alta · Eliminar es una página completa y sin deshacer.** `despensa/eliminar` + `router.push("/despensa")` sin toast. `lastRemovedPantryItem` se guarda (`useRukaStore.ts:543`) y nunca se usa. El botón destructivo «Sí, eliminar» tiene el estilo secundario naranjo y el seguro («Conservar») el primario (`eliminar/page.tsx:52-57`). Mejora: eliminar directo + toast «Eliminaste Arroz · Deshacer». Si se mantiene un diálogo, el botón destructivo en rojo y a la derecha o abajo.

**UX-DES-03 · Media · Despensa y lista de compras en pantallas separadas.** La lista vive en `/despensa/lista`, a 1 toque, pero se anuncia 3 veces en la pestaña (tarjeta «Lista de compras · 3 pendientes», botón «Ver lista de compras (3)» y el badge del sidebar). Mejora: un segmento «Despensa | Compras (3)» arriba de la pestaña.

**UX-DES-04 · Media · Categorías como chips que no caben y nombre confuso.** «Despensa Seca» se corta a 390 px (`flujo_19_despensa.png`) y queda más cortado a 360 px. «Despensa» es a la vez la pestaña y una categoría. Mejora: «Refri · Limpieza · Secos · Todo» (la vista por defecto es «Todo», agrupado con encabezados) y scroll horizontal con un degradado que indique que hay más.

**UX-DES-05 · Media · Estado de stock en ámbar ilegible.** «Bajo» en `#f59e0b` sobre `amber-50` da **2,07:1**, y «Lleno» en verde da 3,13:1 (`ItemCard.tsx:58-64`). Mejora: tokens `--status-*-text` (§7) y un ícono además del color (el cuadrito de 12 px solo tiene `title`, que no sirve en táctil).

**UX-DES-06 · Media · «Añadir producto» prellenado duplica.** Viene con «Arroz 1 kg / 2 / Despensa Seca / Repisa 2», que ya existe. Al guardar quedan 2 «Arroz 1 kg» (`flujo_25_despensa_seca_duplicado.png`). Mejora: campos vacíos, autocompletar con lo existente y aviso «Ya tienes Arroz 1 kg (3). ¿Sumar 2?».

**UX-DES-07 · Baja · Textos que no corresponden.** El subtítulo cambia a «La despensa y la lista de compras están actualizadas.» solo cuando hay un agotado (`despensa/page.tsx:38-40`). La tarjeta «✓ Leche pasó a la lista» se queda fija mientras el producto siga en 0 y se presenta como éxito, aunque es un aviso. «Cant: 0 · AGOTADO» va en mayúsculas gritadas. Mejora: un toast al pasar a 0 («Leche se acabó · la sumamos a Compras») y el rótulo «Agotado» con su color.

**UX-DES-08 · Baja · Confirmar compra con 2 unidades por defecto** (`confirmar-compra:21`) y el texto «el estado pasará a Lleno» calculado solo con las unidades compradas, no con el stock resultante.

### 3.6 Ajustes (perfil y hogar)

**UX-AJU-01 · Alta · Ajustes es el perfil, y el perfil es un formulario bancario.** H1 «Tu perfil y cuenta», 6 botones de 38 px en grilla de 2 columnas y después 6 campos (nombre, correo, banco, tipo, RUT, número) y «Guardar» bajo el pliegue (`27b_ajustes_completo.png`, 1.160 px de alto). No hay avatar, foto, pronombres ni preferencias. Mejora: §2.2 «Tú» + «Hogar». Datos bancarios en su propia subpágina, con validación de RUT y selector de banco.

**UX-AJU-02 · Alta · «Suscripción» solo se encuentra desde Integrantes**, con el texto «Plan Hogar · Actual» escrito fijo aunque el plan sea otro (`suscripcion/page.tsx:11`). Además, tocar una opción ya cambia `selectedPlan` antes de confirmar, pese al texto «Sin cambios hasta confirmar» (`:42,60`).

**UX-AJU-03 · Alta · La confirmación miente.** Cambiar el rol, el plan, la regla, las notificaciones o la privacidad lleva a `perfil-guardado`: «Tus datos de perfil y cuenta bancaria se actualizaron correctamente» (`flujo_29_rol_guardado.png`). Mejora: un toast específico («Carlos ahora es administrador»).

**UX-AJU-04 · Alta · Cambiar tu nombre no actualiza Integrantes.** `updateProfile` no toca `members` (prueba F6: «Lucía Pérez Soto» guardado → Integrantes sigue con «Lucía Pérez · Tú»).

**UX-AJU-05 · Media · Cupos mal calculados.** «3 de 5 cupos ocupados · Plan Hogar activo · Quedan 3 cupos disponibles» (`integrantes/page.tsx:26-27`; `flujo_28_integrantes.png`).

**UX-AJU-06 · Media · Interruptores y radios hechos con texto.** Notificaciones, biometría, reglas, rol y plan usan botones con «✓/○/●» (17 casos) sin `role="switch"`/`"radio"` ni `aria-checked`. Para el lector de pantalla son botones sin estado. Además, Notificaciones aplica cada cambio al instante y aun así pide «Guardar preferencias». Mejora: componentes `Switch` y `RadioCard` con su rol y estado, y cambios inmediatos con toast (sin botón Guardar) **o** un formulario con Guardar, pero no las dos cosas.

**UX-AJU-07 · Media · «Cambiar contraseña» te saca de la app.** Desde Privacidad se llega a `/acceso/nueva-contrasena` (layout de acceso, sin navbar), cuyo volver apunta a «correo-enviado» (prueba F6, `flujo_30_cambiar_contrasena_desde_ajustes.png`). Mejora: una subpágina propia «Tú → Seguridad → Cambiar contraseña» (actual, nueva, repetir).

**UX-AJU-08 · Media · Cerrar sesión con jerarquía invertida.** El primario es «Seguir en Ruka» y el destructivo es secundario naranjo. «Cerrar sesión» en la grilla está en rojo `#dc2626` (4,83:1, pasa), pero mezclado con los ajustes del hogar. Mejora: al final de «Tú», separado, con un diálogo.

**UX-AJU-09 · Baja · Soporte con un `input` de una línea para el mensaje** y el tema como texto libre. Mejora: selector de tema + `textarea` + adjuntar captura + respuesta en el mismo sheet.

**UX-AJU-10 · Baja · `gestionar-miembro` sin acciones esperadas:** no permite quitar a una persona, reenviar la invitación ni ver su actividad. «Conserva al menos un administrador» es solo un texto, no una regla aplicada.

### 3.7 Accesibilidad transversal

| ID | Sev. | Hallazgo | Evidencia | Mejora |
|---|---|---|---|---|
| UX-A11Y-01 | Alta | Texto naranjo `#f47a38` sobre blanco o canvas: **2,73 / 2,56:1** (pestaña activa, subtítulos del plan, «¿Olvidaste tu contraseña?») | `BottomBar.tsx:36-48`, `plan:67`, `login:61` | Token `--color-brand-text` `#a84a17` (5,74:1 sobre blanco, 5,00:1 sobre `brand-soft`). El naranjo vivo queda solo para rellenos e íconos grandes |
| UX-A11Y-02 | Alta | Foco del input = solo cambia el color del borde, a 2,73:1; `focus:outline-none` | `FormField.tsx:27`, `flujo_32_foco_input.png` | Anillo `--color-focus-ring` 2 px + offset 2 px (`#1d4ed8`: 6,27:1 sobre canvas) en **todos** los interactivos |
| UX-A11Y-03 | Alta | Borde de los campos `#e4e4e7` sobre blanco: **1,27:1** (WCAG 1.4.11 pide 3:1) | `FormField.tsx:27` | `--color-border-control` `#8a8a93` (3,42:1) |
| UX-A11Y-04 | Alta | Toques < 48 px: volver 179×16, stepper y basurero 32×32, chips 36, botones 44, pestañas 94×42, enlaces de Ajustes 38, «Copiar código» 32 | Medido en las 50 rutas (`metricas`, §8) | Mínimo 48×48 (área de toque; lo visible puede ser menor con `::after`) |
| UX-A11Y-05 | Media | Primario: negro sobre naranjo, 6,49:1 (**pasa**), pero el hover `#d95f1e` baja a 4,73 y el disabled usa `opacity:.4` (≈2:1, aceptable solo porque está deshabilitado, pero sin texto que explique por qué) | `Button.tsx:28,42` | Mantener negro sobre naranjo (no cambiar a blanco: 2,73:1). Explicar en un texto de ayuda por qué el botón está deshabilitado |
| UX-A11Y-06 | Media | Sin `prefers-reduced-motion`: `active:scale`, `transition-all` en el anillo y el futuro carrusel | `globals.css`, `HarmonyIndex.tsx:54` | `@media (prefers-reduced-motion: reduce){*{transition-duration:.01ms!important;animation:none!important}}` + preferencia propia en «Apariencia y accesibilidad» |
| UX-A11Y-07 | Media | Tipografía en px fijos (`globals.css:31-70`, `text-[11px]`); encabezado de 60 px y barra de 72 px fijos. Con texto grande del sistema (Android) o zoom 200 %, la barra fija tapará contenido | `globals.css` | Pasar la escala a `rem` (11 px → 0.6875rem…), mínimo 12 px para microtexto y alturas con `min-height` |
| UX-A11Y-08 | Media | Radios y switches simulados sin rol ni estado (17), chips de filtro con `aria-pressed` (bien) pero los de «Responsable» y «Pagado por» deberían ser `radiogroup` | `plan`, `notificaciones`, `privacidad`, `reglas`, `gestionar-miembro`, `registro:79` | Componentes `RadioCard`, `Switch`, `Checkbox` |
| UX-A11Y-09 | Media | `aria-current` ausente en la navegación; `HarmonyIndex` usa `aria-label` en un `div` sin rol (no se anuncia) | `BottomBar.tsx`, `HarmonyIndex.tsx:28` | `aria-current="page"`; `role="img"` + `aria-label` o `<meter>` |
| UX-A11Y-10 | Baja | IDs de campo derivados del label sin acentos («Contraseña» → `contrase-a`) y repetibles si dos campos comparten label | `FormField.tsx:18` | `useId()` |
| UX-A11Y-11 | Baja | Sin `autocomplete` ni `inputMode`; montos con `type=number` | formularios | `autocomplete="email/name/new-password"`, `inputMode="numeric"` |
| UX-A11Y-12 | Baja | El zoom no está bloqueado (bien: `width=device-width, initial-scale=1`) | HTML servido | Mantener; agregar `viewport-fit=cover` |

### 3.8 Responsividad y viewports

- **390×844:** navbar fuera de vista en 6 rutas, entre ellas las 4 pestañas raíz (UX-SHL-01). No hay scroll horizontal en ninguna ruta.
- **360×740:** navbar fuera de vista en 15 rutas. En Despensa el chip «Despensa Seca» queda cortado (`360_despensa.png`). Registro mide 800 px (el CTA «Crear mi perfil» queda bajo el pliegue, `360_registro.png`).
- **1280×800:** la app usa sidebar (sin navbar inferior) y un máximo de 960 px. Funciona, pero se ve como otro producto (UX-SHL-10). En Ajustes el formulario y los enlaces quedan en 2 columnas sin relación entre sí (`1280_ajustes.png`).
- **Teclado móvil (simulado con un alto de 420 px):** al enfocar un campo, la barra queda al final del documento, así que no tapa (porque no está fija). Cuando se arregle UX-SHL-01 **hay que ocultar la barra con el teclado abierto** (VisualViewport API o `interactive-widget=resizes-content` en el meta viewport) para que no se coma la mitad del alto disponible (`flujo_33_*`, `flujo_34_*`).
- **Safe areas:** la barra usa `env(safe-area-inset-bottom)`, pero sin `viewport-fit=cover` vale 0 en iOS. El encabezado no contempla `safe-area-inset-top` (si se instala como PWA en modo standalone queda bajo el notch).

### 3.9 Estados vacíos, errores y carga

| Situación | Hoy | Propuesta |
|---|---|---|
| Sin tareas pendientes | `TaskRow` falso «Todas las tareas de hoy están listas · ¡Excelente trabajo en equipo!» con un check verde, que parece una tarea | Ilustración pequeña + «Nada pendiente hoy 🎉» + «Ver la semana» |
| Despensa vacía por categoría | `InfoCard` «Sin productos en X · Usa el botón de abajo…» (el botón está bajo el pliegue) | Vacío con un botón dentro: «Añadir a Refri» |
| Lista de compras vacía | «✓ Lista al día» | OK; sumar «¿Algo que falte? Añádelo» |
| Gastos sin movimientos | No existe (siempre hay datos semilla) | Diseñar: «Aún no hay gastos. Registra el primero y Ruka calcula cuánto le toca a cada uno.» |
| Errores de formulario | Casi no hay: los botones se deshabilitan sin explicar por qué (registro, nueva contraseña) | Mensajes en línea con `aria-describedby`, en rojo token + ícono |
| Login incorrecto | No existe | «Correo o contraseña no coinciden» |
| Código de invitación inválido o sin cupos | Solo un texto preventivo | Estado de error real |
| Carga / hidratación | Pantalla vacía color canvas | Splash con logo (primera carga) y skeletons en las pestañas |
| Archivo de comprobante > 10 MB o formato inválido | No se valida | Error en línea |

---

## 4. Validación de lo que el equipo ya notó

**1. La navbar no queda fija. → De acuerdo, y es peor de lo que parece.** No es solo `min-h-[100dvh]`: el `sticky bottom-0` está dentro de un contenedor con `overflow-hidden` que lo anula. Pasa en 6 rutas a 390 y en 15 a 360, y en todas las pantallas largas, incluidas las pestañas raíz (Inicio, Gastos, Despensa, Ajustes). En las rutas cortas «parece» fija solo porque el contenido rellena exactamente 100dvh. **Solución:** UX-SHL-01 y UX-SHL-02: barra `fixed` única en el shell, `viewport-fit=cover`, padding inferior en `<main>`, ocultarla con el teclado y badges también en móvil.

**2. Paso 2 poco visual; destacar integrantes; carrusel. → De acuerdo, con matiz.** El problema de fondo es que la persona no sabe qué plan necesita: el dato clave (cuántos pueden entrar) está en 11 px naranjo a 2,7:1. El carrusel funciona bien si: (a) muestra **un número grande** («2», «hasta 5», «hasta 12») con avatares que lo ilustren; (b) incluye el **precio**; (c) deja ver un trozo de la tarjeta siguiente (peek de 24 px) y puntos de paginación, para que se entienda que se desliza; (d) es accesible (flechas en desktop, `role="radiogroup"`, cada tarjeta un `radio`, `scroll-snap`, sin auto-avance). **Matiz:** mejor aún, preguntar antes «¿Cuántos viven contigo?» (stepper 1–12) y abrir el carrusel **ya posicionado en el plan sugerido**, con la etiqueta «Para ustedes». Así el carrusel confirma en vez de obligar a comparar.

**3. Dúo → «Quedan 3 cupos en Plan Hogar». → De acuerdo, y hay más casos.** Confirmado en `generar-qr:62` y `miembros-confirmados:26-27`. Además: Integrantes resta mal (3 de 5, «quedan 3»), Suscripción dice siempre «Plan Hogar · Actual», Unirse dice siempre «Plan Hogar · 2 de 5» y Plan escribe fijo «Depto 402». **Solución:** un solo catálogo `PLANES` y textos derivados. Validar que el plan alcance para los integrantes (Dúo + 3 personas = bloqueo con explicación). Regla para el equipo: **ningún número ni nombre literal en `app/`**, todo sale del store.

**4. «Tus próximos turnos» muestra la tarea de Carlos; separar lo mío; calendario. → De acuerdo.** Confirmado (`flujo_05_inicio.png`). Además, marcar la tarea de Carlos por error es fácil y sube el Índice (UX-INI-02). **Cómo:** en Hoy, «Lo tuyo hoy» (máx. 3, con CTA de completar) y debajo «En el hogar» (las de los demás, con avatar y sin el check grande). Una **tira semanal** (7 días, puntos de color por persona) que al tocar un día abre un sheet con las tareas de ese día agrupadas por persona. La pestaña **Tareas** tiene el calendario completo (semana por defecto, mes opcional) con un filtro de personas. «Turno rotativo» se muestra como un ícono de rotación con «Esta semana: Carlos · próxima: Sofía». Ver §5.1 para llevarlo más lejos.

**5. Ajustes no debería ser el perfil; avatar en Inicio; faltan pantallas de perfil. → De acuerdo.** Propuesta en §2.2: avatar arriba a la derecha en las pestañas raíz → «Tú» (Perfil, Datos para recibir transferencias, Apariencia y accesibilidad, Notificaciones, Privacidad y seguridad, Ayuda, Cerrar sesión) y nombre del hogar → «Hogar» (Integrantes, Invitar, Plan, Reglas de reparto, Salir del hogar). Pantallas de perfil que faltan para un prototipo de alta fidelidad: **Perfil** (foto o emoji con color, nombre visible, cómo te llaman, cumpleaños opcional), **Editar foto** (sheet: cámara, galería, emoji), **Datos bancarios** (banco en selector, tipo, RUT con validación, número, «Visible solo para tu hogar»), **Apariencia y accesibilidad**, **Seguridad** (contraseña, biometría, sesiones activas), **Tu actividad** (tus aportes de la semana, privado) y **Salir del hogar**.

**6. Tono poco cercano e inconsistente; pantallas de «primera versión». → De acuerdo.** Patrones medidos: 26 títulos con «✓» como prefijo de texto (el check es decoración, no contenido), voz de sistema («Archivo listo para enviar · Verificado», «Pendiente nuevamente», «Saldo pendiente»), fórmulas administrativas («Confirmar incorporación», «Liquidar deudas», «prorrateo») y textos de prototipo mezclados («Abrir enlace de recuperación · Demostración», «Datos ficticios para revisión», «roomies de prueba»). La sensación de «primera versión» viene sobre todo de la estructura (todo es `InfoCard` + 2 botones al final) más que del copy. La guía está en §6.

**7. Faltan tema claro/oscuro, accesibilidad, favicon y logo, onboarding. → De acuerdo, y sumaría tres cosas.** Confirmado: favicon 404, sin manifest ni ícono, sin `prefers-color-scheme`, sin `prefers-reduced-motion`, sin onboarding. Sumaría: (a) **`viewport-fit=cover` y `theme-color`** (sin ellos el tema oscuro y las safe areas no se ven bien en el teléfono); (b) **estado de carga** (hoy la pantalla queda en blanco); (c) **panel «Modo demo»** que concentre reiniciar, «ver como Carlos» y autocompletar, para sacar el lenguaje de prototipo de la UI. Tokens y paleta oscura en §7. Logo: hace falta un isotipo trabajado (la «R» actual es tipográfica); idea: «ruka» es *casa* en mapudungun, así que una casa mínima cuyo techo es un arco de progreso (el mismo gesto del Índice de Armonía) une marca e indicador.

---

## 5. Sugerencias que llevan más lejos las ideas del equipo

### 5.1 De calendario de tareas a «La semana del hogar»
El calendario no debería mostrar solo tareas, sino **todo lo que tiene fecha en la casa**: turnos, vencimientos de cuentas (luz el 15, internet el 20), pagos pendientes entre personas y la compra semanal.

```
┌ Tareas ───────────────────────── [Semana ▾] (L)(S)(C) ┐
│  L    M    M   [J]   V    S    D                       │
│  ●●   ●    ●●   ●    ⚡    ●●●  🛒                       │  ● tarea (color de la persona) ⚡ cuenta 🛒 compra
├────────────────────────────────────────────────────────┤
│ Jueves 12                                              │
│ (L) Sacar reciclaje · antes de las 21:00      [ ○ ]    │  ← la tuya: check grande
│ (C) Limpiar cocina · turno rotativo    ↻ prox: Sofía   │  ← de Carlos: sin check, toca → «Recordarle»
│ ⚡ Vence la luz · $38.000 · pagó Sofía     Tu parte →   │
│ [ ¿Me cambias el turno? ]                              │
└────────────────────────────────────────────────────────┘
```
- **Intercambio de turnos:** desde una tarea tuya, «Pedir cambio» → eliges persona y día → le llega una solicitud que acepta o rechaza. Es la fricción real de convivir, y hoy no tiene canal.
- **Filtro de personas** con avatares arriba (toque largo = «solo esta persona»).
- **«Mi semana»** como vista por defecto si tienes tareas; si no, «El hogar».

### 5.2 Índice de Armonía 2.0: tres dimensiones, tendencia y cero ranking
Hoy el Índice es «tareas a tiempo / total» y no cuenta gastos ni despensa, aunque el brief dice que todo lo alimenta.

```
          ╭─ Tareas 9/10 ─╮
   Índice  8,4  ↑0,6 vs semana pasada
          ╰ Cuentas 7/10 ─ Despensa 9/10 ╯   (anillo de 3 segmentos)
   «Bien. Lo que más ayudaría: saldar $57.500 pendientes desde hace 9 días.»
   [ Ver detalle ]  → sheet: 3 barras + 1 sugerencia accionable por dimensión
```
- **Tareas:** a tiempo / asignadas. **Cuentas:** días promedio que demora en saldarse una deuda y comprobantes confirmados. **Despensa:** productos agotados que siguen sin comprar más de 3 días y compras registradas.
- **Sin ranking individual público**, coherente con «una señal para conversar, no para competir». Cada persona ve **su aporte** en privado en «Tú → Tu actividad».
- **Reconocimiento:** al completar algo, los demás pueden dar un «gracias» (un toque) que se ve en «En el hogar». Sube el ánimo sin convertirlo en competencia.
- **Tendencia** (flecha y mini-sparkline de 6 semanas) y **una** sugerencia concreta con su botón (que lleve a la acción, no a otra explicación).

### 5.3 Onboarding como «mudanza»: el plan se elige solo
Reemplaza registro → plan → QR → miembros por un flujo que pregunta lo que importa y **deriva** el plan (resuelve de raíz los puntos 2 y 3).

```
Splash (isotipo casa-arco, 600 ms) →
Intro 1 «Tareas que rotan solas» · 2 «Cuentas claras sin planillas» · 3 «La despensa al día»  [Saltar]
¿Qué quieres hacer?  [ Crear un hogar ]  [ Tengo una invitación ]
1. Tú: nombre, correo, contraseña (Google/Apple como alternativa visual)
2. Tu hogar: nombre + emoji 🏠 + «¿Cuántos viven ahí?»  ( − 3 + )
3. Plan: carrusel ya en «Plan Hogar · Para ustedes», número grande «hasta 5», precio, peek de las otras
4. ¿Qué tareas hay en tu casa?  chips: Basura · Cocina · Baño · Compras · Plantas · Mascota  (+ propia)
   → crea las tareas y propone una rotación entre las personas
5. Invita: QR + «Compartir enlace» (hoja nativa) + lista que se va llenando «Carlos se unió ✓»
   [ Entrar a Ruka ]  (se puede entrar sin esperar)
Primer día en Hoy: tarjeta-guía de 3 pasos que se tachan (registrar un gasto, completar una tarea, revisar la despensa)
```
- La progresión se muestra como barra de 5 segmentos (no «Paso n de 3»).
- Quien se une por invitación ve **la vista previa real del hogar** (nombre, emoji, avatares, plan y cupos calculados) antes de crear su cuenta.

---

## 6. Guía de tono de voz

### Principios
1. **Cercano y de tú, en chileno neutro.** Como una amiga ordenada de la casa, no un banco ni un notario. Nada de modismos difíciles («al tiro» puede ir en microcopy secundario, no en errores).
2. **Primero lo que pasó y para quién, después el detalle.** «Carlos te debe $18.000», no «Saldo pendiente de transferencia».
3. **Verbos concretos en los botones**, que digan el resultado: «Marcar como hecha», «Pagarle a Sofía», «Añadir a la compra». No «Continuar», «Confirmar incorporación» ni «Liquidar».
4. **Sin jerga contable ni técnica:** «dividir» en vez de «prorratear», «saldar» o «pagar» en vez de «liquidar», «se unió» en vez de «incorporación».
5. **Celebra poco y con gracia;** en los errores, empatía y salida. Un emoji como máximo y solo en celebraciones o vacíos, nunca en errores ni montos.
6. **Neutral en género cuando se pueda** («Te damos la bienvenida» en vez de «Bienvenida»), o según el perfil.
7. **El prototipo no habla de sí mismo en la UI.** «Demo», «ficticio», «revisión» y «como Sofía» van al panel «Modo demo».
8. **Consistencia de términos:** tarea (no turno/tarea/rotación), integrante (no miembro/roomie/persona), gasto (no cobro/cuenta/gasto), hogar (no hogar/depto/casa en el mismo flujo).

### Antes → después (textos reales del prototipo)

| # | Dónde (archivo) | Antes | Después |
|---|---|---|---|
| 1 | `acceso/registro:37-41` | «BIENVENIDA A RUKA · Crea tu propio perfil · Ingresa tu nombre para personalizar tu hogar. Sofía y Carlos ya están listos como tus roomies de prueba.» | «Te damos la bienvenida a Ruka · ¿Cómo te llamas? · Así te verán las personas con las que vives.» |
| 2 | `acceso/registro:75` | «Para este prototipo puedes ingresar cualquier clave.» | «Mínimo 8 caracteres, con letras y números.» (la ayuda de demo, al panel) |
| 3 | `acceso/plan:42-44` | «Elige el plan de tu hogar · Puedes ajustarlo después si se suma alguien más a Depto 402.» | «¿Cuántos viven en {hogar}? · Te sugerimos un plan; puedes cambiarlo cuando quieras.» |
| 4 | `acceso/plan:82` | «Continuar con Plan Dúo» | «Elegir Dúo · Gratis» |
| 5 | `acceso/generar-qr:62` | «Cupos disponibles · Quedan 3 cupos libres en Plan Hogar para nuevas personas.» | «Caben {n} personas más en tu plan {Plan}.» |
| 6 | `acceso/miembros-confirmados:18-20` | «Tu hogar está listo · Ya pueden empezar a organizar la convivencia en Depto 402.» | «¡{Hogar} ya está en Ruka! 🏠 · Carlos y Sofía se unieron. Empiecen por repartir las tareas.» |
| 7 | `acceso/unirse-hogar:53` | «Confirmar incorporación» | «Unirme a {Hogar}» |
| 8 | `acceso/correo-enviado:39` | «Abrir enlace de recuperación · Demostración» | «Abrir el correo» (y el atajo de demo en el panel) |
| 9 | `inicio/page:43-47` | «INICIO · ¡HOLA, LUCÍA! · Un hogar en equilibrio · Un vistazo a lo que comparten hoy.» | «Hola, Lucía · Hoy te toca 1 tarea y tienes $57.500 por cobrar.» |
| 10 | `inicio/page:75` | «Tus próximos turnos» | «Lo tuyo hoy» / «En el hogar» |
| 11 | `inicio/page:103` | «Toca una tarea para marcarla como cumplida al instante · Rotación automática el domingo» | (se elimina: el check se entiende solo) · «Las tareas rotan cada domingo» en el detalle |
| 12 | `inicio/page:33` toast | «Completada: Limpieza de cocina profunda» | «¡Cocina limpia! Gracias, Lucía» · [Deshacer] |
| 13 | `inicio/turnos:18` toast | «Pendiente nuevamente: …» | «Volvió a pendientes» |
| 14 | `inicio/page:95-96` vacío | «Todas las tareas de hoy están listas · ¡Excelente trabajo en equipo!» | «Nada pendiente hoy 🎉 · Buen trabajo en equipo.» |
| 15 | `gastos/page:19-21` | «Cuentas claras · Saldos compartidos y acceso directo a registrar un gasto.» | «Gastos · Quién pagó qué y cuánto le toca a cada uno.» |
| 16 | `gastos/page:28,38` | «A recibir por Lucía · Carlos debe transferir $57.500 CLP» | «Te deben $57.500 · Carlos, desde hace 9 días» · [Recordarle] |
| 17 | `gastos/page:79` | «El flujo de transferencia se muestra desde la vista de liquidación.» | (se elimina) |
| 18 | `gastos/prorrateo:53-55` | «Registrar y repartir gasto · Distribuye los $45.000 CLP del gasto. Los porcentajes suman 100%.» | «Nuevo gasto · ¿Cuánto fue y entre quiénes se divide?» |
| 19 | `gastos/prorrateo:155` | «✓ 100% distribuido» | (se elimina; si no suma 100: «Faltan 10 % por repartir») |
| 20 | `gastos/liquidar:29` | «Liquida tu deuda» | «Pagarle a {nombre}» |
| 21 | `gastos/liquidar:54` | «Datos ficticios para revisión. No transferir.» | (al panel de demo) |
| 22 | `gastos/comprobante-adjunto:38` | «Archivo listo para enviar · Verificado» | «Revisa que se vean el monto, la fecha y a quién le transferiste.» |
| 23 | `gastos/comprobante-enviado:26-27` | «✓ Envío recibido · Notificamos a Sofía para que valide el abono.» | toast «Le avisamos a Sofía. Cuando confirme, quedan a mano.» |
| 24 | `gastos/pago-confirmado:31-33` | «Saldo de esta deuda: $0 CLP · Las cuentas entre Sofía y Carlos están al día.» | «¡Quedaron a mano! 🤝 · Tú y Carlos no se deben nada.» |
| 25 | `despensa/page:100` | «Al bajar un producto de 1 a 0 pasa automáticamente a compras.» | «Lo que se acaba pasa solo a la lista de compras.» |
| 26 | `ItemCard:23,71` | «Cant: 0 · AGOTADO» | «Se acabó» |
| 27 | `despensa/eliminar:29-31` | «¿Eliminar producto? · Quitarás Leche de la despensa de todo Depto 402.» | toast «Sacaste Leche de la despensa» · [Deshacer] |
| 28 | `despensa/confirmar-compra:40` | «¿Cuánto compraron?» | «¿Cuántas compraste?» (o «compraron», según quién) |
| 29 | `ajustes/page:47-49` | «Tu perfil y cuenta · Estos datos permiten identificarte y recibir transferencias.» | «Tú» · «Datos para recibir transferencias · Solo los ve tu hogar.» |
| 30 | `ajustes/perfil-guardado:26-27` | «✓ Todo listo · Tus datos de perfil y cuenta bancaria se actualizaron correctamente.» | toast «Guardado» / «Carlos ahora es administrador» (según el caso) |
| 31 | `ajustes/cerrar-sesion:48,52` | «Seguir en Ruka» / «Sí, cerrar sesión» | diálogo «¿Cerrar sesión en este teléfono?» · [Cancelar] [Cerrar sesión] |
| 32 | `ajustes/soporte:31-33` | «¿En qué te ayudamos? · Cuéntanos qué ocurrió sin incluir contraseñas ni datos bancarios.» | «¿En qué te ayudamos? · Cuéntanos qué pasó (sin contraseñas ni datos del banco).» |
| 33 | `ajustes/integrantes:27` | «Plan Hogar activo · Quedan 3 cupos disponibles.» | «Son 3 de 5 · Caben 2 más.» |

Glosario: *prorrateo* → «dividir el gasto»; *liquidar* → «pagar / saldar»; *cobro publicado* → «gasto compartido»; *abono* → «transferencia»; *incorporación* → «unirse»; *turno* → «tarea» (con «rota cada semana» como atributo).

---

## 7. Accesibilidad y tema oscuro

### 7.1 Contraste actual (WCAG 2.1; texto normal ≥ 4,5:1, texto grande o componentes ≥ 3:1)

| Par | Colores | Ratio | Resultado |
|---|---|---|---|
| Texto primario sobre naranjo (botón primario) | `#18181b` / `#f47a38` | **6,49** | Pasa AA. **Se mantiene negro sobre naranjo** |
| Blanco sobre naranjo (si se «arreglara» a blanco) | `#ffffff` / `#f47a38` | 2,73 | Falla: no usar |
| Texto primario sobre hover | `#18181b` / `#d95f1e` | 4,73 | Pasa justo |
| Naranjo como texto sobre blanco (tab activa, subtítulos del plan, enlaces) | `#f47a38` / `#ffffff` | **2,73** | **Falla** |
| Naranjo como texto sobre canvas | `#f47a38` / `#faf7f2` | 2,56 | **Falla** |
| Secundario sobre canvas / brand-soft / blanco | `#52525b` | 7,23 / 6,73 / 7,73 | Pasa |
| Placeholder (secundario al 70 %) sobre blanco | `#86868c` / `#fff` | 3,62 | Falla (placeholder ≠ label: aceptable, pero mejor ≥ 4,5) |
| Borde del input sobre blanco | `#e4e4e7` / `#fff` | **1,27** | **Falla 1.4.11** |
| Borde de foco del input | `#f47a38` / `#fff` | 2,73 | **Falla** |
| Anillo del Índice sobre brand-soft / pista blanca | `#f47a38`, `#fff` / `#fdece2` | 2,38 / 1,15 | **Falla** (gráfico) |
| «Lleno» / «Bajo» / «Agotado» en su fondo | verde, ámbar, rojo | 3,13 / **2,07** / 4,41 | Falla, falla, falla justo |
| Chip inactivo (borde implícito) sobre canvas | `#fdece2` / `#faf7f2` | 1,08 | El chip no se distingue como control |

### 7.2 Tokens que faltan (semánticos, no de valor)

Hoy los tokens son 13 variables de valor en `:root`, más 25 `bg-white`, 2 hex en línea (`#18181b`, `#f2ede4`) y 7 colores de Tailwind (`emerald-50`, `amber-50`, `red-50`, `zinc-200`) escritos en los componentes, que no cambiarían con un tema oscuro. Propuesta (nombres compatibles con los existentes):

- **Superficies:** `--color-surface-canvas`, `--color-surface-card` (reemplaza `bg-white`), `--color-surface-raised` (sheets, toast), `--color-surface-inverse` (toast actual `#18181b`), `--color-overlay` (fondo de sheet o diálogo).
- **Texto:** `--color-text-primary`, `--color-text-secondary`, `--color-text-on-brand`, `--color-text-inverse`, **`--color-brand-text`** (naranjo legible como texto).
- **Bordes y foco:** `--color-border-subtle` (separadores), **`--color-border-control`** (inputs, chips), **`--color-focus-ring`**.
- **Estado (par fg/bg):** `--color-success-text/-bg`, `--color-warning-text/-bg`, `--color-danger-text/-bg`, `--color-danger-solid` (botón destructivo).
- **Datos:** `--color-person-1…6` (avatares y calendario) y `--color-category-*` (gastos).
- **No color:** `--radius-sheet`, `--shadow-1/2`, `--motion-duration-*` (que se anulan con reduced motion), `--tap-min: 48px`, la escala tipográfica en `rem` y `--nav-height`/`--header-height` para el cálculo con safe area.

Mecánica: `:root` (claro), `[data-theme="dark"]` y `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) {…} }`, más `color-scheme: light dark` para que los controles nativos (scrollbar, date picker) acompañen. Preferencia en «Tú → Apariencia»: Sistema / Claro / Oscuro.

### 7.3 Paleta propuesta con contrastes calculados

| Token | Claro | Oscuro | Contraste clave (claro · oscuro) |
|---|---|---|---|
| surface-canvas | `#faf7f2` | `#14110f` | — |
| surface-card | `#ffffff` | `#1f1b18` | — |
| surface-raised | `#ffffff` | `#2a2521` | — |
| text-primary | `#18181b` | `#f5f0e8` | 16,58 s/ canvas · 16,58 s/ canvas, 15,07 s/ card |
| text-secondary | `#52525b` | `#b8aea3` | 7,23 · 8,61 s/ canvas, 7,83 s/ card |
| brand-primary (relleno) | `#f47a38` | `#f58a4f` | anillo/íconos: 7,03 s/ card (oscuro) |
| brand-primary-hover | `#d95f1e` | `#f9a273` | — |
| text-on-brand | `#18181b` | `#1a0e07` | 6,49 · 7,78 (hover oscuro 9,41) |
| brand-soft | `#fdece2` | `#3b2417` | texto primario encima: 15,42 · 12,76 |
| **brand-text** | `#a84a17` | `#ffb38a` | 5,74 s/ blanco, 5,37 s/ canvas, 5,00 s/ brand-soft · 9,82 s/ card, 10,80 s/ canvas |
| border-subtle (separador, decorativo) | `#e4e4e7` | `#3d3731` | — (no transmite información) |
| **border-control** | `#8a8a93` | `#7d736a` | 3,42 s/ blanco · 3,69 s/ card, 4,06 s/ canvas |
| **focus-ring** (2 px + offset 2 px) | `#1d4ed8` | `#93c5fd` | 6,27 s/ canvas, 6,70 s/ blanco · 9,48 s/ card, 10,43 s/ canvas |
| success-text / -bg | `#15803d` / `#ecfdf5` | `#4ade80` / `#10261a` | 4,76 · 9,17 |
| warning-text / -bg | `#b45309` / `#fffbeb` | `#fbbf24` / `#2b2110` | 4,84 · 9,47 |
| danger-text / -bg | `#b91c1c` / `#fef2f2` | `#f87171` / `#2d1414` | 5,91 · 6,21 (6,18 s/ card) |

Notas: (1) El naranjo de marca **no se oscurece** en claro como relleno: el CTA mantiene el negro encima, que pasa. Se suma `brand-text` solo para texto. (2) En oscuro, el naranjo se aclara un poco (`#f58a4f`) para no vibrar sobre el fondo casi negro, y el texto sobre él es casi negro cálido. (3) El anillo de foco es azul (no naranjo) para que se distinga también sobre botones naranjos; con offset, se apoya sobre el canvas y no sobre el botón (sobre el naranjo directo daría 2,45 en claro y 1,35 en oscuro). (4) Los fondos oscuros son cálidos (marrón casi negro), coherentes con «ruka». Evitar `#000` puro.

### 7.4 «Apariencia y accesibilidad» (pantalla nueva en «Tú»)
- Tema: Sistema · Claro · Oscuro (vista previa en miniatura).
- Tamaño de texto: slider de 5 pasos (escala `rem` en `<html>`), con vista previa de una tarjeta de tarea.
- Reducir movimiento: Sistema / Activado (anula carrusel animado, confetti y transiciones de sheet).
- Más contraste: bordes `border-control` en todas las tarjetas y textos secundarios en `text-primary`.
- Lectura de montos: «Mostrar montos completos» ($57.500 CLP) frente a abreviados ($57,5 mil) para badges.
- Tacto: «Confirmar antes de marcar tareas de otros» (activo por defecto).

---

## 8. Lo que no se pudo comprobar

- **Dispositivos reales.** No se probó en iPhone ni Android físicos: safe areas reales (sin `viewport-fit=cover` deberían valer 0), comportamiento del teclado virtual (solo se simuló con una ventana de 420 px de alto), `100dvh` con la barra del navegador que aparece y desaparece, ni escalado de texto del sistema.
- **Lectores de pantalla.** No se probó con VoiceOver ni TalkBack. Los problemas de rol y estado (§3.7) salen de leer el código, no de escuchar la salida.
- **Zoom 200 % y reflow a 320 px.** No se midió. La inferencia (px fijos, barra fija futura) es del código.
- **Contraste sobre imágenes o degradados:** no aplica hoy (no hay imágenes).
- **Rendimiento y animaciones:** no se midieron (Lighthouse no corrió en este entorno).
- **Figma.** El README cita `00_Design_System_Ruka` y `01_Prototipo_Oficial_Ruka`; no tuve acceso, así que no se comparó la implementación con el diseño de origen. Algunas decisiones (p. ej. «Paso n de 3», confirmaciones de página completa) pueden venir de ahí.
- **Tablet (768–1024 px).** Solo se revisaron 360, 390 y 1280.
- **Copiar al portapapeles y adjuntar un archivo real.** El permiso de portapapeles y el selector nativo de archivos no se ejercitaron (se usó el botón de demo).
- **Efecto secundario de la prueba:** `npm run build` regeneró `.next/` en la carpeta original (ignorada por git; `git status` sigue limpio). No se tocó ningún archivo versionado.

### Anexo: mediciones por ruta (navbar fuera de vista)

| Viewport | Rutas con la navbar fuera del viewport inicial |
|---|---|
| 390×844 | `/inicio`, `/gastos`, `/gastos/detalle`, `/gastos/prorrateo`, `/despensa`, `/ajustes` (alturas: `/inicio` 870 px, `/despensa` 916 px, `/gastos/prorrateo` 1.150 px, `/ajustes` 1.160 px) — **6 de 39** con datos semilla |
| 360×740 | las anteriores + `/inicio/armonia`, `/inicio/tarea-cumplida`, `/gastos/liquidar`, `/gastos/cobro-publicado`, `/despensa/anadir-producto`, `/despensa/confirmar-compra`, `/ajustes/integrantes`, `/ajustes/privacidad`, `/ajustes/terminos` — **15 de 39** |
| 1280×800 | n/a (sidebar lateral, `h-[100dvh]` sticky: correcto) |

Rutas huérfanas (sin enlace entrante): `/inicio/tarea-cumplida`, `/gastos/datos-copiados`.
