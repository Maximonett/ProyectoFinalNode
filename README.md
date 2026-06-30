# Proyecto Final — API REST de Productos

API REST para administrar productos de una tienda, con autenticación mediante JWT y datos alojados en **Firestore (Firebase)**. Construida con Node.js + Express siguiendo una arquitectura en capas.

## Tecnologías

- **Node.js** con ESModules (`"type": "module"`)
- **Express** — servidor web
- **CORS** — peticiones de origen cruzado
- **body-parser** — parseo de JSON
- **dotenv** — variables de entorno
- **firebase** — conexión a Firestore
- **jsonwebtoken** — autenticación con JWT

## Arquitectura

Cada petición atraviesa las siguientes capas:

```
ruta → controlador → servicio → modelo → Firebase (Firestore)
```

```
ProyectoFinalNode/
├── index.js                  # Punto de entrada: servidor, CORS, body-parser, rutas, 404
├── .env                      # Variables de entorno (no se versiona)
├── package.json
└── src/
    ├── config/
    │   └── firebase.js       # Inicialización de Firebase y conexión a Firestore
    ├── routes/
    │   ├── products.routes.js
    │   └── auth.routes.js
    ├── controllers/
    │   ├── products.controller.js
    │   └── auth.controller.js
    ├── services/
    │   ├── products.service.js
    │   └── auth.service.js
    ├── models/
    │   └── products.model.js
    └── middlewares/
        └── auth.middleware.js # Verifica el Bearer token (JWT)
```

## Instalación

```bash
npm install
```

## Variables de entorno

Crear un archivo `.env` en la raíz con el siguiente formato:

```env
PORT=3000

# Firebase
apiKey=TU_API_KEY
authDomain=TU_AUTH_DOMAIN
projectId=TU_PROJECT_ID
storageBucket=TU_STORAGE_BUCKET
messagingSenderId=TU_MESSAGING_SENDER_ID
appId=TU_APP_ID

# JWT
JWT_SECRET=una_clave_secreta_larga
JWT_EXPIRES_IN=1h

# Usuario de prueba para el login
ADMIN_EMAIL=admin@tienda.com
ADMIN_PASSWORD=admin123
```

## Ejecución

```bash
npm run start
```

El servidor queda disponible en `http://localhost:3000`.

## Servidor en producción

La API está desplegada en Railway y se puede probar directamente en:

```
https://proyectofinalnode-production.up.railway.app
```

Todas las rutas de la sección **Endpoints** se acceden anteponiendo esa URL base.

## Autenticación

Las rutas de **creación** y **eliminación** de productos están protegidas. Para usarlas:

1. Hacé login en `POST /auth/login` con las credenciales del `.env`.
2. Usá el token devuelto en el header de las peticiones protegidas:

```
Authorization: Bearer <token>
```

## Endpoints

### Auth

| Método | Ruta | Descripción | Protegida |
|--------|------|-------------|-----------|
| POST | `/auth/login` | Valida credenciales y devuelve un Bearer token | No |

**Body:**
```json
{
  "email": "admin@tienda.com",
  "password": "admin123"
}
```

**Respuesta (200):**
```json
{ "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." }
```

### Productos

| Método | Ruta | Descripción | Protegida |
|--------|------|-------------|-----------|
| GET | `/api/products` | Devuelve todos los productos | No |
| GET | `/api/products/:id` | Devuelve el producto indicado | No |
| POST | `/api/products/create` | Crea un producto nuevo | Sí (Bearer token) |
| DELETE | `/api/products/:id` | Elimina el producto indicado | Sí (Bearer token) |

**Body para crear un producto:**
```json
{
  "nombre": "Camiseta Titular",
  "precio": 25000,
  "categoria": "indumentaria",
  "stock": 10
}
```

## Manejo de errores

| Código | Situación |
|--------|-----------|
| **400** | La petición tiene datos faltantes o inválidos |
| **401** | No se envió el token de autenticación |
| **403** | El token es inválido o expiró |
| **404** | Ruta no definida o recurso no encontrado |
| **500** | Error interno o el servicio de datos no responde |

## Ejemplos con cURL

```bash
# Login
curl -X POST https://proyectofinalnode-production.up.railway.app/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@tienda.com","password":"admin123"}'

# Listar productos
curl https://proyectofinalnode-production.up.railway.app/api/products

# Obtener un producto por id
curl https://proyectofinalnode-production.up.railway.app/api/products/<ID>

# Crear producto (requiere token)
curl -X POST https://proyectofinalnode-production.up.railway.app/api/products/create \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{"nombre":"Botines","precio":40000,"categoria":"calzado","stock":3}'

# Eliminar producto (requiere token)
curl -X DELETE https://proyectofinalnode-production.up.railway.app/api/products/<ID> \
  -H "Authorization: Bearer <TOKEN>"
```
