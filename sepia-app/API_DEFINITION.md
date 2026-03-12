# API Definition - Notes Service

Esta documentación describe los endpoints necesarios para el servicio de notas.

**Base URL:** `http://localhost:3000/api`

**Autenticación:** Todos los endpoints requieren un token de autenticación en el header:
```
Authorization: Bearer <token>
```

---

## 1. Obtener todas las notas

Obtiene la lista completa de notas del usuario autenticado.

### Endpoint
```
GET /notes
```

### Headers
```
Authorization: Bearer <token>
Content-Type: application/json
```

### Response (200 OK)
```json
{
  "notes": [
    {
      "id": "string",
      "title": "string",
      "content": "string",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ],
  "total": 10
}
```

### Error Responses
- **401 Unauthorized**: Token inválido o ausente
```json
{
  "message": "No autorizado"
}
```

- **500 Internal Server Error**: Error del servidor
```json
{
  "message": "Error al obtener las notas"
}
```

---

## 2. Obtener una nota por ID

Obtiene los detalles de una nota específica.

### Endpoint
```
GET /notes/:id
```

### Headers
```
Authorization: Bearer <token>
Content-Type: application/json
```

### Path Parameters
- `id` (string, required): ID de la nota

### Response (200 OK)
```json
{
  "id": "string",
  "title": "string",
  "content": "string",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

### Error Responses
- **401 Unauthorized**: Token inválido o ausente
```json
{
  "message": "No autorizado"
}
```

- **404 Not Found**: Nota no encontrada
```json
{
  "message": "Nota no encontrada"
}
```

- **403 Forbidden**: La nota no pertenece al usuario
```json
{
  "message": "No tienes permiso para acceder a esta nota"
}
```

---

## 3. Crear una nueva nota

Crea una nueva nota para el usuario autenticado.

### Endpoint
```
POST /notes
```

### Headers
```
Authorization: Bearer <token>
Content-Type: application/json
```

### Request Body
```json
{
  "title": "string",
  "content": "string"
}
```

### Body Parameters
- `title` (string, optional): Título de la nota. Puede estar vacío.
- `content` (string, optional): Contenido de la nota. Puede estar vacío.

### Response (201 Created)
```json
{
  "id": "string",
  "title": "string",
  "content": "string",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

### Error Responses
- **400 Bad Request**: Datos inválidos
```json
{
  "message": "Datos inválidos"
}
```

- **401 Unauthorized**: Token inválido o ausente
```json
{
  "message": "No autorizado"
}
```

- **500 Internal Server Error**: Error del servidor
```json
{
  "message": "Error al crear la nota"
}
```

---

## 4. Actualizar una nota

Actualiza una nota existente. Solo se actualizan los campos proporcionados.

### Endpoint
```
PUT /notes/:id
```

### Headers
```
Authorization: Bearer <token>
Content-Type: application/json
```

### Path Parameters
- `id` (string, required): ID de la nota a actualizar

### Request Body
```json
{
  "title": "string",
  "content": "string"
}
```

### Body Parameters
- `title` (string, optional): Nuevo título de la nota
- `content` (string, optional): Nuevo contenido de la nota
- Al menos uno de los campos debe estar presente

### Response (200 OK)
```json
{
  "id": "string",
  "title": "string",
  "content": "string",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T11:45:00.000Z"
}
```

**Nota:** El campo `updatedAt` debe actualizarse automáticamente en el servidor.

### Error Responses
- **400 Bad Request**: Datos inválidos
```json
{
  "message": "Datos inválidos"
}
```

- **401 Unauthorized**: Token inválido o ausente
```json
{
  "message": "No autorizado"
}
```

- **404 Not Found**: Nota no encontrada
```json
{
  "message": "Nota no encontrada"
}
```

- **403 Forbidden**: La nota no pertenece al usuario
```json
{
  "message": "No tienes permiso para modificar esta nota"
}
```

---

## 5. Eliminar una nota

Elimina una nota existente.

### Endpoint
```
DELETE /notes/:id
```

### Headers
```
Authorization: Bearer <token>
Content-Type: application/json
```

### Path Parameters
- `id` (string, required): ID de la nota a eliminar

### Response (204 No Content)
Sin cuerpo de respuesta.

### Error Responses
- **401 Unauthorized**: Token inválido o ausente
```json
{
  "message": "No autorizado"
}
```

- **404 Not Found**: Nota no encontrada
```json
{
  "message": "Nota no encontrada"
}
```

- **403 Forbidden**: La nota no pertenece al usuario
```json
{
  "message": "No tienes permiso para eliminar esta nota"
}
```

---

## Notas adicionales

1. **Formato de fechas**: Todas las fechas deben estar en formato ISO 8601 (UTC): `YYYY-MM-DDTHH:mm:ss.sssZ`

2. **IDs**: Los IDs de las notas deben ser strings únicos. Se recomienda usar UUIDs o IDs generados por la base de datos.

3. **Ordenamiento**: El endpoint GET /notes puede devolver las notas ordenadas por `updatedAt` descendente (más recientes primero) para facilitar la visualización en el frontend.

4. **Validación**: 
   - Los campos `title` y `content` pueden estar vacíos
   - No hay límite máximo de caracteres especificado, pero se recomienda validar en el backend

5. **Seguridad**: 
   - Todos los endpoints deben verificar que el usuario autenticado solo pueda acceder a sus propias notas
   - El token JWT debe validarse en cada request

