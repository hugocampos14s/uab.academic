# UAB Academic System - Frontend

Frontend para el Sistema Integral de Gestión Académica de la Universidad Adventista de Bolivia.

## Tecnologías

- **Framework**: React 18
- **Build Tool**: Vite
- **Estilos**: Tailwind CSS
- **Enrutamiento**: React Router v6
- **Estado**: Zustand
- **Cliente HTTP**: Axios
- **Iconos**: Lucide React

## Instalación

### Requisitos Previos

- Node.js v16+
- npm o yarn

### Pasos

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Configurar variables de entorno**:
   ```bash
   cp .env.example .env.local
   ```
   Edita `.env.local` con tu configuración.

3. **Iniciar servidor de desarrollo**:
   ```bash
   npm run dev
   ```

   El servidor estará disponible en `http://localhost:5173`

4. **Compilar para producción**:
   ```bash
   npm run build
   ```

   Los archivos compilados se ubicarán en la carpeta `dist`

## Estructura de Carpetas

```
src/
├── components/           # Componentes reutilizables
│   ├── teacher/         # Componentes del portal docentes
│   ├── student/         # Componentes del portal estudiantes
│   ├── admin/           # Componentes del panel admin
│   └── common/          # Componentes compartidos
├── pages/               # Páginas principales
├── store/               # Estado global (Zustand)
├── hooks/               # Hooks personalizados
├── utils/               # Funciones auxiliares
├── styles/              # Estilos globales
├── App.jsx              # Componente principal
└── main.jsx             # Punto de entrada
```

## Características

### Portal de Docentes (Fase 1)
- ✅ Login seguro con JWT
- ✅ Dashboard personalizado
- ✅ Gestión de asignaturas
- ✅ Información del Modelo Educativo
- ✅ Calendario académico
- ✅ Protocolos de responsabilidades

### Portal de Estudiantes (Fase 2)
- ⏳ Visualización de calificaciones
- ⏳ Tickets de salida (retroalimentación)
- ⏳ Comunicación con docentes

### Panel Administrativo (Fase 3)
- ⏳ Gestión de usuarios
- ⏳ Gestión de programas
- ⏳ Gestión de calendario
- ⏳ Reportes y análisis

## Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Inicia servidor de desarrollo

# Producción
npm run build        # Compila para producción
npm run preview      # Preview de la build

# Calidad
npm run lint         # Ejecuta ESLint
```

## Variables de Entorno

```
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME="UAB Academic System"
```

## Despliegue

### Vercel (Recomendado)

1. Conecta tu repositorio en [Vercel](https://vercel.com)
2. Configura las variables de entorno
3. Vercel desplegará automáticamente

### Render

1. Conecta tu repositorio en [Render](https://render.com)
2. Selecciona "Static Site"
3. Build command: `npm run build`
4. Publish directory: `dist`

## Documentación Adicional

- [Componentes](./docs/components.md)
- [Estado (Zustand)](./docs/state-management.md)
- [Diseño y Estilos](./docs/styling.md)

## Licencia

MIT
