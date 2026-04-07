# Architecture Target
Convenciones de arquitectura y estructura de carpetas.

## Convenciones de Carpetas
- Los módulos deben ser autocontenidos.
- Estructura interna de módulo: `pages`, `components`, `services`, `models`, `routes`.
- El layout base (`sidebar` + `topbar`) reside en `core/layout`.
- La lógica transversal (interceptores, guards) reside en `core`.
