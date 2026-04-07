# Backend Mock — SYNARA Fase 1

Este directorio contiene el backend simulado para el mockup del sistema SYNARA.

## Tecnología

- **JSON Server** `^0.17.4`
- Puerto: `3001`
- Base de datos: `db.json`

## Recursos disponibles

| Recurso | URL | Registros |
|---------|-----|-----------|
| examples | `http://localhost:3001/examples` | 20 |
| users | `http://localhost:3001/users` | 10 |

## Cómo ejecutar

```bash
npm install
npm run start
```

El servidor arranca en: http://localhost:3001

## Endpoints automáticos (JSON Server)

Para cada recurso (`examples`, `users`):

| Método | URL | Descripción |
|--------|-----|-------------|
| GET | `/recurso` | Lista todos (soporta filtros y paginación) |
| GET | `/recurso/:id` | Obtiene uno por ID |
| POST | `/recurso` | Crea uno nuevo |
| PUT | `/recurso/:id` | Reemplaza completamente |
| PATCH | `/recurso/:id` | Actualiza parcialmente |
| DELETE | `/recurso/:id` | Elimina |

## Filtros y paginación

```
GET /examples?status=active
GET /examples?_page=1&_limit=10
GET /examples?_sort=createdAt&_order=desc
GET /examples?category=tipo-a&status=active
```

## Contratos completos

Ver: [`../docs/API_CONTRACTS.md`](../docs/API_CONTRACTS.md)
