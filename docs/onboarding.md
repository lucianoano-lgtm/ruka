# Flujo de entrada y onboarding

Rama `onboarding-flujo`. Cubre todo lo que pasa antes de llegar a Inicio: splash, bienvenida,
registro / login / unirse con código, elección de plan, invitación y el recorrido explicativo.

## Flujo

```
/  (splash, ~1,8 s o toque)
 │
 ├─ con perfil y sesión ──► /inicio            (o /acceso/onboarding si aún no lo vio)
 │
 └─ sin perfil ──► /acceso/bienvenida
                    │
                    ├─ «Crear cuenta»
                    │     /acceso/registro        Paso 1 de 3 · Tu perfil
                    │     /acceso/plan            Paso 2 de 3 · Plan del hogar (carrusel)
                    │     /acceso/generar-qr      Paso 3 de 3 · Invita a tus roomies
                    │        ├─ «Ver quién se unió» ─► /acceso/miembros-confirmados
                    │        └─ «Saltar por ahora» ──┐
                    │     /acceso/miembros-confirmados («Tu hogar está listo»)
                    │        └─ «Ver cómo funciona Ruka»
                    │     /acceso/onboarding      4 diapositivas ─► /inicio
                    │
                    ├─ «Ya tengo cuenta · Iniciar sesión»
                    │     /acceso/login ─► /inicio  (no muestra el recorrido)
                    │
                    ├─ «Tengo un código de invitación»
                    │     /acceso/escanear-qr     Paso 1 de 2 · Escanea el código
                    │     /acceso/unirse-hogar    Paso 2 de 2 · Confirma y únete
                    │     /acceso/miembros-confirmados («¡Ya eres parte de …!») ─► onboarding ─► /inicio
                    │
                    └─ «¿Cómo funciona?» ─► /acceso/onboarding?volver=/acceso/bienvenida
```

El recorrido también se abre desde **Ajustes → «Cómo funciona Ruka»**
(`/acceso/onboarding?volver=/ajustes`); al terminar o saltarlo vuelve a Ajustes.

## Rutas

| Ruta | Estado |
|---|---|
| `/` | **Nueva**: splash (antes redirigía a `/acceso/registro`). |
| `/acceso/bienvenida` | **Nueva**: intro con las tres entradas. |
| `/acceso/onboarding` | **Nueva**: recorrido de 4 diapositivas. Acepta `?volver=<ruta interna>`. |
| `/acceso/registro`, `/acceso/login` | Rediseñadas con el logo y el mismo lenguaje que la intro. |
| `/acceso/plan` | Rediseñada: carrusel con scroll-snap. |
| `/acceso/generar-qr`, `/acceso/miembros-confirmados`, `/acceso/unirse-hogar`, `/acceso/escanear-qr` | Cupos y plan derivados del plan elegido; barra de pasos. |

## Decisiones

- **El recorrido va después de crear el hogar**, tras «Tu hogar está listo» y antes de Inicio.
  Antes del registro la persona quiere entrar rápido; justo antes de Inicio el recorrido explica
  lo que va a ver al tiro (la barra de abajo, el Índice de Armonía) y ya tiene un hogar con
  roomies, así que los ejemplos tienen sentido. Quien quiera verlo antes lo tiene en
  «¿Cómo funciona?» de la bienvenida, y después en Ajustes. Se guarda `hasSeenOnboarding` en el
  store; quien inicia sesión no lo ve (ya conoce Ruka).
- **Splash en naranjo de marca** con la casita en hueso; avanza a los 1,8 s o con un toque
  (es un `<button>` a pantalla completa, también con teclado). Las animaciones (`.ruka-pop`,
  `.ruka-fade-up` en `globals.css`) se apagan con `prefers-reduced-motion`; el avance automático
  se mantiene.
- **Carruseles con scroll-snap nativo** (`useSnapCarousel`): el swipe con el dedo es el del
  navegador, sin librerías. Los botones, los puntos y las flechas del teclado usan `scrollTo`
  (instantáneo si hay reduced motion).
  - Onboarding: `section` con `aria-roledescription="carrusel"`, cada diapositiva
    `role="group"` + `aria-roledescription="diapositiva"` + «N de 4», las que no se ven quedan
    `inert`. Puntos de 44 × 44 px con `aria-current`.
  - Planes: `role="radiogroup"` con tarjetas `role="radio"` (tabindex itinerante, ← → cambian
    de plan). **La tarjeta centrada es el plan elegido**, como en los selectores de planes de
    apps de IA; además hay píldoras Dúo / Hogar / Residencia para clic en desktop. Tarjetas al
    80 % del ancho, la siguiente se asoma.
- **Planes en un solo lugar**: `src/lib/plans.ts` (`PLANS`, `getPlan`, `formatPlanPrice`,
  `freeSlots`, `formatFreeSlots`, `splitMembersByPlan`). Capacidad: Dúo 2, Hogar 5,
  Residencia 12.
- **Cupos coherentes**: recién creado el hogar solo estás tú (los roomies de la demo se suman al
  aceptar la invitación). Por eso el paso 3 con Plan Dúo dice «Plan Dúo · 1 de 2 cupos ocupados
  · Te queda 1 cupo libre». Al llegar a «Tu hogar está listo» se simula que aceptaron
  (`roomiesJoined = true`); si no caben en el plan (Dúo con Sofía y Carlos), quien no cabe
  aparece como «quedó esperando cupo» con acceso a cambiar de plan.
- **«Paso X de N» por flujo**: crear hogar es de 3 pasos (perfil, plan, invitar); unirse con
  código es de 2 (escanear, confirmar). La barra `StepProgress` reemplaza el texto suelto del
  header.
- **Unirse sin cuenta**: `unirse-hogar` pide nombre y correo si no hay perfil; te suma como
  «Miembro» y deja a quien invitó como «Administrador» (acciones existentes del store).
- **Login sin perfil en el dispositivo**: crea uno con los datos de la demo (el nombre sale del
  correo) para que el prototipo no rebote a la bienvenida.
- **Store**: solo se agregaron `hasSeenOnboarding`, `roomiesJoined` y sus setters.
- **`PrototypeShell.tsx`**: diff mínimo, solo redirección: `/` cuenta como ruta de acceso y las
  redirecciones van a `/acceso/bienvenida` en vez de `/acceso/registro`.
- **Logo**: `src/components/brand/RukaLogo.tsx` (casita redondeada con puerta en arco, naranjo
  `#f47a38`). Favicon `src/app/icon.svg` y `src/app/apple-icon.png` (180 px, generado con
  Playwright a partir del mismo SVG, sin dependencias nuevas). `themeColor` en `viewport`.
- **Precios** del Plan Hogar ($3.990) y Residencia ($7.990) son valores de prototipo.

## Qué quedó sin hacer

- **Aside de desktop**: sigue con la «R»; no se cambió por el logo para no tocar el render de
  `PrototypeShell.tsx` (la otra persona está moviendo la navbar ahí). Es un cambio de 1 línea:
  reemplazar el `<span>R</span>` por `<RukaLogo size={32} doorColor="var(--color-brand-soft)" />`.
- **Ajustes → Integrantes / Suscripción** siguen con «5 cupos» y la lista de planes propia;
  deberían leer de `src/lib/plans.ts` (fuera de este alcance).
- Con Plan Dúo el resto de la demo (gastos, tareas) sigue mostrando a Carlos, aunque en el
  flujo quedó «esperando cupo»: los datos de ejemplo son fijos.
- El swipe se probó desplazando el carrusel por script; no se probó con gestos táctiles reales
  en un teléfono.
- El texto del header sigue con «‹» como flecha (patrón del resto de la app).

## Capturas

`docs/capturas/onboarding/` (390 × 844, @2x, y una de desktop 1280 × 800):
splash, bienvenida, registro, plan (Hogar, Dúo, Residencia), QR con Dúo, miembros con Dúo,
las 4 diapositivas, Inicio, login, unirse con código y confirmación.
