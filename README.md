# apicrud

API REST para gestión de productos, construida con Node.js, Express y MongoDB.

## Arquitectura

```
apicrud/
├── index.js                  # Entrada principal, configuración de Express y conexión a MongoDB
├── modelos/
│   └── products.model.js     # Schema de Mongoose para productos
├── .env                      # Variables de entorno (no se sube al repositorio)
├── .env.example              # Plantilla de variables de entorno
└── package.json
```

El proyecto sigue una estructura monolítica simple: las rutas y la lógica están definidas directamente en `index.js`, conectándose a una base de datos MongoDB Atlas mediante Mongoose.

## Modelo de datos

Colección: `products`

| Campo       | Tipo    | Requerido | Descripción              |
|-------------|---------|-----------|--------------------------|
| name        | String  | Sí        | Nombre del producto      |
| quantity    | Number  | Sí        | Cantidad en inventario   |
| price       | Number  | Sí        | Precio del producto      |
| image       | String  | No        | URL de imagen            |
| createdAt   | Date    | Auto      | Fecha de creación        |
| updatedAt   | Date    | Auto      | Fecha de última edición  |

## Requisitos

- Node.js v18 o superior
- Cuenta en [MongoDB Atlas](https://cloud.mongodb.com) con un cluster activo

## Instalación y ejecución

1. Clonar el repositorio e instalar dependencias:

```bash
npm install
```

2. Crear el archivo `.env` basado en `.env.example`:

```bash
cp .env.example .env
```

3. Completar las variables en `.env`:

```
MONGODB_URI=mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/?appName=<AppName>
PORT=3000
```

4. Ejecutar el servidor:

```bash
# Producción
npm run serve

# Desarrollo (con hot reload)
npm run dev
```

El servidor estará disponible en `http://localhost:3000`.

## Endpoints

| Método | Ruta                  | Descripción                  |
|--------|-----------------------|------------------------------|
| GET    | /                     | Health check                 |
| GET    | /api/products         | Listar todos los productos   |
| GET    | /api/product/:id      | Obtener un producto por ID   |
| POST   | /api/products         | Crear un nuevo producto      |
| PUT    | /api/product/:id      | Actualizar un producto       |
| DELETE | /api/product/:id      | Eliminar un producto         |

### Ejemplo de body para POST / PUT

```json
{
  "name": "Producto de ejemplo",
  "quantity": 10,
  "price": 29.99,
  "image": "https://ejemplo.com/imagen.jpg"
}
```

## Posibles usos

- Backend para una tienda o catálogo de productos
- Base para un sistema de inventario
- API de práctica para consumir desde un frontend (React, Vue, etc.)
- Punto de partida para aprender patrones REST con Node.js y MongoDB

## Posibles mejoras

- **Separar rutas y controladores** en carpetas dedicadas (`routes/`, `controllers/`) para escalar mejor el proyecto
- **Validación de datos** con una librería como `zod` o `express-validator` antes de llegar a la base de datos
- **Autenticación** con JWT para proteger los endpoints de escritura
- **Paginación** en el endpoint `GET /api/products` para manejar grandes volúmenes de datos
- **Variables de entorno tipadas** con validación al inicio de la app para detectar configuraciones faltantes
- **Manejo centralizado de errores** con un middleware dedicado en lugar de bloques try/catch repetidos
- **Documentación automática** con Swagger/OpenAPI usando `swagger-jsdoc`
- **Tests** con Jest o Vitest para cubrir los endpoints principales
