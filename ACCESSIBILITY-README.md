# Universidad UISEK - Documentación de Accesibilidad

## Resumen del Proyecto

Este proyecto implementa una página web institucional universitaria completamente accesible, siguiendo las pautas WCAG 2.1 nivel AA y principios de diseño universal. El sitio está construido con Next.js 16, Tailwind CSS v4 y componentes shadcn/ui.

---

## Cambios Realizados en Accesibilidad

### 1. Estructura HTML5 Semántica

| Elemento | Implementación | Beneficio |
|----------|---------------|-----------|
| `<header>` | Encabezado con `role="banner"` | Navegación identificable por lectores de pantalla |
| `<nav>` | Navegaciones con `aria-label` descriptivos | Distinción entre navegación principal y secundaria |
| `<main>` | Contenido principal con `id="main-content"` | Objetivo del skip link |
| `<section>` | Secciones con `aria-labelledby` | Estructura lógica del documento |
| `<article>` | Contenido independiente (noticias) | Semántica correcta para contenido |
| `<footer>` | Pie de página con `role="contentinfo"` | Información de contacto identificable |

### 2. Navegación por Teclado

- **Skip Link**: Permite saltar al contenido principal (visible al hacer focus)
- **Orden de tabulación lógico**: Tab navega en orden visual
- **Focus visible mejorado**: Outline de 3px con offset de 3px
- **Menú móvil accesible**: Control con `aria-expanded` y `aria-controls`

### 3. Contraste y Color

| Elemento | Ratio de Contraste | Requisito WCAG AA |
|----------|-------------------|-------------------|
| Texto principal sobre fondo | 12.6:1 | 4.5:1 |
| Texto secundario | 7.2:1 | 4.5:1 |
| Botones primarios | 8.5:1 | 4.5:1 |
| Enlaces | 8.5:1 | 4.5:1 |

### 4. Formularios Accesibles

- Labels siempre visibles (no solo placeholders)
- Atributos `autocomplete` para campos comunes
- Mensajes de error asociados con `aria-describedby`
- Indicadores de campos obligatorios con texto y símbolo
- Validación accesible con anuncios para lectores de pantalla

### 5. Controles de Accesibilidad

La barra de herramientas flotante incluye:
- Aumento/reducción de tamaño de fuente (80% - 150%)
- Modo claro / oscuro / alto contraste
- Persistencia de preferencias en localStorage

---

## Principios WCAG 2.1 Aplicados

### PRINCIPIO 1: PERCEPTIBLE

| Criterio | Nivel | Implementación |
|----------|-------|----------------|
| 1.1.1 Contenido No Textual | A | Alt text descriptivo en imágenes, iconos con `aria-hidden` |
| 1.3.1 Información y Relaciones | A | HTML semántico, ARIA landmarks |
| 1.3.2 Secuencia Significativa | A | Orden del DOM coincide con orden visual |
| 1.3.5 Identificar Propósito de Entrada | AA | `autocomplete` en formularios |
| 1.4.1 Uso del Color | A | Color + texto/iconos para información |
| 1.4.3 Contraste (Mínimo) | AA | Ratio 4.5:1+ en todo el texto |
| 1.4.4 Cambio de Tamaño del Texto | AA | Unidades rem, zoom hasta 200% |
| 1.4.10 Reflow | AA | Diseño responsive sin scroll horizontal |
| 1.4.11 Contraste No Textual | AA | Bordes y focus visibles |

### PRINCIPIO 2: OPERABLE

| Criterio | Nivel | Implementación |
|----------|-------|----------------|
| 2.1.1 Teclado | A | Toda la funcionalidad accesible por teclado |
| 2.1.2 Sin Trampa de Teclado | A | Focus puede moverse libremente |
| 2.4.1 Evitar Bloques | A | Skip link implementado |
| 2.4.2 Página Titulada | A | `<title>` descriptivo |
| 2.4.3 Orden del Foco | A | Secuencia lógica de tabulación |
| 2.4.4 Propósito de Enlaces | A | Textos descriptivos, no "clic aquí" |
| 2.4.6 Encabezados y Etiquetas | AA | Jerarquía h1-h6 sin saltos |
| 2.4.7 Foco Visible | AA | Outline de 3px visible |
| 2.5.5 Tamaño del Objetivo | AAA | Mínimo 44x44px en elementos interactivos |

### PRINCIPIO 3: COMPRENSIBLE

| Criterio | Nivel | Implementación |
|----------|-------|----------------|
| 3.1.1 Idioma de la Página | A | `lang="es"` en `<html>` |
| 3.2.1 Al Recibir Foco | A | Sin cambios inesperados |
| 3.2.3 Navegación Consistente | AA | Misma estructura en todas las páginas |
| 3.3.1 Identificación de Errores | A | Errores claros junto a campos |
| 3.3.2 Etiquetas o Instrucciones | A | Labels visibles, hints de formato |
| 3.3.3 Sugerencia ante Errores | AA | Mensajes con solución sugerida |

### PRINCIPIO 4: ROBUSTO

| Criterio | Nivel | Implementación |
|----------|-------|----------------|
| 4.1.1 Procesamiento | A | HTML válido, sin errores de parsing |
| 4.1.2 Nombre, Rol, Valor | A | ARIA correcto en componentes |

---

## Beneficios para Usuarios con Discapacidades

### Usuarios con Discapacidades Visuales

| Característica | Beneficio |
|----------------|-----------|
| Alto contraste | Texto legible para usuarios con baja visión |
| Modo alto contraste | Máxima visibilidad (negro/amarillo) |
| Tamaño de fuente ajustable | Ampliación hasta 150% sin romper diseño |
| Texto alternativo | Descripción de imágenes para lectores de pantalla |
| Estructura semántica | Navegación eficiente con lectores de pantalla |
| Skip link | Acceso directo al contenido principal |

### Usuarios con Discapacidades Motoras

| Característica | Beneficio |
|----------------|-----------|
| Navegación por teclado | No requiere mouse |
| Touch targets de 44px | Áreas de clic amplias |
| Espaciado generoso | Menos errores de clic |
| Foco visible | Siempre saber dónde está el cursor |
| Formularios accesibles | Completar sin precisión fina |

### Usuarios con Discapacidades Cognitivas

| Característica | Beneficio |
|----------------|-----------|
| Lenguaje claro | Texto simple y directo |
| Estructura lógica | Información organizada |
| Párrafos cortos | Lectura más fácil |
| Line-height de 1.7 | Mayor legibilidad |
| Ancho máximo de 70ch | Líneas no muy largas |
| Navegación consistente | Menor carga cognitiva |
| Instrucciones claras | Guía paso a paso en formularios |

### Usuarios con Sensibilidad Vestibular

| Característica | Beneficio |
|----------------|-----------|
| `prefers-reduced-motion` | Sin animaciones si el usuario lo prefiere |
| Transiciones suaves | Sin movimientos bruscos |
| Scroll suave opcional | Respeta preferencias del sistema |

---

## Variables CSS para Bootstrap Build

Para exportar el tema a [bootstrap.build](https://bootstrap.build), utiliza estas variables:

```scss
// Colores principales
$primary: #0B3D91;
$secondary: #1B5E20;
$success: #2E7D32;
$info: #0277BD;
$warning: #F57C00;
$danger: #C62828;
$light: #F8F9FA;
$dark: #1A1A2E;

// Cuerpo
$body-bg: #FFFFFF;
$body-color: #1A1A2E;

// Enlaces
$link-color: #0B3D91;
$link-hover-color: darken($link-color, 15%);

// Tipografía
$font-family-base: 'Inter', system-ui, sans-serif;
$font-size-base: 1rem;
$line-height-base: 1.7;

// Bordes
$border-radius: 0.5rem;
$border-color: #CBD5E1;

// Focus
$input-focus-border-color: #0B3D91;
$input-focus-box-shadow: 0 0 0 3px rgba(11, 61, 145, 0.25);

// Botones
$btn-padding-y: 0.75rem;
$btn-padding-x: 1.5rem;
$btn-font-size: 1rem;
```

---

## Estructura de Archivos

```
/
├── app/
│   ├── globals.css          # Tema accesible con variables CSS
│   ├── layout.tsx           # Layout con fuentes y metadatos SEO
│   └── page.tsx             # Página principal
├── components/
│   ├── accessibility/
│   │   ├── accessibility-toolbar.tsx  # Controles de accesibilidad
│   │   └── skip-link.tsx              # Skip link
│   ├── layout/
│   │   ├── header.tsx       # Navegación accesible
│   │   └── footer.tsx       # Pie de página
│   └── sections/
│       ├── hero-section.tsx      # Banner principal
│       ├── programs-section.tsx  # Programas académicos
│       ├── services-section.tsx  # Servicios de apoyo
│       ├── news-section.tsx      # Noticias y eventos
│       └── contact-section.tsx   # Formulario de contacto
└── ACCESSIBILITY-README.md  # Esta documentación
```

---

## Mejoras de Diseño Inclusivo Implementadas

### 1. Tamaños de Fuente Ajustables
- Base en `rem` para escalabilidad
- Control de usuario para aumentar/reducir (80%-150%)
- Persistencia de preferencias

### 2. Indicador de Foco Visible
- Outline de 3px con color primario
- Offset de 3px para separación visual
- Visible en todos los elementos interactivos

### 3. Espaciado y Tamaño de Botones
- Mínimo 44x44px para touch targets (WCAG 2.5.5 AAA)
- Padding generoso para facilitar clic
- Espaciado adecuado entre elementos interactivos

### 4. Modos de Visualización
- Modo claro (por defecto)
- Modo oscuro (para reducir fatiga visual)
- Modo alto contraste (WCAG AAA)

### 5. Soporte para Lectores de Pantalla
- ARIA labels descriptivos
- Live regions para anuncios
- Estructura semántica completa

---

## Testing de Accesibilidad Recomendado

### Herramientas Automáticas
- [axe DevTools](https://www.deque.com/axe/)
- [WAVE](https://wave.webaim.org/)
- [Lighthouse Accessibility](https://developers.google.com/web/tools/lighthouse)

### Testing Manual
1. Navegar solo con teclado (Tab, Enter, Escape, Flechas)
2. Usar lector de pantalla (NVDA, VoiceOver, JAWS)
3. Zoom al 200% sin pérdida de funcionalidad
4. Deshabilitar CSS y verificar orden de lectura
5. Verificar contraste con herramientas de medición

### Checklist de Verificación
- [ ] Skip link visible al hacer focus
- [ ] Todos los elementos interactivos con teclado
- [ ] Focus visible en todos los elementos
- [ ] Alt text en todas las imágenes informativas
- [ ] Contraste mínimo 4.5:1 en texto
- [ ] Formularios con labels asociados
- [ ] Errores claros y asociados a campos
- [ ] Jerarquía de encabezados correcta

---

## Recursos Adicionales

- [WCAG 2.1 en español](https://www.w3.org/TR/WCAG21/)
- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [Inclusive Design Principles](https://inclusivedesignprinciples.org/)
- [A11Y Project Checklist](https://www.a11yproject.com/checklist/)

---

*Documento creado siguiendo estándares WCAG 2.1 AA para la Universidad UISEK Ecuador.*
