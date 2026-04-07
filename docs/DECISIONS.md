# Decisions Log (ADR)

Registro de decisiones arquitectónicas y técnicas significativas.

## [2026-02-20] Estrategia de 2 Fases
- **Estatus:** Aceptado.
- **Contexto:** Se requiere una validación rápida del mockup antes de invertir en la arquitectura enterprise final.
- **Decisión:** Separar el repositorio en `mockup` y `final`. Usar carpetas `base` como plantillas de solo lectura.
- **Consecuencia:** Mayor claridad en la evolución del proyecto y facilidad para descartar prototipos sin afectar la base de código real.

## [2026-02-20] Backend Mocking
- **Estatus:** Aceptado.
- **Contexto:** Necesidad de datos dinámicos para el frontend mockup sin infraestructura de base de datos.
- **Decisión:** Usar `json-server` con un archivo `db.json` centralizado en `/backend-mock`.
- **Consecuencia:** Desarrollo ágil del frontend, permitiendo simular CRUD completo con mínimo esfuerzo.

## [2026-03-27] Integración de DevExtreme y Paleta Personalizada (Mockup)
- **Estatus:** Aceptado.
- **Contexto:** Se busca profesionalizar la UI del mockup y alinearla con la identidad visual de SYNARA.
- **Librería UI**: [DevExtreme](https://js.devexpress.com/) para todos los componentes de interfaz (DataGrid, Form, Inputs).
- **Paleta de Colores (Custom)**: 
  - Primario: `#004f39` (Deep Green)
  - Fondo: `#151613` (Near Black)
  - Texto/Highlihgt: `#FFFACA` (Cream)
- **Sistema de Registro**: Implementación de `dx-form` para captura estructurada de perfiles extendidos (Nombre, Apellido, Edad, Nacimiento, Comida/Música, Teléfono, Dirección).
- **Consecuencia:** Mejora significativamente la estética del mockup. Establece un estándar de UI basado en componentes para el desarrollo de futuros módulos.

## [2026-03-30] Nueva Identidad Visual: "Purple Premium" (Mockup)
- **Estatus:** Aceptado.
- **Contexto:** Se solicita una evolución estética hacia una paleta más vibrante y moderna, alejándose del verde inicial.
- **Paleta de Colores (Nueva)**: 
  - Primario: `#B39DDB` (Light Purple)
  - Fondo: `#1A0026` (Deep Indigo)
  - Texto: `#FEF4EC` (Warm Cream / Off-white)
- **Implementación**: Migración de variables CSS en `styles.scss` y actualización de componentes `Login` y `Dashboard`.
- **Efectos**: Se introduce glassmorphism (transparencias con desenfoque) y degradados radiales para una apariencia más sofisticada.
- **Consecuencia:** Mejora el impacto visual inicial del mockup y define la guía de estilos para los próximos módulos de la Fase 1.

## [2026-04-06] Corrección de Visibilidad en Título e Inputs (Mockup - Revisado)
- **Estatus:** Aceptado.
- **Contexto:** Se detectó que el título "SYNARA" y el texto de los inputs del login eran invisibles por heredar el color blanco (`primary`) en fondos claros.
- **Decisión:** 
  1. Cambiar `.brand-title` a `var(--synara-card)` (#51338A).
  2. Forzar `color` y `-webkit-text-fill-color` a un color oscuro (`#2C003E`) en todos los inputs.
  3. Incrementar el contraste de los placeholders.
- **Consecuencia:** Garantiza la visibilidad total de la marca y de los datos ingresados en cualquier navegador, sin depender únicamente de la herencia del tema global.

## [2026-04-06] Simplificación y Rediseño del Módulo de Usuarios
- **Estatus:** Aceptado.
- **Contexto:** Se requiere una interfaz más limpia para la gestión de usuarios, eliminando elementos de monitoreo secundarios (stats/logs) para priorizar el acceso a perfiles individuales.
- **Decisión:** Rediseñar el dashboard para mostrar una única tabla interactiva de usuarios con acceso detectado, permitiendo navegar hacia perfiles detallados mediante popups.
- **Consecuencia:** Facilita la administración individual de perfiles y prepara el terreno para la gestión de datos maestros en el sistema final.
