# Ojo de Tigre Reportes

Mantenido por [@fayaviri](https://github.com/fayaviri).

Panel administrativo construido con Next.js y el sistema de diseño **Lumina-React** (PrimeReact en modo `unstyled` + tokens propios — ver [LUMINA-REACT.md](./LUMINA-REACT.md) para el detalle completo del sistema de diseño).

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- React 19 + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com) — tokens de color en `src/app/globals.css`
- [PrimeReact 10.9.8](https://primereact.org) — estilizado por completo vía passthrough propio, sin ningún tema oficial de PrimeReact

## Empezar

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

- `/` — dashboard con stat cards, actividad reciente y equipo
- `/clientes` — ejemplo de CRUD completo (tabla, diálogo, dropdown, confirmación, notificaciones)

Desde el topbar se puede cambiar el color principal de la app y alternar modo claro/oscuro en tiempo real (sin recargar) — ambos se guardan en `localStorage`.

## Estructura

```txt
src/
├── app/               # Rutas (App Router)
├── components/
│   ├── app-sidebar.tsx        # Contenido del sidebar
│   ├── app-topbar.tsx         # Breadcrumb, buscador, color, tema, avatar
│   ├── prime-provider.tsx     # PrimeReactProvider (unstyled + passthrough)
│   ├── theme-color-picker.tsx # Selector de color principal en runtime
│   ├── theme-toggle.tsx       # Toggle de modo claro/oscuro
│   └── layout/sidebar.tsx     # Shell del sidebar (código propio)
├── hooks/             # Hooks propios (detección de viewport, etc.)
└── lib/
    ├── prime-passthrough.ts  # El sistema de diseño — ver LUMINA-REACT.md
    └── utils.ts               # cn() (clsx + tailwind-merge)
```

## Build

```bash
npm run build
npm run lint
```

## Sistema de diseño

Todo el aspecto visual (color, espaciado, radios) sale de los tokens en `src/app/globals.css` y se aplica a los componentes de PrimeReact mediante un passthrough global (`src/lib/prime-passthrough.ts`), no mediante un tema prediseñado. Antes de agregar o modificar un componente, lee [LUMINA-REACT.md](./LUMINA-REACT.md) — documenta la arquitectura, las reglas del proyecto y los problemas ya resueltos (ripple, ConfirmDialog, hidratación en móvil, etc.).
