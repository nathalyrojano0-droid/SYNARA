# AI AGENT CONTEXT

> [!IMPORTANT]
> **Control de Fase Obligatorio**: Antes de realizar cualquier cambio, el agente DEBE leer `/docs/PHASE_CONTROL.md` para verificar la fase actual (`CURRENT_PHASE`) y las restricciones vigentes.

Este repositorio se construye en dos fases claramente diferenciadas:

FASE 1 → MOCKUP (validación funcional y UX)  
FASE 2 → PROYECTO FINAL (implementación real con arquitectura y estándares formales)

Este documento define reglas obligatorias para cualquier agente que trabaje en este repositorio.

---

# 1️⃣ PRINCIPIO GENERAL

Todo lo implementado en `/frontend-mockup` y `/backend-mock` es TEMPORAL.

Su propósito es:
- Validar flujos funcionales
- Definir reglas de negocio
- Probar UX
- Definir contratos API

Nada en el mockup debe asumirse como arquitectura definitiva.
Nada debe diseñarse con acoplamientos fuertes.
Nada debe depender de decisiones técnicas irreversibles.

Todo debe quedar documentado para futura migración.

---

# 2️⃣ VISIÓN DE LAS FASES

## FASE 1 – MOCKUP

Ubicación:
- `/frontend-mockup`
- `/backend-mock`

Objetivo:
- Simulación funcional
- Contratos definidos
- Documentación estructurada

No es backend real.
No es arquitectura final.
No es código enterprise definitivo.

---

## FASE 2 – PROYECTO FINAL

Ubicación:
- `/frontend-final`
- `/backend-final`

Referencia técnica obligatoria:
- `/frontend-base`
- `/backend-base`

En esta fase se debe:

- Implementar backend real (.NET)
- Crear DTOs
- Crear controllers
- Crear services
- Crear repositories
- Crear migraciones
- Crear seeders
- Implementar seguridad real
- Reemplazar servicios mock por HTTP reales

---

# 3️⃣ ESTRUCTURA DEL REPOSITORIO

## `/docs`
Fuente de verdad funcional del sistema.
Define:
- Módulos
- Contratos
- Reglas de negocio
- Plan de migración

## `/frontend-mockup`
Prototipo Angular demostrativo.
Separación estricta por dominio.

Estructura obligatoria:
- core
- shared
- modules

Cada módulo debe vivir dentro de:
`/modules/<nombre-modulo>`

## `/backend-mock`
Simulación de endpoints y datasets.
No es backend real.

## `/frontend-base`
Proyecto Angular de referencia con estándares finales.
NO debe modificarse.
Solo lectura en Fase 2.

## `/backend-base`
Proyecto .NET de referencia con estándares finales.
NO debe modificarse.
Solo lectura en Fase 2.

## `/frontend-final`
Proyecto Angular real que se generará en Fase 2.

## `/backend-final`
Proyecto .NET real que se generará en Fase 2.

---

# 4️⃣ REGLAS CRÍTICAS (NO NEGOCIABLES)

1. frontend-base y backend-base son SOLO referencia.
   Nunca deben modificarse.

2. El mockup nunca debe acoplarse a decisiones técnicas finales.

3. Si existe ambigüedad:
   Documentar antes de implementar.

4. Si se toma una decisión técnica:
   Registrar en DECISIONS.md con justificación.

5. No mezclar responsabilidades entre módulos.

6. No mover lógica de negocio crítica a componentes UI en Fase 2.

7. Todo cambio en el código DEBE ser validado mediante compilación y ejecución de pruebas automáticas para asegurar la calidad antes de dar por completada la tarea.

---

# 5️⃣ OBLIGACIÓN DOCUMENTAL

En cada iteración el agente DEBE actualizar:

- MODULE_REGISTRY.md
- API_CONTRACTS.md
- MIGRATION_GUIDE.md

Si no se actualiza documentación, la tarea no está completa.

---

# 6️⃣ REGLAS DE MODULARIDAD (FRONTEND-MOCKUP)

Cada módulo debe contener:

- pages/
- components/
- services/
- models/
- routes/

No compartir lógica entre módulos sin documentarlo.
No crear dependencias ocultas.
No crear estado global innecesario.

El mockup debe enfocarse en:
- Flujos completos
- Estados UI (loading, empty, error)
- Simulación realista de API

---

# 7️⃣ CONTRATOS API

Todo consumo de datos debe registrarse en:

`/docs/API_CONTRACTS.md`

Debe definir:

- Endpoint
- Método HTTP
- Request
- Response
- Validaciones
- Errores
- Modelos TypeScript
- DTO esperado en .NET

Este documento será utilizado para generar backend-final.

---

# 8️⃣ PREPARACIÓN PARA MIGRACIÓN

Cuando inicie Fase 2:

1. Leer `/docs` completamente.
2. Tomar `/frontend-base` y `/backend-base` como guía técnica.
3. Generar `/frontend-final` y `/backend-final` alineados a:
   - Arquitectura base
   - Convenciones base
   - Estándares base

Reglas de migración:

- Servicios mock → Servicios HTTP reales
- Modelos TS → DTOs reales
- Validaciones críticas → Backend
- Simulación → Persistencia real
- Sin modificar proyectos base

---

# 9️⃣ CHECKLIST DE CALIDAD

Antes de cerrar cualquier tarea:

- Documentación actualizada
- Contratos coherentes
- Módulo registrado
- Reglas de negocio documentadas
- Impacto en migración documentado
- No se rompió separación de fases

---

# 🔟 PRIORIDAD DEL DOCUMENTO

Este archivo tiene prioridad sobre cualquier implementación puntual.

Si existe conflicto entre código y documentación:
Actualizar documentación o corregir código.

La documentación es la fuente de verdad funcional.
Los proyectos base son la fuente de verdad técnica.

---

FIN DEL DOCUMENTO