# API CONTRACTS

> ⚠️ INSTRUCCIONES PARA EL AGENTE
> Este documento es la fuente oficial del contrato entre frontend y backend.
> Toda interacción de datos en el mockup debe estar registrada aquí.
>
> En Fase 2 este documento será usado para generar controllers,
> services, DTOs, migraciones y seeders en backend-final.
>
> No cambiar el formato.

---

# 📌 Convenciones Globales

Base URL: /api  
Formato de respuesta paginada:
{
  page: number,
  pageSize: number,
  total: number,
  items: []
}

---

# 📌 Convención de errores

- 400 → Validación
- 401 → No autenticado
- 403 → Sin permisos
- 404 → No encontrado
- 409 → Conflicto
- 500 → Error interno

---

# 📦 RESOURCE (PLANTILLA)

## Resource: <nombre-recurso>

### Modelos TypeScript
- InterfaceName
  - id: string
  - ...

### DTOs esperados (.NET)
- ResourceDto
- CreateResourceRequest
- UpdateResourceRequest

---

## ENDPOINT (PLANTILLA)

### METHOD /api/resource

Descripción:

Auth: Public | Authenticated | Role-based  
Mock Source: backend-mock | MSW  

Query Params:
- search?
- page?
- pageSize?

Request Body:
{}

Response:
{}

Validaciones:
- regla

Errores:
- 400
- 401
- 403
- 404
- 500

Notas técnicas:
- Ordenamiento
- Latencia simulada
- Campos calculados

---

# 📦 Resource: Examples

### Modelos TypeScript
- ExampleItem
  - id: string
  - name: string
  - status: string
  - createdAt: string

### DTOs esperados (.NET)
- ExampleDto
- CreateExampleRequest
- UpdateExampleRequest

---

### GET /api/examples

Auth: Authenticated  
Mock Source: backend-mock  

Response:
{
  "page": 1,
  "pageSize": 10,
  "total": 50,
  "items": []
}

Errores:
- 401
- 500

---

# 📦 Resource: Auth

### Modelos TypeScript
- LoginRequest
  - email: string
  - password: string
- AuthResponse
  - token: string
  - user: UserItem

### DTOs esperados (.NET)
- LoginRequestDto
- AuthResponseDto

---

### POST /api/auth/login

Descripción: Valida credenciales y retorna un token JWT (simulado en Fase 1).

Auth: Public  
Mock Source: backend-mock  

Request Body:
{
  "email": "string",
  "password": "string"
}

Response:
{
  "token": "string",
  "user": {
    "id": "uuid",
    "name": "string",
    "role": "string"
  }
}

---

### POST /api/users

Descripción: Registra un nuevo usuario con perfil detallado.

Auth: Public  
Mock Source: backend-mock  

Request Body:
{
  "firstName": "string",
  "lastName": "string",
  "email": "string",
  "age": number,
  "birthDate": "string",
  "favoriteFood": "string",
  "favoriteMusic": "string",
  "favoriteColor": "string",
  "likedContentTypes": "string[]",
  "phone": "string",
  "address": "string"
}

Response:
{
  "id": "uuid",
  "name": "string",
  "email": "string",
  "role": "user",
  "isActive": true
}

---

# 📦 Resource: Users

### Modelos TypeScript
- UserItem
  - id: string
  - name: string
  - email: string
  - lastLogin: string
- LoginLogItem
  - id: string
  - userId: string
  - userName: string
  - timestamp: string
  - success: boolean

### DTOs esperados (.NET)
- UserDto
- LoginLogDto
- RegisterUserRequest
  - firstName: string
  - lastName: string
  - email: string
  - age: number
  - birthDate: string
  - favoriteFood: string
  - favoriteMusic: string
  - favoriteColor: string
  - likedContentTypes: string[]
  - phone: string
  - address: string

---

### GET /api/users/login-logs

Descripción: Obtiene el historial de accesos al sistema.

Auth: Authenticated (Admin)  
Mock Source: backend-mock  

Response:
{
  "page": 1,
  "pageSize": 10,
  "total": 100,
  "items": [
    {
      "id": "1",
      "userId": "u1",
      "userName": "Juan Perez",
      "timestamp": "2024-03-24T10:00:00Z",
      "success": true
    }
  ]
}