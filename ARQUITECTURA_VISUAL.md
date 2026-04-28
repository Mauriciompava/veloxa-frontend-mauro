# 🎨 VISUALIZACIÓN DE ARQUITECTURA - VELOXA 2.0

## 📱 ESTRUCTURA DE NAVEGACIÓN

```
┌─────────────────────────────────────────────────────────────────┐
│                          🌐 NAVBAR                              │
│                                                                 │
│  ⚡ VELOXA    [Envíos] [Plataforma] [Contacto] [Dashboard]     │
└─────────────────────────────────────────────────────────────────┘

                         ↓ ↓ ↓ ↓

┌──────────────────────┬──────────────────────┬──────────────────────┐
│   📦 ENVÍOS          │   🏢 PLATAFORMA     │    📧 CONTACTO      │
│   (/envios)          │   (/plataforma)      │   (/contacto)        │
├──────────────────────┼──────────────────────┼──────────────────────┤
│ • Hero Section       │ • Features (6)       │ • Formulario         │
│ • Rastreo Rápido     │ • Planes (3)         │ • Tarjetas Contacto  │
│ • Cotización         │ • Integraciones (8)  │ • FAQs               │
│ • Cards de Srvcios   │ • Stats              │ • Validaciones       │
│ • Estadísticas       │ • Modal de Pricing   │ • Success Message    │
│ • CTA Claros         │ • Tabs Interactivos  │ • Error Handling     │
│                      │                      │                      │
│ ✅ ACTIVO            │ ✅ ACTIVO            │ ✅ ACTIVO            │
└──────────────────────┴──────────────────────┴──────────────────────┘
```

---

## 🏗️ FLUJO DE DATOS

```
┌─────────────────────────────────────────────────────────────────┐
│                        FRONTEND (React)                          │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              COMPONENTES PRINCIPALES                      │  │
│  │                                                           │  │
│  │  • Navbar.js ─────────> Rutas funcionales                │  │
│  │  • Home.js ────────────> Sección Envíos                  │  │
│  │  • Platform.js ────────> Sección Plataforma              │  │
│  │  • Contact.js ─────────> Sección Contacto                │  │
│  │  • NewShipment.js ─────> Formulario Mejorado             │  │
│  │  • Dashboard.js ───────> Panel Principal                 │  │
│  └────────────────────┬───────────────────────────────────┘  │
│                       │                                       │
│                       ↓                                       │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │            VeloxaAPI SERVICE (Centralizado)              │  │
│  │                                                           │  │
│  │  • createShipment()           • contactSubmit()           │  │
│  │  • getShipmentStatus()        • trackShipment()          │  │
│  │  • calculateQuote()           • login()                   │  │
│  │  • getMyShipments()           • register()                │  │
│  └────────────────────┬───────────────────────────────────┘  │
│                       │                                       │
└───────────────────────┼───────────────────────────────────────┘
                        │
                        ↓
           ┌────────────────────────────┐
           │   BACKEND (Node.js/Expr)   │
           │                            │
           │   POST /shipments          │
           │   GET /shipments/:id       │
           │   POST /contact            │
           │   POST /quotes             │
           │   POST /auth/login         │
           │   POST /auth/register      │
           │   GET /track/:number       │
           └─────────────┬──────────────┘
                         │
                         ↓
           ┌────────────────────────────┐
           │   DATABASE (MySQL/PostgreSQL)  │
           │                            │
           │   • shipments              │
           │   • contacts               │
           │   • users                  │
           │   • shipment_timeline      │
           └────────────────────────────┘
```

---

## 📊 ESTRUCTURA DE CARPETAS ACTUALIZADA

```
frontend/
├── src/
│   ├── pages/
│   │   ├── Home.js                    ✅ ENVÍOS
│   │   ├── Contact.js                 ⭐ NUEVO - CONTACTO
│   │   ├── Platform.js                ⭐ NUEVO - PLATAFORMA
│   │   ├── NewShipment.js             ✅ MEJORADO
│   │   ├── Dashboard.js               
│   │   ├── MyShipments.js
│   │   └── Login.js
│   │
│   ├── components/
│   │   ├── Navbar.js                  ✅ ACTUALIZADO
│   │   ├── Sidebar.js
│   │   ├── FeatureCard.js
│   │   ├── HeroSection.js
│   │   └── KPICard.js
│   │
│   ├── services/
│   │   └── VeloxaAPI.js               ⭐ NUEVO - API CENTRALIZADA
│   │
│   ├── App.js                         ✅ ACTUALIZADO - 3 nuevas rutas
│   └── index.js
│
├── public/
│   ├── index.html
│   └── images/
│
├── .env.example                       ⭐ NUEVO
├── IMPLEMENTACION_COMPLETA.md         ⭐ NUEVO
└── package.json
```

---

## 🎯 FUNCIONALIDADES POR SECCIÓN

### 📦 SECCIÓN ENVÍOS
```
┌───────────────────────────────────────────────────┐
│              🚀 LOGÍSTICA EN TIEMPO REAL           │
│         Hero Section con Imagen de Fondo          │
├───────────────────────────────────────────────────┤
│                                                   │
│  ┌─────────────────────────────────────────────┐ │
│  │  📍 RASTREO RÁPIDO                          │ │
│  │  [Ingresa tu número de guía________________] │ │
│  │  [Rastrear Ahora]                           │ │
│  │                                             │ │
│  │  Progreso de entrega ████████░░░ 75%        │ │
│  └─────────────────────────────────────────────┘ │
│                                                   │
│  🏆 NUESTROS SERVICIOS (4 Cards)                 │
│  ┌──────────────────────────┐                    │
│  │ ⚡ Logística Urbana      │ 🚚 Red Nacional  │
│  │ Mismo día o 24h máximo   │ Cobertura total  │
│  └──────────────────────────┘                    │
│  ┌──────────────────────────┐                    │
│  │ 🌍 Internacional         │ 💼 B2B            │
│  │ A nivel mundial          │ Soluciones custom │
│  └──────────────────────────┘                    │
│                                                   │
│  💰 OBTÉN TU COTIZACIÓN                          │
│  [Origen________] [Destino________] [Peso____]   │
│  [Cotizar Ahora]                                 │
└───────────────────────────────────────────────────┘
```

---

### 🏢 SECCIÓN PLATAFORMA
```
┌───────────────────────────────────────────────────┐
│        PLATAFORMA INTELIGENTE DE LOGÍSTICA        │
├───────────────────────────────────────────────────┤
│  [Features Principales] [Planes] [Integraciones]  │
├───────────────────────────────────────────────────┤
│                                                   │
│  📊 TAB: FEATURES (6 Cards)                       │
│  ┌──────────────┬──────────────┬──────────────────┐
│  │📍 Rastreo    │📦 Inventario │📈 Analytics      │
│  │Real 24/7     │Integrado     │Avanzado          │
│  └──────────────┴──────────────┴──────────────────┘
│  ┌──────────────┬──────────────┬──────────────────┐
│  │🔌 API REST   │🤖 Rutas IA   │✅ Entrega Digital│
│  │Fácil integra │Optimización  │Con foto-prueba   │
│  └──────────────┴──────────────┴──────────────────┘
│                                                   │
│  💰 TAB: PLANES (3 opciones)                      │
│  ┌──────────────┬──────────────┬──────────────────┐
│  │⭐ STARTUP    │⭐⭐ PROF    │⭐⭐⭐ ENTERPRISE  │
│  │$99/mes       │$399/mes      │Custom             │
│  │100 envíos    │1000 envíos   │∞ envíos           │
│  │[Comenzar]    │[POPULAR]     │[Contactar]        │
│  └──────────────┴──────────────┴──────────────────┘
│                                                   │
│  🔌 TAB: INTEGRACIONES (8 logos)                  │
│  [SAP] [Shopify] [WooCommerce] [NetSuite]        │
│  [Stripe] [Zapier] [Teams] [Slack]               │
└───────────────────────────────────────────────────┘
```

---

### 📧 SECCIÓN CONTACTO
```
┌───────────────────────────────────────────────────┐
│         CENTRO DE CONTACTO VELOXA                 │
├───────────────────────────────────────────────────┤
│                                                   │
│  ☎️ CONTACTO RÁPIDO (4 Cards)                     │
│  ┌──────────────┬──────────────┐                  │
│  │✉️ Email      │☎️ Teléfono    │                  │
│  │contacto@...  │+1 (555)...    │                  │
│  │Respuesta 2h  │Lun-Dom 8-20h  │                  │
│  └──────────────┴──────────────┘                  │
│  ┌──────────────┬──────────────┐                  │
│  │📍 Ubicación  │🕐 Horarios    │                  │
│  │CDMX, México  │24/7 Chat Live │                  │
│  │Piso 5        │Disponible     │                  │
│  └──────────────┴──────────────┘                  │
│                                                   │
│  📝 FORMULARIO PROFESIONAL                        │
│  ┌─────────────────────────────────────────────┐ │
│  │ Nombre: [________________]                   │ │
│  │ Email: [________________]  Teléfono: [___]  │ │
│  │ Empresa: [________________]                 │ │
│  │ Categoría: [Consulta General ▼]             │ │
│  │ Asunto: [________________]                  │ │
│  │ Mensaje: [_____________________________]     │ │
│  │            [_____________________________]  │ │
│  │                                             │ │
│  │        [Enviar Mensaje]                     │ │
│  └─────────────────────────────────────────────┘ │
│                                                   │
│  ❓ PREGUNTAS FRECUENTES                          │
│  ├─ ¿Tiempo de entrega promedio?                │
│  ├─ ¿Descuentos por volumen?                   │
│  ├─ ¿Hasta dónde llega VELOXA?                 │
│  └─ ¿Qué pasa si se daña el paquete?           │
└───────────────────────────────────────────────────┘
```

---

### 📦 FORMULARIO DE ENVÍOS (MEJORADO)
```
┌───────────────────────────────────────────────────┐
│           CREAR NUEVO ENVÍO                       │
├───────────────────────────────────────────────────┤
│                                                   │
│  📍 ORIGEN Y DESTINO                             │
│  [Origen: CDMX ▼]      [Destino: Monterrey ▼]   │
│                                                   │
│  📦 DETALLES DEL ENVÍO                           │
│  [Peso: 5.5 kg]        [Servicio: Express ▼]    │
│  Costo: $25/kg                                  │
│  Descripción: [Electrónica_____________]         │
│  Valor Declarado: [$500.00]                      │
│  ☐ Agregar Seguro (2%)                          │
│                                                   │
│  👤 DATOS DEL DESTINATARIO                       │
│  [Nombre: Juan Pérez]  [Tel: +52 55 1234 5678]  │
│  [Email: juan@example.com]                       │
│  [Dirección: Calle Prin 123, Apto 4]             │
│                                                   │
│  ┌─────────────────────────────────────────────┐ │
│  │ 💰 RESUMEN DE COTIZACIÓN                    │ │
│  │ Costo Estimado: $89.50                      │ │
│  │ Entrega en: 0-1 días hábiles                │ │
│  └─────────────────────────────────────────────┘ │
│                                                   │
│        [Crear Envío]                             │
│                                                   │
│  ⚠️ IMPORTANTE                                    │
│  Verifica que todos los datos sean correctos...  │
└───────────────────────────────────────────────────┘
```

---

## 🔄 FLUJO DE UN USUARIO NUEVO

```
1. Usuario llega a Home (/envios)
   ↓
2. Ve la sección de Envíos con servicios
   ↓
3. ¿Interesado en Servicios?
   │
   ├─ SÍ → Clic en [Plataforma] → (/plataforma)
   │       Valida features, planes e integraciones
   │       Elige plan → [Comenzar Prueba Gratis]
   │       → Redirige a Login/Register
   │
   └─ NECESITA AYUDA → Clic en [Contacto]
                        Completa formulario
                        Backend recibe mensaje
                        Email de confirmación

4. Usuario registrado → Dashboard
   ↓
5. [Nueva Envío] → NewShipment.js
   Completa formulario con datos
   VeloxaAPI.createShipment()
   → Backend genera trackingNumber
   → Email de confirmación
   → Dashboard muestra VEL-XXXXX
   ↓
6. [Ver mi Envío]
   Valida estado en tiempo real
   Rastreo con timeline + ubicación
   Notificaciones cada paso
```

---

## 💾 MODELOS DE DATOS

### Shipment (Envío)
```javascript
{
  id: 12345,
  trackingNumber: "VEL-1234567890",
  userId: 1,
  origin: "CDMX",
  destination: "Monterrey",
  weight: 5.5,
  serviceType: "express",      // express|premium|standard|economy
  status: "En reparto",        // Pendiente|Recogida|Tránsito|Reparto|Entregado
  recipientName: "Juan Pérez",
  recipientEmail: "juan@example.com",
  recipientPhone: "+52 55 1234 5678",
  recipientAddress: "Calle Principal 123",
  itemsDescription: "Electrónica",
  valueDeclared: 500,
  insurance: true,
  estimatedCost: 89.50,
  estimatedDelivery: "2026-03-13",
  createdAt: "2026-03-12T10:30:00Z",
  updatedAt: "2026-03-12T10:30:00Z"
}
```

### Contact (Contacto)
```javascript
{
  id: 789,
  fullName: "Juan García",
  email: "juan@example.com",
  phone: "+52 55 1234 5678",
  company: "Mi Negocio S.A.",
  subject: "Consulta sobre B2B",
  message: "Quisiera información...",
  category: "Aumento de Volumen/B2B",
  ticketNumber: "TKT-2026-001234",
  status: "Pendiente",         // Pendiente|Respondido|Resuelto
  createdAt: "2026-03-12T10:30:00Z",
  respondedAt: null
}
```

### User (Usuario)
```javascript
{
  id: 1,
  email: "usuario@example.com",
  passwordHash: "bcrypt_hash_here",
  fullName: "Juan García",
  company: "Mi Negocio",
  phone: "+52 55 1234 5678",
  createdAt: "2026-03-12T10:30:00Z",
  lastLogin: "2026-03-12T10:30:00Z"
}
```

---

## 🔐 FLUJO DE AUTENTICACIÓN

```
┌─────────────┐
│  Usuario    │
└──────┬──────┘
       │
       ↓
   [Login/Register]
       │
       ↓
   POST /auth/login
   { email, password }
       │
       ↓
  Backend valida
  Genera JWT Token
       │
       ↓
  localStorage.setItem('token', token)
       │
       ↓
  Redirige a Dashboard
       │
       ↓
  Todas las requests incluyen:
  Authorization: Bearer <token>
       │
       ↓
  Backend valida token
  Ejecuta acción
  Retorna datos
```

---

## 📈 CÁLCULO DE TARIFAS

```
TARIFA = (Peso × CostoPorKg) × FactorDistancia + SeguroOpcional

COSTO POR KG:
- Express:   $25/kg (0-1 días)
- Premium:   $18/kg (1 día)
- Estándar:  $12/kg (2-3 días)
- Económico: $8/kg  (4-5 días)

FACTOR DISTANCIA:
- Mismo origen/destino: 1.0
- Diferente región: 1.2

SEGURO:
- 2% del valor declarado

EJEMPLO:
Peso: 5kg
Servicio: Estándar ($12/kg)
Rutas: CDMX → Monterrey (1.2)
Valor: $500 con seguro

Tarifa = (5 × 12) × 1.2 + (500 × 0.02)
Tarifa = 60 × 1.2 + 10
Tarifa = 72 + 10 = $82.00
```

---

## ✅ CHECKLIST DE IMPLEMENTACIÓN

### Frontend
- [x] 3 nuevas páginas (Contact, Platform, Home mejorado)
- [x] Formulario NewShipment profesional
- [x] Servicio API centralizado
- [x] Rutas funcionales
- [x] Navbar con links activos
- [x] Validaciones completas
- [x] Error handling
- [x] Estados visuales
- [x] Responsive design
- [x] Documentación

### Backend (TODO)
- [ ] Endpoints shipments (CRUD)
- [ ] Endpoint quotes
- [ ] Endpoint contact
- [ ] Auth login/register
- [ ] Database setup
- [ ] Email system
- [ ] Validaciones
- [ ] Error handling
- [ ] Logs/Monitoring
- [ ] Tests

---

## 🎓 NOTAS TÉCNICAS

1. **React Hooks**: useState, useEffect
2. **React Router**: Router, Routes, Route, Link
3. **Bootstrap**: Grid system, cards, forms
4. **React Icons**: IoIcons para UI
5. **Async/Await**: Para llamadas API
6. **LocalStorage**: Para JWT token
7. **Validación**: Lado cliente (servidor también)

---

Este documento proporciona una visión 360° de la arquitectura,
flujos de datos y funcionalidades implementadas.

**Diseño**: Professional, Real y Escalable 🚀
