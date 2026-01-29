import { SkipLink } from '@/components/accessibility/skip-link'
import { AccessibilityToolbar } from '@/components/accessibility/accessibility-toolbar'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { HeroSection } from '@/components/sections/hero-section'
import { ProgramsSection } from '@/components/sections/programs-section'
import { ServicesSection } from '@/components/sections/services-section'
import { NewsSection } from '@/components/sections/news-section'
import { ContactSection } from '@/components/sections/contact-section'

/**
 * Página Principal - Universidad UNIACCESO
 * 
 * Estructura HTML5 semántica completa:
 * - SkipLink: Para saltar al contenido (WCAG 2.4.1)
 * - Header: Navegación principal con role="banner"
 * - Main: Contenido principal con id para skip link
 * - Footer: Información de contacto con role="contentinfo"
 * 
 * Características de accesibilidad implementadas:
 * 
 * PRINCIPIO 1 - PERCEPTIBLE:
 * - 1.1.1 Non-text Content: Alt text en imágenes
 * - 1.3.1 Info and Relationships: HTML semántico
 * - 1.3.2 Meaningful Sequence: Orden lógico de lectura
 * - 1.4.1 Use of Color: No solo color para información
 * - 1.4.3 Contrast: Ratio 4.5:1+ en todo el texto
 * - 1.4.4 Resize Text: Fuente escalable con rem
 * 
 * PRINCIPIO 2 - OPERABLE:
 * - 2.1.1 Keyboard: Navegación completa por teclado
 * - 2.4.1 Bypass Blocks: Skip link implementado
 * - 2.4.3 Focus Order: Orden lógico de foco
 * - 2.4.4 Link Purpose: Enlaces descriptivos
 * - 2.4.6 Headings and Labels: Jerarquía correcta h1-h6
 * - 2.4.7 Focus Visible: Indicador de foco claro
 * 
 * PRINCIPIO 3 - COMPRENSIBLE:
 * - 3.1.1 Language of Page: lang="es" en html
 * - 3.2.3 Consistent Navigation: Navegación consistente
 * - 3.3.1 Error Identification: Errores claros en formularios
 * - 3.3.2 Labels or Instructions: Labels visibles
 * 
 * PRINCIPIO 4 - ROBUSTO:
 * - 4.1.1 Parsing: HTML válido
 * - 4.1.2 Name, Role, Value: ARIA correcto
 */
export default function HomePage() {
  return (
    <>
      {/* Skip Link - Permite saltar al contenido principal */}
      <SkipLink />
      
      {/* Header con navegación accesible */}
      <Header />
      
      {/* Contenido principal */}
      <main id="main-content" tabIndex={-1}>
        {/* Hero - Única sección con h1 */}
        <HeroSection />
        
        {/* Programas académicos */}
        <ProgramsSection />
        
        {/* Servicios de apoyo */}
        <ServicesSection />
        
        {/* Noticias y eventos */}
        <NewsSection />
        
        {/* Formulario de contacto */}
        <ContactSection />
      </main>
      
      {/* Footer con información de contacto */}
      <Footer />
      
      {/* Barra de accesibilidad flotante */}
      <AccessibilityToolbar />
    </>
  )
}
