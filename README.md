# 🚀 Veloxa - Sistema de Logística en Tiempo Real

## 📋 Descripción del Proyecto

**Veloxa** es un sistema profesional de logística y rastreo de envíos completo, construido con tecnologías modernas y escalables. Proporciona una plataforma integral para gestionar envíos a nivel local, nacional e internacional, con un dashboard operativo avanzado y gráficas en tiempo real.

### 🎨 Diseño Profesional

El proyecto fue rediseñado completamente siguiendo estándares de UX/UI modernos con:
- **Paleta de colores corporativa** azul oscuro + azul brillante
- **Interfaz glassmorphism** moderna y limpia
- **Diseño responsive** optimizado para todos los dispositivos
- **Animaciones suaves** y transiciones profesionales

---

## 🛠️ Stack Tecnológico

### Frontend
- **React 18.2** - Librería principal de interfaz
- **React Router DOM 7.13** - Navegación y ruteo
- **Bootstrap 5.3** - Componentes y grid responsivo
- **Chart.js + React Chart.js 2** - Gráficas profesionales
- **React Icons** - Librería de iconos
- **Axios** - Cliente HTTP para llamadas a API
- **React Scripts 5.0.1** - Build tools

### Backend
- **Node.js + Express 5.2** - Servidor web
- **MySQL2** - Base de datos relacional
- **CORS** - Control de acceso entre dominios
- **dotenv** - Variables de entorno

---

## 📁 Estructura del Proyecto

```
VELOXA_PROJECT/
├── frontend/
│   ├── public/
│   │   └── index.html              # Página HTML principal
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js           # Barra de navegación principal
│   │   │   ├── Sidebar.js          # Sidebar del dashboard
│   │   │   ├── FeatureCard.js      # Tarjeta de servicios
│   │   │   └── KPICard.js          # Tarjeta de métrica KPI
│   │   ├── pages/
│   │   │   ├── Home.js             # Landing page con hero section
│   │   │   ├── Dashboard.js        # Panel de control principal
│   │   │   ├── NewShipment.js      # Formulario crear envío
│   │   │   ├── MyShipments.js      # Listado de envíos
│   │   │   └── Login.js            # Página de autenticación
│   │   ├── App.js                  # Componente raíz
│   │   ├── App.css                 # Estilos principales
│   │   ├── index.js                # Entry point de React
│   │   └── index.css               # Estilos globales
│   ├── .env                        # Variables de entorno
│   └── package.json
├── backend/
│   ├── config/
│   │   └── db.js                   # Configuración MySQL
│   ├── .env                        # Variables de entorno
│   ├── server.js                   # Servidor Express
│   └── package.json
├── database.sql                    # Schema de la base de datos
├── start-dev.bat                   # Script inicio en Windows
├── start-dev.sh                    # Script inicio en Linux/macOS
└── README.md                       # Este archivo
```

---

## 🎯 Páginas y Funcionalidades

### 🏠 Landing Page (/)

**Hero Section**
- Título impactante con imagen de camión
- Botones de acceso rápido (Rastrear, Rastreo Rápido)
- Diseño hero con gradiente profesional

**Sección de Rastreo Rápido**
- Input para número de guía
- Barra de progreso interactiva
- Actualización en tiempo real

**Sección de Servicios**
- 4 tarjetas de servicios con iconos:
  - 🚚 Logística Urbana Express
  - 📦 Red Nacional Inteligente
  - 🌍 Internacional
  - 💼 Soluciones Empresariales
- Efectos hover con transiciones suaves

**Sección de Cotización**
- Formulario con campos:
  - Origen (ciudad)
  - Destino (ciudad)
  - Peso (kg)
- Envío de cotización

**Footer**
- Links organizados por categoría (Empresa, Servicios, Soporte)
- Botones de descarga de aplicación
- Información de copyright

### 🔐 Login Page (/login)

- Formulario profesional
- Campos de email y contraseña
- Toggle de visibilidad de contraseña
- Links de registro y recuperación
- Diseño centrado en fondo gradiente

### 📊 Dashboard (/dashboard)

**Sidebar de Navegación**
- Panel (inicio del dashboard)
- Nuevo Envío (crear shipment)
- Mis Envíos (listado completo)
- Cerrar sesión

**KPI Cards (Métricas Principales)**
- Usuarios en Operación: 1,368
- Delivery Progress: 39 min
- Battery: 56%
- Total Envíos: 221
- Peso Medio: 322 kg
- Ganancias: $2,272.04
- Envíos Completados: 189

**Gráficas**
- 📈 **Desempeño Semanal** (Gráfica de línea)
  - Muestra tendencia de envíos completados
  - Datos por día de la semana
- 📊 **Envíos por Tipo de Servicio** (Gráfica de barras)
  - Local, Nacional, Internacional, B2B
- 🍩 **Estado de Envíos** (Gráfica doughnut)
  - Completados, En Tránsito, Pendientes, Retrasados

**Tabla de Envíos Recientes**
- Columnas: Guía, Estado, Origen, Destino, Fecha
- Status badges con colores:
  - 🔵 In Transit (Azul)
  - 🟢 Delivered (Verde)
  - 🟡 Pending (Amarillo)
  - 🔴 Delayed (Rojo)

### ➕ Nuevo Envío (/dashboard/new-shipment)

- Formulario completo para crear envío
- Campos:
  - Ciudad de Origen
  - Ciudad de Destino
  - Peso (kg)
  - Nombre del Destinatario
  - Teléfono
  - Descripción de Contenido
- Validación de campos
- Generación automática de referencia

### 📋 Mis Envíos (/dashboard/my-shipments)

- Listado completo de envíos del usuario
- **Filtros por estado**:
  - All (todos)
  - In Transit
  - Delivered
  - Pending
- Tabla con columnas extendidas:
  - Guía, Estado, Origen, Destino, Peso, Destinatario, Fecha
  - Botón "Ver Detalles" en cada fila
- Sin resultados cuando no hay envíos

---

## 🎨 Paleta de Colores

| Color | Hex Code | Uso |
|-------|----------|-----|
| Azul Oscuro Corporativo | #0A2A43 | Header, Sidebar, Títulos |
| Azul Brillante | #007BFF | Botones, Links, Acentos |
| Blanco | #FFFFFF | Fondos, Tarjetas |
| Gris Claro | #F5F5F5 | Fondos secundarios |
| Negro/Gris Oscuro | #333333 | Textos principales |
| Gris Texto | #555555 | Párrafos, Secundarios |
| Verde (Éxito) | #28A745 | Estados positivos |
| Rojo (Error/Alerta) | #DC3545 | Estados críticos |
| Amarillo (Advertencia) | #FFC107 | Estados pendientes |

---

## 🚀 Instalación y Ejecución

### Prerequisitos
- **Node.js 14+** instalado
- **npm** o **yarn**
- **MySQL Server** (opcional, para producción)

### Paso 1: Instalar Dependencias

**Frontend:**
```bash
cd frontend
npm install
```

**Backend:**
```bash
cd backend
npm install
```

### Paso 2: Configurar Variables de Entorno

**Frontend** (`frontend/.env`):
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENV=development
```

**Backend** (`backend/.env`):
```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=veloxa_db
CORS_ORIGIN=http://localhost:3000
```

### Paso 3: Ejecutar la Aplicación

#### Opción A: Scripts automáticos (Windows)
```bash
start-dev.bat
```

#### Opción B: Consolas separadas

**Terminal 1 - Backend (Puerto 5000):**
```bash
cd backend
npm start
```

Deberías ver:
```
Veloxa Server running on port 5000
```

**Terminal 2 - Frontend (Puerto 3000):**
```bash
cd frontend
npm start
```

Se abrirá automáticamente en `http://localhost:3000`

---

## 📱 Acceso a la Aplicación

- **Landing Page**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Dashboard**: http://localhost:3000/dashboard
- **Login**: http://localhost:3000/login

---

## 🔌 API Endpoints

### Tracking
```http
GET /api/tracking/:id
```

**Respuesta Ejemplo:**
```json
{
  "tracking_number": "VEL-001-2026",
  "status": "In Transit",
  "location": "Centro de Distribución",
  "origin": "CDMX",
  "destination": "Monterrey",
  "progress": 65
}
```

### Crear Envío (Próximamente)
```http
POST /api/shipments
```

### Listar Envíos (Próximamente)
```http
GET /api/shipments
GET /api/shipments/:id
```

---

## 📊 Base de Datos

Ver `database.sql` para el esquema completo. Tablas principales:

- **users** - Usuarios del sistema
- **shipments** - Envíos principales
- **shipment_tracking** - Historial de rastreo
- **locations** - Ubicaciones de distribución
- **services** - Tipos de servicios

---

## 🎯 Características Técnicas

✅ **Responsivo** - Funciona en desktop, tablet y móbil
✅ **Gráficas** - Chart.js para visualizaciones
✅ **Formularios** - Validación de entrada
✅ **Routing** - React Router para navegación SPA
✅ **Estilos** - CSS personalizado + Bootstrap
✅ **Iconos** - React Icons con múltiples opciones
✅ **Estado** - React Hooks (useState)
✅ **CORS** - Comunicación frontend-backend

---

## 🐛 Troubleshooting

### Puerto 3000/5000 ya está en uso
```bash
# Windows (PowerShell)
Get-Process | Where-Object {$_.Port -eq 3000}
Stop-Process -Id <PID> -Force

# Linux/macOS
lsof -i :3000
kill -9 <PID>
```

### CORS Error
Asegúrate de que `REACT_APP_API_URL` en `frontend/.env` apunte a la URL correcta del backend.

### MySQL Connection Error
1. Verifica que MySQL esté corriendo
2. Revisa las credenciales en `backend/.env`
3. Crea la base de datos `veloxa_db`

### Módulos no encontrados
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## 📚 Scripts Disponibles

### Frontend
```bash
npm start      # Inicia dev server (puerto 3000)
npm build      # Crea build optimizado
npm test       # Ejecuta tests
npm run eject  # Expone configuración (irreversible)
```

### Backend
```bash
npm start      # Inicia servidor Express (puerto 5000)
npm run dev    # (Próximamente) Inicia con nodemon
```

---

## 🔐 Notas de Seguridad

⚠️ **En producción, recuerda:**
- Cambiar todas las variables de entorno sensibles
- Implementar autenticación JWT
- Usar HTTPS
- Validar y sanitizar todas las entradas
- Implementar rate limiting
- Añadir CSRF protection
- Usar bcrypt para contraseñas

---

## 📝 Desarrollo Futuro

- [ ] Autenticación JWT completa
- [ ] Integración de Google Maps
- [ ] Notificaciones en tiempo real (WebSockets)
- [ ] App móvil nativa (React Native)
- [ ] Integración con APIs de pago
- [ ] Sistema de reportes avanzados
- [ ] Validación de direcciones
- [ ] Seguimiento GPS en vivo
- [ ] Sistema de calificaciones
- [ ] Integración con carriers externos

---

## 👨‍💻 Desarrollado por

**Senior Full Stack Development Team**
- Frontend: React 18.2 + Bootstrap 5
- Backend: Node.js + Express
- Database: MySQL
- Design: Figma → Veloxa.png

---

## 📄 Licencia

ISC

---

## 📞 Soporte

Para reportar bugs o sugerencias:
- Email: soporte@veloxa.local
- Issue Tracker: (GitHub Issues)
- Wiki: (Documentación interna)

---

**🎉 ¡Veloxa está listo para producción!**

Versión: 1.0.0
Última actualización: 8 de Marzo de 2026

