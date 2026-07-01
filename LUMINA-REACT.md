# Lumina-React

**Template administrativo — Next.js + PrimeReact + Tailwind v4**
**Proyecto base:** OjodetigreReportes
**Referencia conceptual:** Lumina NG (Angular + PrimeNG Aura), del mismo autor — misma filosofía, stack distinto. No es una copia, es la misma idea aplicada a React.

---

## 1. Qué es Lumina-React

Lumina-React es la base de dashboard administrativo de este proyecto: sidebar + topbar propios, construidos a mano, combinados con los componentes funcionales de **PrimeReact** (tablas, diálogos, dropdowns, menús, etc.) pero **sin usar ningún tema visual de PrimeReact**. Todo el color, tipografía y espaciado sale de un único sistema de tokens propio.

La idea central, heredada de Lumina NG pero re-pensada para este stack:

```txt
PrimeReact provee el comportamiento (estado, teclado, accesibilidad, overlays).
Lumina-React provee el aspecto visual, completo, vía un solo archivo de diseño.
```

No se usa ningún `theme.css` de PrimeReact (`lara-*`, `saga-*`, etc.). Se usa el modo `unstyled` de PrimeReact, que no emite ninguna clase visual por sí solo — todo el aspecto de cada componente viene de `src/lib/prime-passthrough.ts`.

---

## 2. Stack

```txt
Next.js        16.x (App Router, Turbopack)
React          19.x
TypeScript
Tailwind CSS   v4 (@theme inline, tokens oklch)
PrimeReact     10.9.8 (MIT, sin licencia — ver sección 8)
PrimeIcons     7.x (solo la fuente de íconos pi-*)
lucide-react   (íconos propios del layout: sidebar, topbar, iconos de stat cards)
```

**No usar** `primereact/resources/themes/*` ni `primereact/resources/primereact.min.css` — quedaron eliminados a propósito. Tampoco se usa `@primeuix/themes`, `@primereact/core` ni ningún paquete de la línea v11/PrimeUI (requieren licencia, ver sección 8).

---

## 3. Sistema de diseño

### 3.1. Tokens (`src/app/globals.css`)

Todos los colores viven como variables oklch en `:root` / `.dark`, mapeadas a Tailwind vía `@theme inline`:

```txt
--background / --foreground
--card / --card-foreground
--popover / --popover-foreground
--primary / --primary-foreground
--secondary / --secondary-foreground
--muted / --muted-foreground
--accent / --accent-foreground
--destructive
--border / --input / --ring
--sidebar / --sidebar-foreground / --sidebar-primary / --sidebar-accent / --sidebar-border / --sidebar-ring
--radius (0.5rem, con --radius-sm/md/lg/xl/2xl/3xl/4xl derivados)
```

Estos tokens son el único lugar donde se define el color del template. **Nunca** poner un hex fijo directamente en un componente salvo casos puntuales ya aceptados (ver 3.3).

### 3.2. Passthrough global (`src/lib/prime-passthrough.ts`)

Este archivo exporta un único objeto `primePassthrough`, pasado una vez al provider:

```tsx
// src/components/prime-provider.tsx
<PrimeReactProvider value={{ ripple: false, unstyled: true, pt: primePassthrough }}>
```

Cada clave de `primePassthrough` es el nombre en minúsculas de un componente de PrimeReact (`button`, `inputtext`, `avatar`, `badge`, `tag`, `breadcrumb`, `dropdown`, `menu`, `dialog`, `confirmdialog`, `datatable`, `column`, `paginator`, `toast`, `sidebar`), y cada valor mapea las "partes" internas del componente (`root`, `label`, `icon`, `panel`, `mask`, `header`, `content`, ...) a clases Tailwind construidas con los tokens de la sección 3.1.

Una vez definido aquí, **cualquier instancia de ese componente en cualquier página ya sale estilizada** — no hace falta pasar `className` en cada uso salvo para ajustes puntuales (ancho, etc.).

### 3.3. Excepciones aceptadas para colores fijos

```txt
- severity="success" usa emerald-600/emerald-700 literal (no hay --success token,
  y solo hay un caso de uso real; no vale la pena un token nuevo por una sola variante).
- Iconos de módulos en el sidebar (Ventas/Inventario/Finanzas) usan chips de color
  fijo (violet-100, rose-100, emerald-100) — son decorativos, no parte del sistema
  semántico de color.
```

Fuera de esos dos casos, todo color nuevo debe salir de un token existente o de uno nuevo agregado a `globals.css`, no de un hex suelto en un componente.

### 3.4. Cómo agregar un componente de PrimeReact nuevo

1. Importar el componente donde se necesite (`import { X } from "primereact/x"`).
2. Antes de estilizarlo, revisar `node_modules/primereact/x/x.d.ts` para confirmar los nombres reales de las partes de passthrough (`root`, `panel`, etc.) — no asumirlos de memoria, cambian de componente a componente.
3. Agregar una entrada nueva en `primePassthrough` (`src/lib/prime-passthrough.ts`), reusando los tokens existentes. Si el estilo depende de props (`severity`, `outlined`, `size`...), usar una función `(options) => ({ className: ... })` en vez de un objeto fijo — ver `buttonRoot`/`tagRoot`/`badgeRoot` como ejemplo.
4. Si el componente abre un overlay (dropdown, popup, modal), asegurarse de incluir `position`/`z-index` en las clases del panel — en modo `unstyled` esto ya no lo provee ningún CSS externo.
5. Verificar con `npm run build` (chequeo de tipos de los `pt`) y visualmente en el navegador.

### 3.5. Color primario y modo oscuro en tiempo real

El topbar (`src/components/app-topbar.tsx`) incluye dos controles que modifican tokens en vivo, sin recargar la página:

- **`src/components/theme-color-picker.tsx`** — selector de color principal (18 tonos). Al elegir uno, hace `document.documentElement.style.setProperty("--primary", hex)` (más `--primary-foreground`, `--sidebar-primary`, `--ring`) y lo guarda en `localStorage` (`lumina-primary-color`). Como **todo** el sistema de diseño (passthrough de PrimeReact + el sidebar/topbar propio) usa `bg-primary`/`text-primary-foreground`, cambiar la variable recolorea toda la app al instante — no hace falta tocar ningún componente.
- **`src/components/theme-toggle.tsx`** — alterna la clase `.dark` en `<html>` (ya existen los tokens de modo oscuro en `globals.css`) y guarda la preferencia en `localStorage` (`lumina-theme`).

Ninguno de los dos reemplaza el selector de presets tipo Aura/Material/Lara/Nora que se ve en primereact.org — eso pertenece al PrimeUI con licencia (ver sección 8). Esto es una versión propia, más simple: solo cambia el valor de la variable CSS, no cambia de "sistema de tokens" completo.

---

## 4. Estructura de carpetas

```txt
src/
├── app/
│   ├── layout.tsx          # Root layout: fuentes, script anti-flash, PrimeSSRProvider, SidebarProvider
│   ├── globals.css         # Tokens + @layer order + Tailwind
│   ├── page.tsx            # Dashboard
│   └── clientes/page.tsx   # Ejemplo de CRUD completo con PrimeReact
├── components/
│   ├── app-sidebar.tsx        # Contenido del sidebar (nav, módulos, menú de usuario)
│   ├── app-topbar.tsx         # Breadcrumb, buscador, notificaciones, color, tema, avatar
│   ├── prime-provider.tsx     # PrimeReactProvider (unstyled + pt + ripple:false)
│   ├── theme-color-picker.tsx # Selector de --primary en runtime (sección 3.5)
│   ├── theme-toggle.tsx       # Toggle de modo oscuro (sección 3.5)
│   ├── inline-script.tsx      # Helper para <script> anti-flash (sección 6.5)
│   ├── layout/sidebar.tsx     # Shell del sidebar: PROPIO, sin librería headless
│   └── dashboard/             # Componentes de contenido del dashboard
├── hooks/use-mobile.ts     # Detección de viewport móvil (hidratación segura)
└── lib/
    ├── prime-passthrough.ts # El sistema de diseño (sección 3.2)
    └── utils.ts              # cn() (clsx + tailwind-merge)
```

`src/components/layout/sidebar.tsx` es **código propio**, no un componente de PrimeReact ni de ninguna librería headless — mantiene el mismo patrón que tenía la versión anterior (Context + cookie de persistencia + colapso a modo ícono). Para el drawer móvil sí usa el `Sidebar` clásico de PrimeReact (`primereact/sidebar`, el overlay simple) porque encaja bien ahí, estilizado igual que todo lo demás vía passthrough.

---

## 5. Reglas obligatorias

```txt
- No reintroducir theme.css / primereact.min.css / temas de PrimeReact.
- No activar ripple (ripple: true) sin resolver antes el problema de tamaño
  descrito en la sección 8 — por defecto debe quedar en false.
- No usar imágenes para avatares/fotos de perfil en ningún lugar del proyecto.
  Siempre texto (iniciales) vía el prop `label` de Avatar.
- Todo color nuevo sale de un token en globals.css, no de un hex suelto
  (excepto los casos ya aceptados en 3.3).
- Antes de escribir pt para un componente nuevo, revisar su .d.ts real en
  node_modules — los nombres de las partes y el tipo de PassThroughMethodOptions
  cambian por componente, no se pueden asumir.
- Los valores de pt son objetos ({ className: "..." }) o funciones que
  devuelven un objeto así — nunca strings sueltos.
- Ejecutar npm run build (incluye chequeo de tipos de todos los pt) antes de
  dar por terminado un cambio de estilos.
- Mantener el layout (sidebar/topbar) como código propio; los componentes
  "de contenido" (inputs, tablas, diálogos, dropdowns, etc.) vienen de
  PrimeReact estilizado vía passthrough, no se reimplementan a mano.
- Cualquier <script> inline que necesite correr antes de la hidratación
  (anti-flash de tema, etc.) va a través de InlineScript
  (src/components/inline-script.tsx), no como <script> suelto.
- Cualquier valor que dependa de localStorage/window y afecte lo que se
  renderiza visualmente debe resolverse después del montaje (mounted guard
  o useEffect), nunca directamente en el inicializador de useState — ver 6.4/6.5.
```

---

## 6. Gotchas conocidos

### 6.1. Ripple rompe el modo unstyled

El efecto ripple de PrimeReact depende de CSS del tema (`position: absolute; overflow: hidden`) que ya no existe. Sin eso, el `<span>` del ripple calcula un tamaño enorme (la diagonal del contenedor) y rompe el layout del componente padre. Por eso `ripple: false` en el provider. Si en algún momento se quiere el efecto de vuelta, hay que estilizar `pt.ripple` a mano, no solo activar la opción.

### 6.2. ConfirmDialog usa el pt de `dialog`, no el propio, para su panel

`ConfirmDialog` renderiza internamente un `Dialog` normal para el panel/máscara — confirmado viendo `data-pc-name="dialog"` en el DOM. Ajustes de ancho/posición del panel van en `pt.dialog.root`, no en `pt.confirmdialog.root`. Los botones de aceptar/rechazar sí usan `pt.confirmdialog.acceptButton`/`rejectButton`, pero esas clases se concatenan **después** de las del `button` genérico — si hay conflicto de color, hay que usar el sufijo `!` de Tailwind (ej. `bg-destructive!`) para que gane.

### 6.3. `@layer` explícito en globals.css

`globals.css` empieza con:

```css
@layer theme, base, primereact, components, utilities;
```

Esto ya no es estrictamente necesario ahora que no se importa ningún CSS de tema de PrimeReact (en modo `unstyled` no hay clases `.p-*` que ese layer pudiera necesitar ordenar), pero se deja porque es inofensivo y documenta la intención por si en el futuro se vuelve a importar CSS de una librería de terceros.

### 6.4. Hidratación en `useIsMobile`

`src/hooks/use-mobile.ts` debe devolver `false` en el primer render (igual que el servidor, que no tiene `window`) y recién resolver el valor real dentro de un `useEffect`. Calcularlo en el inicializador de `useState` causa un mismatch de hidratación en pantallas móviles.

### 6.5. Modo oscuro: script anti-flash + ícono con "mounted guard"

Para que el modo oscuro no parpadee (flash de tema claro antes de aplicar el guardado), `layout.tsx` inyecta un `<script>` en `<head>` (vía `InlineScript`, `src/components/inline-script.tsx`) que lee `localStorage` y agrega la clase `.dark` a `<html>` **antes** de que React hidrate — es el patrón oficial documentado en `node_modules/next/dist/docs/01-app/02-guides/preventing-flash-before-hydration.md`. El `<html>` lleva `suppressHydrationWarning` porque el script cambia su `class` antes de la hidratación.

Ese `suppressHydrationWarning` en `<html>` **no alcanza** para el ícono sol/luna del botón (`theme-toggle.tsx`): como Sun y Moon son componentes distintos (SVGs con hijos distintos), un simple `useState(getInitialIsDark)` seguía causando un mismatch real de hidratación. La solución fue el patrón "mounted guard": el componente arranca asumiendo `mounted = false` (mismo ícono que el servidor, Moon) y solo después de un `useEffect` en el cliente lee `localStorage`/`matchMedia` y muestra el ícono real — mismo principio que `useIsMobile` (6.4), aplicado a un ícono en vez de a todo un layout.

---

## 7. Componentes ya cubiertos por el sistema de diseño

```txt
Button        InputText     Avatar        Badge
Tag           BreadCrumb    Dropdown      Menu
Dialog        ConfirmDialog DataTable     Column
Paginator     Toast         Sidebar (overlay clásico)
```

Cualquier componente de PrimeReact fuera de esta lista (DataView, Calendar, FileUpload, etc.) todavía no tiene passthrough definido — al usarlo por primera vez va a salir sin estilos (modo unstyled puro) hasta que se le agregue su entrada siguiendo el punto 3.4.

---

## 8. Por qué PrimeReact 10.x y no la línea v11 / PrimeUI

PrimeReact 11 (release candidate al momento de este documento) trae el sistema de theming moderno tipo Aura/Material/Lara/Nora (paquetes `@primereact/core`, `@primeuix/themes`), pero pasó a ser parte de "PrimeUI", que exige una license key (gratis en el tier Community para individuos/equipos chicos, pero requiere cuenta en primeui.dev y renovación anual de elegibilidad). Se decidió quedarse en la línea `10.x`, estable y MIT, y construir el sistema de diseño propio descrito arriba en vez de depender de esa licencia.

---

## 9. Checklist antes de entregar un cambio visual

```txt
- ¿Corre npm run lint sin errores?
- ¿Corre npm run build sin errores? (incluye el chequeo de tipos de prime-passthrough.ts)
- ¿El color sale de un token de globals.css, no de un hex suelto?
- ¿Si el componente abre un overlay, tiene position/z-index en su pt.panel/pt.root?
- ¿Se probó visualmente (capturas o navegador) en desktop y en el breakpoint móvil?
- ¿Los avatares siguen mostrando solo texto, nunca imágenes?
- ¿Se probó también en modo oscuro y con un color primario distinto al default?
```
