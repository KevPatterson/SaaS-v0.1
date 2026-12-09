<div align="center">

# 🏷️ ThermalPrint Pro

### Prototipo de editor visual para diseñar etiquetas

[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Fabric.js](https://img.shields.io/badge/Fabric.js-Canvas-2D3748?style=for-the-badge)](http://fabricjs.com/)

**Interfaz experimental para crear y personalizar diseños de etiquetas mediante un editor basado en lienzo.**

</div>

---

## Estado del proyecto

ThermalPrint Pro es un prototipo de interfaz para explorar un flujo de diseño de etiquetas. Incluye páginas de presentación, acceso, registro, panel, plantillas y un editor visual construido con Fabric.js.

No es todavía una plataforma de impresión ni un servicio SaaS listo para clientes. Algunas operaciones de autenticación, generación y envío a impresora están simuladas y no deben considerarse integraciones reales.

## Funcionalidades presentes en el prototipo

<table width="100%">
<tr>
<td width="50%" valign="top">

### 🎨 Editor visual
- Lienzo basado en Fabric.js.
- Inserción y edición de texto.
- Incorporación de imágenes.
- Formas geométricas.
- Gestión de capas.
- Cuadrícula y reglas.
- Zoom y herramientas de selección.

</td>
<td width="50%" valign="top">

### 🧩 Experiencia de producto
- Plantillas de ejemplo por categoría.
- Vistas de registro e inicio de sesión.
- Panel y navegación.
- Tema visual.
- Estado de la aplicación con Zustand.
- Diseño adaptable y animaciones.

</td>
</tr>
</table>

### Funciones demostrativas

El código incluye interfaces para códigos QR, códigos de barras, generación de PDF e impresión. Sin embargo, `src/utils/labelGenerator.ts` contiene implementaciones simuladas para estas operaciones: genera contenido de prueba y no envía trabajos reales a impresoras.

De igual forma, la autenticación del prototipo utiliza datos almacenados localmente en el navegador. No existe un backend de autenticación seguro conectado en esta versión.

## Tecnologías

- **React 18.3**
- **TypeScript 5.5**
- **Vite 5.4**
- **Tailwind CSS 3.4**
- **Fabric.js:** edición de lienzo.
- **Zustand:** estado global.
- **Framer Motion:** animaciones.
- **jsPDF, html2canvas, qrcode y JsBarcode:** dependencias presentes para funciones de documentos y códigos, algunas todavía no conectadas a una implementación final.

## 🚀 Instalación

### Requisitos

- Node.js 18 o superior.
- npm.

### Ejecutar localmente

~~~bash
git clone https://github.com/KevPatterson/SaaS-v0.1.git
cd SaaS-v0.1
npm install
npm run dev
~~~

Vite mostrará la dirección local para abrir en el navegador (normalmente `http://localhost:5173`).

### Scripts disponibles

~~~bash
npm run dev      # Servidor de desarrollo
npm run build    # Compilación de producción
npm run preview  # Vista previa del build
npm run lint     # Revisión con ESLint
~~~

## Estructura del proyecto

~~~text
src/
├── components/      # Editor, navegación y componentes UI
├── data/            # Plantillas de ejemplo
├── hooks/           # Hooks de interfaz
├── pages/           # Inicio, acceso, registro, panel y editor
├── store/           # Estado de autenticación y editor
├── utils/           # Utilidades y generador de etiquetas
├── App.tsx
└── main.tsx
~~~

## Limitaciones conocidas

- La autenticación es una simulación local, no un control de acceso real.
- Las operaciones de PDF, códigos y envío directo a impresora deben completarse.
- Los perfiles de impresora son datos de referencia, no una conexión física con el dispositivo.
- El estado persistido en el navegador no sustituye una base de datos.
- No se debe usar para producción ni para almacenar datos sensibles.

## Próximas líneas de trabajo

1. Implementar backend y autenticación segura.
2. Persistir plantillas y proyectos en una base de datos.
3. Completar exportación de PDF y generación real de QR/códigos de barras.
4. Integrar impresión mediante un flujo compatible con cada impresora.
5. Añadir pruebas y validación de los formatos de salida.

---

<div align="center">

Desarrollado por **[Kevin Reinaldo Patterson Forján](https://github.com/KevPatterson)**

[Repositorio](https://github.com/KevPatterson/SaaS-v0.1)

</div>
