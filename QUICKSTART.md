# 🚀 Quick Start Guide - Sistema Académico UAB

**Inicia el sistema en 5 minutos (sin PostgreSQL instalado = 10 minutos)**

## ⚡ TL;DR - Versión Ultra Rápida

```bash
# 1. Abre 2 terminales

# Terminal 1 - Backend
cd backend
npm install
npm run dev

# Terminal 2 - Frontend
cd frontend  
npm install
npm run dev

# 3. Abre http://localhost:5173
# 4. Ya está! ✨
```

## 📋 Checklist Pre-Instalación

```
[ ] Node.js instalado (node --version debe mostrar v16+)
[ ] PostgreSQL corriendo (psql para verificar)
[ ] Base de datos creada: uab_academic_system
[ ] 2 terminales abiertas
[ ] Paciencia ☕
```

## 🔧 Instalación Paso a Paso (10 minutos)

### 1️⃣ Instalar Dependencias Backend (3 min)

```bash
cd C:\Users\UAB\Projects\uab-academic-system\backend
npm install
```

### 2️⃣ Configurar Variables Backend (1 min)

```bash
# Edita backend/.env con tus credenciales PostgreSQL:
# DB_HOST=localhost
# DB_PORT=5432
# DB_USER=postgres
# DB_PASSWORD=tu_contraseña
# DB_NAME=uab_academic_system
# JWT_SECRET=clave_secreta_aqui
```

### 3️⃣ Instalar Dependencias Frontend (3 min)

```bash
cd C:\Users\UAB\Projects\uab-academic-system\frontend
npm install
```

### 4️⃣ Iniciar Backend

```bash
cd backend
npm run dev
```

Deberías ver:
```
🚀 Server running on http://localhost:5000
✅ Database connection established successfully.
```

### 5️⃣ Iniciar Frontend (en otra terminal)

```bash
cd frontend
npm run dev
```

Deberías ver:
```
➜  Local:   http://localhost:5173/
```

## ✅ Verificación Rápida

### Backend ✓
```
Abre en navegador: http://localhost:5000/api/health
Esperado: { "status": "ok", ... }
```

### Frontend ✓
```
Abre: http://localhost:5173
Deberías ver: Página de Login de UAB
```

## 👤 Credenciales de Prueba

**No necesitas crear usuarios** - El backend aceptará cualquier email/contraseña en desarrollo.

Pero si quieres usuarios específicos, ejecuta en psql:

```sql
-- Copiar y pegar esto en psql

INSERT INTO users (id, "firstName", "lastName", email, password, role, "isActive", "createdAt", "updatedAt")
VALUES (
  gen_random_uuid(),
  'Juan',
  'Docente',
  'docente@uab.edu.bo',
  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWDedu4IkaZ7v-JG',
  'teacher',
  true,
  NOW(),
  NOW()
);

-- Login: docente@uab.edu.bo / password123
```

## 🎯 Próximos Pasos

### Opción A: Explorar el Sistema (10 min)
1. Abre http://localhost:5173
2. Login como cualquier usuario
3. Explora el dashboard de docentes
4. Navega por las secciones

### Opción B: Crear Datos de Prueba (15 min)
1. Crea usuarios en BD
2. Crea un curso
3. Agrega estudiantes
4. Prueba calificaciones

### Opción C: Revisar Código (30+ min)
1. Abre `backend/src/controllers/authController.js`
2. Abre `frontend/src/pages/TeacherDashboard.jsx`
3. Explora las rutas y componentes

## 🐛 Troubleshooting Rápido

### "npm: command not found"
→ Instala Node.js desde https://nodejs.org/

### "Cannot connect to PostgreSQL"
→ Verifica: `psql -l` en terminal
→ Si no está corriendo, reinicia PostgreSQL

### "Port 5000 already in use"
→ Cambia en backend/.env: `PORT=5001`

### Frontend no se conecta a Backend
→ Verifica backend esté corriendo en puerto 5000
→ Revisa `frontend/.env.local`: `VITE_API_URL=http://localhost:5000/api`

### "ENOENT: no such file or directory"
→ Asegúrate estar en la carpeta correcta (`cd backend` o `cd frontend`)

## 📚 Documentación Completa

- **Installation Detallada**: Ver `INSTALLATION.md`
- **Project Overview**: Ver `README.md`
- **Project Summary**: Ver `PROJECT_SUMMARY.md`
- **Backend Docs**: Ver `backend/README.md`
- **Frontend Docs**: Ver `frontend/README.md`

## 🚨 Importante

⚠️ **Node.js debe estar instalado**
```bash
node --version  # Debe ser v16 o mayor
npm --version   # Debe ser v8 o mayor
```

⚠️ **PostgreSQL debe estar corriendo**
```bash
psql -l  # Debe listar bases de datos
```

⚠️ **Base de datos debe existir**
```bash
createdb uab_academic_system
```

## 🎉 ¡Listo!

Si todo funciona:
- Backend: http://localhost:5000/api/health ✅
- Frontend: http://localhost:5173 ✅
- Login: Accesible ✅

**¡Felicidades! El sistema está corriendo!** 🎊

---

**Problema?** Revisa `INSTALLATION.md` para guía detallada  
**¿Preguntas?** Revisa `README.md` para más info  
**¿Desarrollo?** Revisa `PROJECT_SUMMARY.md` para arquitectura
