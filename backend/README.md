# UAB Academic System - Backend

Backend para el Sistema Integral de Gestión Académica de la Universidad Adventista de Bolivia.

## Tecnologías

- **Runtime**: Node.js
- **Framework**: Express.js
- **Base de Datos**: PostgreSQL
- **ORM**: Sequelize
- **Autenticación**: JWT + bcryptjs
- **Hosting**: Railway.app

## Instalación

### Requisitos Previos

- Node.js v16+ 
- npm o yarn
- PostgreSQL 12+

### Pasos

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Configurar variables de entorno**:
   ```bash
   cp .env.example .env
   ```
   Edita `.env` con tu configuración de PostgreSQL y otras variables.

3. **Crear la base de datos**:
   ```bash
   # Crear base de datos PostgreSQL
   createdb uab_academic_system
   ```

4. **Ejecutar migraciones** (si las hay):
   ```bash
   npm run migrate
   ```

5. **Iniciar servidor**:
   ```bash
   # Desarrollo (con hot-reload)
   npm run dev

   # Producción
   npm start
   ```

El servidor estará disponible en `http://localhost:5000`

## Estructura de Carpetas

```
src/
├── config/          # Configuración (base de datos, etc.)
├── controllers/     # Lógica de negocio
├── models/          # Modelos de Sequelize
├── routes/          # Rutas de API
├── middleware/      # Middleware (autenticación, validación)
├── utils/           # Funciones auxiliares
└── app.js           # Configuración principal de Express
```

## API Endpoints

### Autenticación
- `POST /api/auth/login` - Login de usuario
- `POST /api/auth/register` - Registro de usuario
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Obtener usuario actual
- `PUT /api/auth/password` - Cambiar contraseña

### Cursos
- `GET /api/courses` - Obtener cursos del docente
- `GET /api/courses/:courseId` - Obtener curso específico
- `POST /api/courses` - Crear curso
- `PUT /api/courses/:courseId` - Actualizar curso
- `DELETE /api/courses/:courseId` - Eliminar curso

### Calificaciones
- `GET /api/grades/course/:courseId` - Obtener calificaciones de un curso
- `GET /api/grades/course/:courseId/student/:studentId` - Obtener calificación final
- `POST /api/grades` - Crear calificación
- `PUT /api/grades/:gradeId` - Actualizar calificación
- `DELETE /api/grades/:gradeId` - Eliminar calificación

### Tickets de Salida
- `POST /api/exit-tickets` - Crear ticket de salida (estudiante)
- `GET /api/exit-tickets/my-tickets` - Obtener mis tickets (estudiante)
- `GET /api/exit-tickets/course/:courseId` - Obtener tickets del curso (docente)
- `GET /api/exit-tickets/course/:courseId/analysis` - Análisis de tickets
- `GET /api/exit-tickets/course/:courseId/export` - Exportar a CSV

## Variables de Entorno

```
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=uab_academic_system
JWT_SECRET=your_secret_key
JWT_EXPIRE=24h
FRONTEND_URL=http://localhost:5173
```

## Testing

```bash
npm test
```

## Despliegue en Railway

1. Crear cuenta en [Railway.app](https://railway.app)
2. Conectar repositorio GitHub
3. Agregar variables de entorno
4. Railway desplegará automáticamente

## Documentación Adicional

- [Estructura de Base de Datos](./docs/database-schema.md)
- [Guía de API](./docs/api-guide.md)
- [Desarrollo Local](./docs/development.md)

## Licencia

MIT
