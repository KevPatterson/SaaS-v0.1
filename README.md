# 🏷️ ThermalPrint Pro

**La plataforma más completa para crear, personalizar e imprimir etiquetas térmicas profesionales para tu negocio.**

[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-blue.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.1-38B2AC.svg)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5.4.2-646CFF.svg)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

## 🚀 Características Principales

- **🎨 Editor Visual Drag & Drop** - Diseña etiquetas como un profesional sin experiencia de diseño
- **🖨️ Compatible con Cualquier Impresora** - Zebra, Brother, Rollo y más
- **📱 QR Codes & Códigos de Barras** - Generación automática integrada
- **⚡ Campos Dinámicos** - Plantillas inteligentes con variables {nombre}, {precio}
- **🌐 100% Web** - Sin instalaciones, acceso desde cualquier dispositivo
- **🔒 Seguro y Confiable** - Datos encriptados y respaldos automáticos
- **🌙 Tema Oscuro/Claro** - Interfaz adaptable a tus preferencias
- **📊 Dashboard Completo** - Estadísticas y gestión de plantillas

## 🛠️ Stack Tecnológico

### Frontend Core
- **React 18.3.1** - Framework de interfaz de usuario
- **TypeScript 5.5.3** - Tipado estático
- **Vite 5.4.2** - Build tool y dev server
- **Tailwind CSS 3.4.1** - Framework CSS utility-first

### Librerías Principales
- **React Router DOM 6.20.1** - Navegación SPA
- **Zustand 4.4.7** - State management moderno
- **Framer Motion 10.16.16** - Animaciones fluidas
- **Fabric.js 5.3.0** - Editor de canvas visual

### Generación de Documentos
- **jsPDF 2.5.1** - Generación de PDFs
- **html2canvas 1.4.1** - Captura de elementos HTML
- **qrcode 1.5.3** - Códigos QR
- **jsbarcode 3.11.5** - Códigos de barras

### UI/UX
- **Lucide React 0.344.0** - Iconos SVG modernos
- **react-hot-toast 2.4.1** - Notificaciones elegantes
- **Google Fonts (Inter)** - Tipografía profesional

## 📦 Instalación

### Prerrequisitos
- Node.js 18+ 
- npm o yarn

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/tu-usuario/thermal-print-pro.git
cd thermal-print-pro
```

2. **Instalar dependencias**
```bash
npm install
# o
yarn install
```

3. **Iniciar el servidor de desarrollo**
```bash
npm run dev
# o
yarn dev
```

4. **Abrir en el navegador**
```
http://localhost:5173
```

## 🎯 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Inicia el servidor de desarrollo

# Construcción
npm run build        # Construye la aplicación para producción
npm run preview      # Vista previa de la build de producción

# Calidad de Código
npm run lint         # Ejecuta ESLint para verificar el código
```

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── Navbar.tsx      # Barra de navegación
│   ├── Footer.tsx      # Pie de página
│   ├── ThemeToggle.tsx # Selector de tema
│   ├── TemplateForm.tsx # Formulario de plantillas
│   ├── TemplateViewer.tsx # Visor de plantillas
│   ├── DeleteConfirmModal.tsx # Modal de confirmación
│   ├── DemoModal.tsx   # Modal de demostración
│   └── ProtectedRoute.tsx # Rutas protegidas
├── pages/              # Páginas principales
│   ├── LandingPage.tsx # Página de inicio
│   ├── LoginPage.tsx   # Página de login
│   ├── RegisterPage.tsx # Página de registro
│   ├── DashboardPage.tsx # Dashboard principal
│   ├── EditorPage.tsx  # Editor de etiquetas
│   └── PricingPage.tsx # Página de precios
├── store/              # Estado global
│   ├── authStore.ts    # Estado de autenticación
│   └── editorStore.ts  # Estado del editor
├── hooks/              # Custom hooks
│   └── useTheme.ts     # Hook para tema
├── utils/              # Utilidades
│   └── labelGenerator.ts # Generador de etiquetas
├── data/               # Datos estáticos
│   └── templates.ts    # Plantillas predefinidas
└── App.tsx             # Componente principal
```

## 🎨 Características del Diseño

### Sistema de Colores
- **Primary**: Azul profesional (#2563eb)
- **Secondary**: Verde éxito (#10b981) 
- **Accent**: Naranja energético (#f97316)
- **Grays**: Escala completa para UI

### Responsive Design
- **Mobile First** - Diseño optimizado para móviles
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Grid System** - Layout flexible con CSS Grid y Flexbox

### Animaciones
- **Framer Motion** - Transiciones suaves y micro-interacciones
- **Hover States** - Estados interactivos en todos los elementos
- **Loading States** - Indicadores de carga elegantes

## 🔧 Configuración

### Variables de Entorno
Crea un archivo `.env.local` en la raíz del proyecto:

```env
# API Configuration (cuando se implemente)
VITE_API_URL=https://api.thermalprint.pro
VITE_APP_VERSION=1.0.0

# Analytics (opcional)
VITE_GOOGLE_ANALYTICS_ID=GA_MEASUREMENT_ID
```

### Configuración de Impresoras
El sistema soporta múltiples perfiles de impresora:

```typescript
// Ejemplo de configuración
const printerProfiles = {
  'zebra-gx430t': {
    name: 'Zebra GX430t',
    maxWidth: 104, // mm
    dpi: [203, 300],
    formats: ['ZPL', 'EPL']
  },
  // ... más perfiles
};
```

## 🚀 Deployment

### Build para Producción
```bash
npm run build
```

### Deploy en Netlify
1. Conecta tu repositorio a Netlify
2. Configura el build command: `npm run build`
3. Configura el publish directory: `dist`

### Deploy en Vercel
```bash
npm install -g vercel
vercel --prod
```

## 🧪 Testing

### Estructura de Testing (Futuro)
```bash
# Unit Tests
npm run test

# E2E Tests  
npm run test:e2e

# Coverage
npm run test:coverage
```

## 📈 Roadmap

### Versión 1.1 (Q1 2024)
- [ ] Integración con APIs de impresoras
- [ ] Plantillas colaborativas
- [ ] Exportación en lote
- [ ] Historial de versiones

### Versión 1.2 (Q2 2024)
- [ ] Integración con sistemas POS
- [ ] API pública
- [ ] Plantillas de la comunidad
- [ ] Analytics avanzados

### Versión 2.0 (Q3 2024)
- [ ] Editor 3D
- [ ] IA para diseño automático
- [ ] Marketplace de plantillas
- [ ] App móvil nativa

## 🤝 Contribuir

### Proceso de Contribución
1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

### Estándares de Código
- **ESLint** - Seguir las reglas configuradas
- **TypeScript** - Tipado estricto obligatorio
- **Prettier** - Formateo automático
- **Conventional Commits** - Mensajes de commit semánticos

### Reportar Bugs
Usa el [issue tracker](https://github.com/tu-usuario/thermal-print-pro/issues) para reportar bugs.

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo [LICENSE](LICENSE) para más detalles.

## 👥 Equipo

- **Desarrollador Principal** - [@tu-usuario](https://github.com/tu-usuario)
- **Diseño UI/UX** - Equipo de diseño
- **Product Manager** - Gestión de producto

## 🙏 Agradecimientos

- [React Team](https://reactjs.org/) - Por el increíble framework
- [Tailwind CSS](https://tailwindcss.com/) - Por el sistema de diseño
- [Lucide](https://lucide.dev/) - Por los iconos hermosos
- [Pexels](https://pexels.com/) - Por las imágenes de stock
- [Vercel](https://vercel.com/) - Por el hosting gratuito

## 📞 Soporte

- **Email**: soporte@thermalprint.pro
- **Documentación**: [docs.thermalprint.pro](https://docs.thermalprint.pro)
- **Discord**: [Únete a nuestra comunidad](https://discord.gg/thermalprint)
- **Twitter**: [@ThermalPrintPro](https://twitter.com/ThermalPrintPro)

---

<div align="center">
  <p>Hecho con ❤️ para la comunidad de pequeños negocios</p>
  <p>
    <a href="https://thermalprint.pro">Website</a> •
    <a href="https://docs.thermalprint.pro">Docs</a> •
    <a href="https://github.com/tu-usuario/thermal-print-pro/issues">Issues</a> •
    <a href="https://discord.gg/thermalprint">Discord</a>
  </p>
</div>