# PHASE CONTROL

## CURRENT_PHASE
FASE_1

## RULES
- Si CURRENT_PHASE = FASE_1:
  - Solo se permite escribir en: /frontend-mockup, /backend-mock, /docs, /shared, /scripts
  - PROHIBIDO escribir en: /frontend-final y /backend-final
- Si CURRENT_PHASE = FASE_2:
  - Permitido escribir en: /frontend-final y /backend-final
  - PROHIBIDO modificar: /frontend-base y /backend-base
  - /frontend-mockup y /backend-mock quedan en modo solo mantenimiento (solo correcciones menores)

## PHASE_2_ENTRY_CRITERIA (debe cumplirse TODO)
1. MODULE_REGISTRY.md completo y consistente (todos los módulos reales listados).
2. API_CONTRACTS.md completo (endpoints reales definidos por recurso).
3. MIGRATION_GUIDE.md completo por módulo (mapeo mock→final).
4. Mockup navegable end-to-end (flujos principales completos).
5. “Freeze” del mockup: no se agregan módulos nuevos.