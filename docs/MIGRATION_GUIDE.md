# MIGRATION GUIDE

> ⚠️ INSTRUCCIONES PARA EL AGENTE
> Este documento define cómo migrar de:
> FASE 1 → Mockup
> FASE 2 → Proyecto Final
>
> frontend-base y backend-base son SOLO referencia.
> Nunca deben modificarse.
>
> frontend-final y backend-final deben generarse usando:
> - Lógica funcional documentada en /docs
> - Estándares técnicos definidos en los proyectos base

---

# 🔁 Resumen de Fases

## Fase 1 – Mockup
- frontend-mockup
- backend-mock
- Validación UX y flujos
- Simulación de contratos

## Fase 2 – Final
- frontend-final
- backend-final
- Implementación real
- Migraciones y seeders
- Seguridad real
- Validaciones backend

---

# ✅ Checklist Global de Migración

- [ ] Contratos implementados en backend-final
- [ ] DTOs creados
- [ ] Controllers creados
- [ ] Services creados
- [ ] Repositories creados
- [ ] Migraciones creadas
- [ ] Seeders creados
- [ ] Frontend-final consume endpoints reales
- [ ] Manejo de errores estándar
- [ ] Auth y autorización implementadas
- [ ] Documentación actualizada

---

# 🔄 Mapeo por Módulo (PLANTILLA)

## Módulo: <nombre>

### Estado actual
Mockup | Listo | Migrado parcial | Migrado completo

---

### Elementos Mock
- Rutas:
- Componentes:
- Servicios:
- Modelos:

---

### Backend-Final a crear
- Entidades:
- DTOs:
- Controllers:
- Services:
- Repositories:
- Migraciones:
- Seeders:

---

### Frontend-Final a crear
- Servicios HTTP reales
- Ajustar modelos a DTO
- Implementar interceptors estándar
- Aplicar patrón definido en frontend-base

---

### Tabla de mapeo

| Mock | Final | Notas |
|------|-------|------|
| MockService | RealService | |

---

## Módulo: Usuarios

### Estado actual
Mockup

---

### Elementos Mock
- Rutas: /users
- Componentes: UserDashboardComponent (Interactive Table + Popup)
- Servicios: UsersService (mock)
- Modelos: User, LoginLog

---

### Backend-Final a crear
- Entidades: User, LoginLog
- DTOs: LoginRequest, AuthResponse, UserDto, LoginLogDto
- Controllers: AuthController, UsersController
- Services: IAuthService, IUsersService
- Repositories: IUserRepository, ILoginLogRepository
- Migraciones: CreateUsersTable, CreateLoginLogsTable
- Seeders: DefaultAdminSeeder

---

### Frontend-Final a crear
- Servicios HTTP reales usando HttpClient
- JWT Interceptor para enviar el token
- Guards para protección de rutas (AuthGuard, AdminGuard)

---

### Tabla de mapeo

| Mock | Final | Notas |
|------|-------|------|
| AuthService (local storage) | AuthService (API + Token) | Cambia manejo de persistencia |
| DevExtreme (Mockup Theme) | DevExtreme (Final Theme / Custom UI) | Mantener coherencia visual con Purple Premium |
| CSS Variables (styles.scss) | Global CSS (.NET Final) | Migrar variables --synara-* (B39DDB, 2C003E, FEF4EC) y corrección de color de texto en inputs |
| glassmorphism (login/cards) | Final Styling (SCSS/Tailwind) | Mantener efectos de desenfoque y transparencias |
| Sign Up Flow (Mock) | User Registration (.NET Identity) | Implementar validaciones reales |
| db.json (users) | SQL Server (Users) | Migrar data de prueba con perfil extendido |

---

### Riesgos
- Configuración de seguridad en .NET (Identity/JWT).
- Manejo de expiración de sesión.

---

### Riesgos
- ...
- ...