# Frontend Warhammer 40K - Imperium of Man

## Descripción General

Este proyecto es una interfaz de usuario frontend inspirada en el universo de Warhammer 40,000, específicamente en la estética del Imperio de la Humanidad. Incluye una pantalla de login y un dashboard con diseño gótico futurista, colores oscuros y elementos visuales característicos del lore de Warhammer 40K.

## Características Principales

### 🎨 Diseño Visual

- **Estética Gótica Futurista:** Inspirada en el Imperio de la Humanidad de Warhammer 40K
- **Paleta de Colores:** Negros, grises oscuros y rojos imperiales
- **Tipografía:** Orbitron para textos generales y Cinzel para elementos decorativos
- **Elementos Visuales:** Águila Imperial, líneas de escaneo animadas, efectos de glow rojo

### 📱 Componentes Implementados

#### 1. Pantalla de Login

![Descripción de la imagen](./screen/login.png)

- Formulario de autenticación con validación
- Campos para identificación y contraseña
- Botón de mostrar/ocultar contraseña
- Efectos visuales y animaciones temáticas
- Diseño completamente responsive

#### 2. Dashboard Principal (`dashboard.html`)

![Descripción de la imagen](./screen/dashboard.png)

- **Sidebar de Navegación:** Menú lateral con secciones temáticas
- **Header:** Información de usuario y título de sección
- **Estadísticas:** Tarjetas con métricas del Imperio
- **Actividad Reciente:** Lista de eventos y alertas
- **Panel de Alertas:** Notificaciones prioritarias
- **Gráficos:** Placeholders para visualización de datos

## ⚡ Funcionalidades

### Interactividad

- Navegación entre secciones del dashboard
- Efectos hover en tarjetas y botones
- Animaciones sutiles de interfaz
- Diseño responsive para móviles y tablets
- Toggle de visibilidad de contraseña

### Elementos Dinámicos

- Línea de escaneo animada
- Efectos de glow en elementos interactivos
- Indicadores de estado y cambios porcentuales
- Texto de terminal con información del sistema

## Estructura del Proyecto

```
warhammer-40k-frontend/
│
├── index.html (Pantalla de Login)
├── dashboard.html (Dashboard Principal)
├── README.md (Este archivo)
│
└── assets/ (Recursos adicionales)
    ├── css/
    ├── js/
    └── images/
```

## Tecnologías Utilizadas

- **HTML5:** Estructura semántica
- **CSS3:** Estilos avanzados con Grid y Flexbox
- **Font Awesome:** Iconografía
- **Google Fonts:** Orbitron y Cinzel
- **CSS Variables:** Para consistencia de colores
- **Animaciones CSS:** Efectos visuales y transiciones

## Personalización

### Colores (Variables CSS)

```css
:root {
  --primary-dark: #0a0a0a;
  --primary-red: #8b0000;
  --accent-red: #b30000;
  --text-light: #e0e0e0;
  --text-gray: #aaaaaa;
  --panel-dark: #1a1a1a;
  --border-dark: #333333;
}
```

### Contenido Temático

El contenido puede personalizarse fácilmente modificando:

- Textos y etiquetas con terminología 40K
- Iconos de Font Awesome
- Métricas y datos en las tarjetas de estadísticas
- Elementos de la lista de actividad

## Navegación del Dashboard

### Secciones Principales

- **Dashboard** – Vista principal con resumen
- **Operaciones** – Misiones militares
- **Inteligencias** – Datos de reconocimiento
- **Comunicaciones** – Sistema de mensajería
- **Regimientos** – Gestión de fuerzas imperiales
- **Seguridad** – Protocolos de defensa
- **Configuración** – Ajustes del sistema

## Responsive Design

- **Escritorio:** Layout completo con sidebar y dos columnas
- **Tablet:** Una columna principal, sidebar compacto
- **Móvil:** Sidebar de iconos, contenido apilado

## Instalación y Uso

1. Clonar o descargar los archivos HTML
2. Abrir `index.html` en un navegador moderno
3. Navegar a `dashboard.html` para acceder al panel
4. No requiere servidor

## Navegadores Compatibles

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Personalización Avanzada

### Agregar Nuevas Secciones

- Añadir elemento en el sidebar
- Crear contenido correspondiente en `main-content`
- Ajustar estilos CSS si es necesario

### Modificar la Estética

- Editar variables CSS
- Ajustar gradientes y sombras
- Cambiar animaciones y transiciones

## Características Warhammer 40K Implementadas

- ✔ Estética gótica futurista
- ✔ Colores rojos y negros
- ✔ Terminología y referencias del lore
- ✔ Elementos visuales del Imperio
- ✔ Ambiente militar-tecnológico

## Próximas Mejoras Potenciales

- Integración con backend
- Gráficos interactivos
- Sistema de temas (Imperio, Caos, Xenos)
- Modo oscuro/claro
- Notificaciones en tiempo real
- Panel administrativo avanzado

## Licencia

Uso libre para fines educativos y demostrativos.  
**Warhammer 40,000** es una marca registrada de **Games Workshop Limited**.

---

**Desarrollado para el Imperio de la Humanidad – ¡Por el Emperador!**
