# Sistema Integral de Gestión Académica - UAB

**Universidad Adventista de Bolivia - Dirección de Postgrado**

Un sistema web completo para la gestión académica de programas de Postgrado, Diplomados, Cursos de Formación Continua y Programas Complementarios de la Universidad Adventista de Bolivia.

## 📋 Descripción del Proyecto

Este sistema centraliza toda la información académica necesaria para docentes y estudiantes:

- **Portal de Docentes**: Gestión de asignaturas, calificaciones, syllabus, tickets de salida
- **Portal de Estudiantes**: Visualización de calificaciones, envío de retroalimentación
- **Panel Administrativo**: Gestión de usuarios, programas, calendarios, reportes
- **Modelo Educativo**: Información sobre la filosofía adventista y enfoque por competencias
- **Calendario Académico**: Fechas importantes, feriados, hitos académicos
- **Protocolos**: Responsabilidades de docentes y estudiantes

## 🚀 Stack Tecnológico

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Base de Datos**: PostgreSQL + Sequelize ORM
- **Autenticación**: JWT + bcryptjs
- **Hosting**: Railway.app

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **UI Framework**: Tailwind CSS
- **Estado**: Zustand
- **HTTP Client**: Axios
- **Hosting**: Vercel o Render

## 📦 Estructura del Proyecto

```
uab-academic-system/
├── backend/
│   ├── src/
│   │   ├── config/         # Configuración (base de datos)
│   │   ├── controllers/    # Lógica de negocio
│   │   ├── models/         # Modelos Sequelize
│   │   ├── routes/         # Rutas API
│   │   ├── middleware/     # Autenticación, validación
│   │   └── app.js          # Aplicación Express
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
└── frontend/
    ├── src/
    │   ├── components/     # Componentes React
    │   ├── pages/          # Páginas principales
    │   ├── store/          # Estado global (Zustand)
    │   ├── App.jsx         # Componente raíz
    │   ├── main.jsx        # Punto de entrada
    │   └── index.css       # Estilos globales
    ├── public/             # Assets estáticos
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── .env.example
    └── README.md
```

## 🛠️ Instalación y Configuración

### Requisitos Previos

- Node.js v16+
- PostgreSQL 12+
- Git

### Pasos de Instalación

#### 1. Clonar el repositorio

```bash
git clone <repository-url>
cd uab-academic-system
```

#### 2. Configurar Backend

```bash
cd backend
cp .env.example .env
npm install
```

Edita `.env` con tu configuración de PostgreSQL:
```
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=uab_academic_system
JWT_SECRET=your_secret_key
```

#### 3. Configurar Frontend

```bash
cd ../frontend
cp .env.example .env.local
npm install
```

Edita `.env.local`:
```
VITE_API_URL=http://localhost:5000/api
```

#### 4. Crear Base de Datos

```bash
createdb uab_academic_system
```

#### 5. Iniciar Servidores

En dos terminales diferentes:

**Terminal 1 - Backend**:
```bash
cd backend
npm run dev
# Servidor disponible en http://localhost:5000
```

**Terminal 2 - Frontend**:
```bash
cd frontend
npm run dev
# Aplicación disponible en http://localhost:5173
```

## 👥 Usuarios de Prueba

Después de iniciarlizar el sistema, puedes crear usuarios con estos roles:

- **Docente**: `email@uab.edu.bo` / `password`
- **Estudiante**: `student@uab.edu.bo` / `password`
- **Administrador**: `admin@uab.edu.bo` / `password`

## 📅 Fases de Desarrollo

### Fase 1: Portal de Docentes (Semanas 1-2) ✅ En Progreso
- [x] Infraestructura base (Backend + Frontend)
- [x] Autenticación y login
- [x] Dashboard de docentes
- [x] Gestión de asignaturas
- [x] Sistema de calificaciones
- [x] Tickets de salida
- [x] Información centralizada (Modelo Educativo, Calendario, Protocolos)

### Fase 2: Portal de Estudiantes (Semana 3) ⏳ Próxima
- [ ] Login de estudiantes
- [ ] Dashboard de estudiantes
- [ ] Visualización de calificaciones
- [ ] Envío de tickets de salida
- [ ] Comunicación con docentes

### Fase 3: Panel Administrativo (Semana 4+) ⏳ Próxima
- [ ] CRUD de usuarios
- [ ] Gestión de programas y semestres
- [ ] Gestión de calendario académico
- [ ] Reportes y análisis
- [ ] Gestión de contenido estático

### Fase 4: Integraciones y Mejoras (Variable) ⏳ Próxima
- [ ] Google Calendar API
- [ ] Google Classroom API
- [ ] Notificaciones por email
- [ ] Análisis predictivo

## 🔌 APIs Disponibles

### Autenticación
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Registro
- `GET /api/auth/me` - Obtener usuario actual
- `PUT /api/auth/password` - Cambiar contraseña

### Cursos
- `GET /api/courses` - Obtener mis cursos
- `POST /api/courses` - Crear curso
- `PUT /api/courses/:id` - Actualizar curso
- `DELETE /api/courses/:id` - Eliminar curso

### Calificaciones
- `GET /api/grades/course/:courseId` - Obtener calificaciones
- `POST /api/grades` - Crear calificación
- `PUT /api/grades/:id` - Actualizar calificación
- `DELETE /api/grades/:id` - Eliminar calificación

### Tickets de Salida
- `POST /api/exit-tickets` - Crear ticket
- `GET /api/exit-tickets/course/:courseId` - Obtener tickets
- `GET /api/exit-tickets/course/:courseId/analysis` - Análisis

## 🚢 Despliegue en Producción

### Backend (Railway)

1. Crear cuenta en [Railway.app](https://railway.app)
2. Conectar repositorio GitHub
3. Agregar variables de entorno
4. Despliegue automático

### Frontend (Vercel)

1. Crear cuenta en [Vercel](https://vercel.com)
2. Conectar repositorio GitHub
3. Configurar variables de entorno
4. Despliegue automático

## 📚 Documentación

- [Backend Documentation](./backend/README.md)
- [Frontend Documentation](./frontend/README.md)
- [API Documentation](./docs/API.md)
- [Database Schema](./docs/DATABASE.md)

## 👥 Contactos Principales

- **Director General**: Dr. Milton Chuquimia
- **Director Académico**: Ing. Hugo Campos
- **Coordinadora de IT**: Ing. Assiel Quispe
- **Asistente Administrativo**: Lic. Lizeth Montecinos

## ✨ Características Principales

✅ Autenticación segura con JWT
✅ Gestión completa de calificaciones
✅ Tickets de salida para retroalimentación
✅ Información del Modelo Educativo
✅ Calendario académico interactivo
✅ Protocolos de responsabilidades
✅ Interfaz responsive y moderna
✅ Exportación de datos (CSV)
✅ Base de datos relacional robusta
✅ Hosting gratuito sin tarjeta de crédito

## 🔒 Seguridad

- Contraseñas hasheadas con bcryptjs
- Tokens JWT con expiración
- Validación en lado del servidor
- SQL injection prevention con ORM
- CORS configurado
- Variables de entorno sensibles protegidas

## 📝 Licencia

MIT License - Todos los derechos reservados © 2026 Universidad Adventista de Bolivia

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📧 Soporte

Para soporte técnico, contacta a:
- Email: soporte@uab.edu.bo
- Teams: Canal de Postgrado
- Teléfono: +591 (area code) extensión

---

**Última actualización**: Junio 2026  
**Versión**: 1.0.0-beta
