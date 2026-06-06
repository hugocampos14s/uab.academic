# Guía de Instalación - Sistema Integral de Gestión Académica UAB

Esta guía te ayudará a instalar y ejecutar el sistema completo en tu máquina local.

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalados:

1. **Node.js v16 o superior**
   - Descarga desde: https://nodejs.org/
   - Verifica: `node --version` y `npm --version`

2. **PostgreSQL 12 o superior**
   - Descarga desde: https://www.postgresql.org/download/
   - Durante la instalación, recuerda tu usuario y contraseña (por defecto: postgres)

3. **Git**
   - Descarga desde: https://git-scm.com/
   - Verifica: `git --version`

## 🚀 Instalación Paso a Paso

### Paso 1: Preparar la Base de Datos

Abre pgAdmin o línea de comandos de PostgreSQL:

```sql
-- Crear la base de datos
CREATE DATABASE uab_academic_system;

-- Crear usuario (opcional, si no quieres usar postgres)
CREATE USER uab_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE uab_academic_system TO uab_user;
```

### Paso 2: Clonar y Configurar el Backend

```bash
# Navega a la carpeta backend
cd C:\Users\UAB\Projects\uab-academic-system\backend

# Instala dependencias
npm install

# Copia el archivo de ejemplo de variables de entorno
cp .env.example .env
```

**Edita `.env` con tus valores**:
```
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=uab_academic_system
JWT_SECRET=mi_clave_secreta_muy_segura_aqui
JWT_EXPIRE=24h
FRONTEND_URL=http://localhost:5173
```

### Paso 3: Clonar y Configurar el Frontend

En una **nueva carpeta de terminal**:

```bash
# Navega a la carpeta frontend
cd C:\Users\UAB\Projects\uab-academic-system\frontend

# Instala dependencias
npm install

# Copia el archivo de ejemplo de variables de entorno
cp .env.example .env.local
```

**Edita `.env.local`**:
```
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME="UAB Academic System"
```

### Paso 4: Iniciar los Servidores

**En la Terminal 1 (Backend)**:
```bash
cd C:\Users\UAB\Projects\uab-academic-system\backend
npm run dev
```

Deberías ver algo como:
```
🚀 Server running on http://localhost:5000
✅ Database connection established successfully.
```

**En la Terminal 2 (Frontend)**:
```bash
cd C:\Users\UAB\Projects\uab-academic-system\frontend
npm run dev
```

Deberías ver algo como:
```
  VITE v5.0.0  ready in 234 ms

  ➜  Local:   http://localhost:5173/
```

## ✅ Verificar la Instalación

1. **Backend Health Check**:
   Abre en tu navegador: http://localhost:5000/api/health
   
   Deberías ver:
   ```json
   {
     "status": "ok",
     "message": "UAB Academic System Backend is running",
     "timestamp": "2026-06-05T..."
   }
   ```

2. **Frontend**:
   Abre: http://localhost:5173
   
   Deberías ver la página de login de UAB

## 👤 Crear Usuarios de Prueba

Necesitarás acceso a la base de datos para crear usuarios de prueba. Usa pgAdmin o psql:

```sql
-- Conectar a la base de datos
psql -U postgres -d uab_academic_system

-- Insertar usuario docente
INSERT INTO users (id, "firstName", "lastName", email, password, role, "isActive", "createdAt", "updatedAt")
VALUES (
  gen_random_uuid(),
  'Juan',
  'Pérez',
  'juan.perez@uab.edu.bo',
  -- Password: 'password123' (hasheado con bcryptjs)
  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWDedu4IkaZ7v-JG',
  'teacher',
  true,
  NOW(),
  NOW()
);

-- Insertar usuario estudiante
INSERT INTO users (id, "firstName", "lastName", email, password, role, "carneNumber", "isActive", "createdAt", "updatedAt")
VALUES (
  gen_random_uuid(),
  'María',
  'González',
  'maria.gonzalez@uab.edu.bo',
  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWDedu4IkaZ7v-JG',
  'student',
  '20241001',
  true,
  NOW(),
  NOW()
);

-- Insertar usuario administrador
INSERT INTO users (id, "firstName", "lastName", email, password, role, "isActive", "createdAt", "updatedAt")
VALUES (
  gen_random_uuid(),
  'Carlos',
  'López',
  'carlos.lopez@uab.edu.bo',
  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWDedu4IkaZ7v-JG',
  'admin',
  true,
  NOW(),
  NOW()
);
```

**Credenciales para Login**:
- Email: `juan.perez@uab.edu.bo` / Contraseña: `password123` (Docente)
- Email: `maria.gonzalez@uab.edu.bo` / Contraseña: `password123` (Estudiante)
- Email: `carlos.lopez@uab.edu.bo` / Contraseña: `password123` (Administrador)

## 🐛 Solución de Problemas

### Error: "ECONNREFUSED" - No se puede conectar a la base de datos

**Solución**:
- Verifica que PostgreSQL esté corriendo
- Revisa que el archivo `.env` tenga las credenciales correctas
- Asegúrate que la base de datos existe: `psql -l`

### Error: "Port 5000 is already in use"

**Solución**:
- Cambiar puerto en `.env`: `PORT=5001`
- O detener el proceso que usa puerto 5000

### Error: "npm: command not found"

**Solución**:
- Reinstala Node.js desde https://nodejs.org/
- Reinicia la terminal después de instalar

### Frontend no se conecta al Backend

**Solución**:
- Verifica que `VITE_API_URL` en `.env.local` apunta a `http://localhost:5000/api`
- Asegúrate que backend está corriendo en puerto 5000
- Verifica CORS en `src/app.js` del backend

## 📦 Scripts Disponibles

### Backend
```bash
npm run dev      # Desarrollar (con nodemon)
npm start        # Producción
npm test         # Tests
npm run migrate  # Migraciones de BD
```

### Frontend
```bash
npm run dev      # Desarrollar (con Vite)
npm run build    # Compilar para producción
npm run preview  # Previsualizar build
npm run lint     # Linter (ESLint)
```

## 🎯 Próximos Pasos

Una vez que esté funcionando:

1. **Familiarizarse con la interfaz**: Explora el dashboard de docentes
2. **Crear cursos de prueba**: Desde el panel de docentes
3. **Probar funcionalidades**: Calificaciones, tickets de salida, etc.
4. **Preparar datos reales**: Importar docentes y estudiantes de la UAB

## 📚 Documentación Adicional

- [README Principal](./README.md)
- [Backend README](./backend/README.md)
- [Frontend README](./frontend/README.md)

## 💬 Soporte

Si tienes problemas:
1. Revisa los logs en las terminales
2. Verifica que todas las dependencias están instaladas
3. Consulta la documentación en cada carpeta

---

¡Felicitaciones! El sistema debería estar listo para usar. 🎉
