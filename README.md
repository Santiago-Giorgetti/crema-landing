# CREMA – Landing page

Landing de la banda **CREMA**: About us, integrantes, próximas fechas y catálogo de merchandising (MVP). Pensada para sumar después compra con Mercado Pago vía backend Express.

## Requisitos

- **Node.js 18+** (recomendado 20 LTS)

## Cómo correr el proyecto

```bash
# Instalar dependencias
npm install

# Desarrollo (Next.js)
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Backend (Express)

El backend está en `server/index.js` y por ahora solo expone un health check. Está preparado para agregar rutas de productos y checkout con Mercado Pago.

```bash
# En otra terminal
npm run server
```

API: [http://localhost:3001](http://localhost:3001). Ejemplo: `GET /api/health`.

## Estructura

- `src/app/` – App Router de Next.js (layout, página principal)
- `src/components/` – Header, Hero, AboutUs, Integrantes, ProximasFechas, Merchandising, Footer
- `src/data/` – Datos editables: `integrantes.ts`, `fechas.ts`, `merchandising.ts`
- `public/assets/` – Imágenes (flyers, remeras). Ya están copiadas las que pasaste.
- `server/` – API Express para futura integración Mercado Pago

## Editar contenido

- **Integrantes:** `src/data/integrantes.ts`
- **Próximas fechas:** `src/data/fechas.ts`
- **Productos / merchandising:** `src/data/merchandising.ts`

## Paleta (flyers y merch)

- Fondo: teal oscuro (`#1a3d38`)
- Acentos: rosa neón / fucsia
- Secundario: dorado, crema
- Texto: blanco / crema sobre fondos oscuros
