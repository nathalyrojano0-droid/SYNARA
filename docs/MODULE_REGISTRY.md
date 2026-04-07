# MODULE REGISTRY

> ⚠️ INSTRUCCIONES PARA EL AGENTE
> Este documento es el inventario funcional oficial del sistema.
> Cada vez que se cree, modifique o elimine un módulo, pantalla,
> ruta, componente o flujo, este documento DEBE actualizarse.
>
> No cambiar la estructura del documento.
> No eliminar secciones.
> Solo agregar o actualizar información.
>
> Este documento será utilizado en Fase 2 para generar
> frontend-final y backend-final.

---

# 📌 ÍNDICE DE MÓDULOS
(El agente debe mantener esta lista actualizada con enlaces internos)

- [Example](#módulo-example)
- [Usuarios](#módulo-usuarios)

---

# 🧩 MÓDULO (PLANTILLA)
> Copiar esta sección completa por cada nuevo módulo.

---

## MÓDULO: <nombre-modulo>

**Estado:** Mockup | Listo para migración | Migrado parcial | Migrado completo  
**Actor principal:** (rol del usuario)  
**Prioridad:** Alta | Media | Baja  

---

### 1️⃣ Propósito del módulo
Descripción clara del problema que resuelve y su objetivo dentro del sistema.

---

### 2️⃣ Alcance funcional
- Función principal 1
- Función principal 2
- Función secundaria

---

### 3️⃣ Pantallas y rutas

| Pantalla | Ruta | Descripción | Estados UI |
|----------|------|------------|------------|
| | | | loading / empty / error / success |

---

### 4️⃣ Componentes principales

| Componente | Ubicación | Responsabilidad | Inputs | Outputs/Eventos |
|------------|----------|----------------|--------|-----------------|
| | | | | |

---

### 5️⃣ Servicios involucrados

| Servicio | Ubicación | Responsabilidad | Métodos |
|----------|----------|----------------|---------|
| | | | |

---

### 6️⃣ Modelos / Interfaces (TypeScript)

| Modelo | Campos clave | Notas |
|--------|-------------|------|
| | | |

---

### 7️⃣ Dependencias y relaciones
- Depende de:
- Consume contratos:
- Publica eventos hacia:
- Relación con otros módulos:

---

### 8️⃣ Reglas de negocio
- Regla 1
- Regla 2
- Validaciones
- Casos borde

---

### 9️⃣ Checklist de demo (Fase 1)
- [ ] Listado funcional
- [ ] Crear
- [ ] Editar
- [ ] Eliminar o cambiar estado
- [ ] Manejo loading/empty/error
- [ ] Permisos si aplica

---

### 🔟 Notas para migración (Fase 2)
- Elementos temporales (mock):
- Servicios a reemplazar:
- Validaciones que pasarán al backend:
- Riesgos técnicos:
- Observaciones para arquitectura final:

---

# 🧪 MÓDULO: Example

**Estado:** Mockup  
**Actor principal:** Admin  
**Prioridad:** Baja  

### 1️⃣ Propósito del módulo
Ejemplo base para validar estructura modular.

### 2️⃣ Alcance funcional
- Listado demo
- Detalle demo

### 3️⃣ Pantallas y rutas

| Pantalla | Ruta | Descripción | Estados UI |
|----------|------|------------|------------|
| Example List | /example | Listado demo | loading/error |
| Example Detail | /example/:id | Detalle demo | loading/error |

### 🔟 Notas para migración (Fase 2)
- Reemplazar ExampleService mock por servicio HTTP real.

---

# 👥 MÓDULO: Usuarios

**Estado:** Mockup  
**Actor principal:** Admin / Usuario  
**Prioridad:** Alta  

---

### 1️⃣ Propósito del módulo
Gestionar el acceso al sistema bajo una identidad visual moderna ("Purple Premium") con efectos de glassmorphism, y monitorear la actividad de los usuarios (ingresos exitosos y fallidos).

---

### 2️⃣ Alcance funcional
- Autenticación (Login)
- Registro de nuevos usuarios (Sign Up) con captura de datos personales:
  - Nombre, Apellido, Edad, Fecha de Nacimiento, Comida/Música Favorita.
- Panel de control de accesos (Dashboard de usuarios)

---

### 3️⃣ Pantallas y rutas

| Pantalla | Ruta | Descripción | Estados UI |
|----------|------|------------|------------|
| Gestión de Usuarios | /users | Tabla interactiva de usuarios con acceso detectado | loading / empty |

---

### 4️⃣ Componentes principales

| Componente | Ubicación | Responsabilidad | Inputs | Outputs/Eventos |
|------------|----------|----------------|--------|-----------------|
| LoginComponent | /frontend-mockup/src/app/modules/users/login | Formulario de login (DevExtreme) | - | onLoginSuccess |
| UserDashboardComponent | /frontend-mockup/src/app/modules/users/dashboard | Lista de ingresos | - | - |

---

### 5️⃣ Servicios involucrados

| Servicio | Ubicación | Responsabilidad | Métodos |
|----------|----------|----------------|---------|
| AuthService | /frontend-mockup/src/app/core/services | Gestionar sesión | login(), logout(), isAuthenticated() |
| UsersService | /frontend-mockup/src/app/core/services | Consultar logs de acceso | getLoginLogs() |

---

### 6️⃣ Modelos / Interfaces (TypeScript)

| Modelo | Campos clave | Notas |
|--------|-------------|------|
| User | id, email, firstName, lastName, age, birthDate, favoriteFood, favoriteMusic, role, isActive | Información perfil extendido |
| LoginLog | id, userId, timestamp, success | Registro de ingresos |

---

### 7️⃣ Dependencias y relaciones
- Depende de: Mock Backend (db.json), DevExtreme (UI)
- Consume contratos: /api/auth/login, /api/users/login-logs
- Relación con otros módulos: Es la puerta de entrada para todos los módulos.

---

### 8️⃣ Reglas de negocio
- Solo usuarios activos pueden loguearse.
- Se debe registrar tanto el éxito como el fallo del login.

---

### 9️⃣ Checklist de demo (Fase 1)
- [x] Pantalla de login funcional (mock) - Corregida visibilidad de texto.
- [ ] Panel de usuarios con filtros (Ingresaron / No ingresaron)
- [ ] Simulación de estados de carga.

---

### 🔟 Notas para migración (Fase 2)
- Reemplazar simulación en AuthService por JWT real.
- Implementar Guards de Angular para proteger rutas.
- Las validaciones de credenciales pasarán al Backend (API).