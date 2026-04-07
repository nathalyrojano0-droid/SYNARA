# SYNARA — Repositorio Base

> **Sistema de dos fases: Mockup demostrativo + Proyecto Final.**
> Leer [`/docs/AI_AGENT_CONTEXT.md`](./docs/AI_AGENT_CONTEXT.md) antes de desarrollar.

---

## 📁 Estructura del Repositorio

| Carpeta | Propósito | Estado |
|---------|-----------|--------|
| `/docs` | Documentación estratégica persistente | ✅ Activo |
| `/frontend-mockup` | Angular mockup — Fase 1 | ✅ Activo |
| `/backend-mock` | JSON Server mock — Fase 1 | ✅ Activo |
| `/shared` | Recursos compartidos | ⬜ Pendiente |
| `/scripts` | Scripts de automatización | ⬜ Pendiente |
| `/frontend-base` | Proyecto Angular de referencia (⚠️ SOLO LECTURA) | ⬜ Vacío |
| `/backend-base` | Proyecto .NET de referencia (⚠️ SOLO LECTURA) | ⬜ Vacío |
| `/frontend-final` | Frontend productivo — Fase 2 | ⬜ Vacío |
| `/backend-final` | Backend productivo — Fase 2 | ⬜ Vacío |

---

## 📋 Requisitos Previos

- **Node.js** >= 18
- **npm** >= 9
- **Angular CLI** >= 17 (`npm install -g @angular/cli`)

---

## 🚀 Cómo Ejecutar el Proyecto

### 1️⃣ Backend Mock (JSON Server)

```bash
cd backend-mock
npm install
npm run start
```

✅ Servidor disponible en: **http://localhost:3001**

Endpoints disponibles:
- `http://localhost:3001/examples`
- `http://localhost:3001/users`

---

### 2️⃣ Frontend Mockup (Angular)

```bash
cd frontend-mockup
npm install
npm start
# o también: ng serve
```

✅ Aplicación disponible en: **http://localhost:4200**

---

### 3️⃣ Correr ambos al mismo tiempo

Abrir **dos terminales separadas**:

```bash
# Terminal 1
cd backend-mock && npm install && npm run start

# Terminal 2
cd frontend-mockup && npm install && npm start
```

---

## 🔗 Conexión Frontend → Backend Mock

El frontend está configurado para apuntar automáticamente al backend mock.

Archivo de configuración: `frontend-mockup/src/environments/environment.ts`

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3001'   // apunta al JSON Server
};
```

Todos los servicios Angular usan `environment.apiUrl` como URL base.

---

## 🔧 Troubleshooting

### Puerto 3001 ya en uso (backend-mock)
```bash
# Encontrar proceso usando el puerto:
netstat -ano | findstr :3001

# Terminar el proceso (reemplazar PID por el número encontrado):
taskkill /PID <PID> /F
```

### Puerto 4200 ya en uso (frontend)
```bash
# Correr en otro puerto:
ng serve --port 4201
```

### Error de CORS
El JSON Server por defecto permite todos los orígenes. Si hay problemas:
1. Verificar que el backend mock corre en `http://localhost:3001`
2. Verificar que `environment.apiUrl` apunta exactamente a `http://localhost:3001`
3. Si persiste, usar el script alternativo: `npm run start:cors`

### Angular no encuentra módulos
```bash
cd frontend-mockup
rm -rf node_modules
npm install
```

---

## 📝 Reglas de Documentación

> **Cada cambio en el código DEBE reflejarse en `/docs`:**

| Cambio | Documento a actualizar |
|--------|----------------------|
| Nuevo módulo Angular | `MODULE_REGISTRY.md` |
| Nuevo endpoint / recurso API | `API_CONTRACTS.md` |
| Módulo completado en Fase 1 | `MIGRATION_GUIDE.md` |
| Decisión técnica relevante | `DECISIONS.md` |

---

## 📚 Documentación

- [📋 Contexto para agentes IA](./docs/AI_AGENT_CONTEXT.md)
- [🗂️ Registro de módulos](./docs/MODULE_REGISTRY.md)
- [🔌 Contratos de API](./docs/API_CONTRACTS.md)
- [🔄 Guía de migración](./docs/MIGRATION_GUIDE.md)
- [🎯 Visión del proyecto](./docs/project-vision.md)
- [🏗️ Arquitectura objetivo](./docs/architecture-target.md)
- [📓 Decisiones técnicas](./docs/DECISIONS.md)
