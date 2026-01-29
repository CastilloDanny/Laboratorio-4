import Link from 'next/link'
import { ArrowRight, PlayCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

/**
 * HeroSection - Sección principal de bienvenida
 * 
 * WCAG Implementados:
 * - 1.4.3 Contrast: Texto sobre imagen con overlay para contraste
 * - 1.4.5 Images of Text: No texto en imágenes
 * - 2.4.4 Link Purpose: Botones descriptivos (no "clic aquí")
 * - 1.1.1 Non-text Content: Imagen decorativa con alt vacío
 * 
 * Beneficios:
 * - Alto contraste para visibilidad
 * - Botones con tamaño táctil adecuado
 * - Textos descriptivos para lectores de pantalla
 */
export function HeroSection() {
  return (
    <section 
      className="relative min-h-[80vh] flex items-center justify-center overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Imagen de fondo con overlay para contraste */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-secondary"
        aria-hidden="true"
      >
        {/* Patrón decorativo */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      {/* Contenido */}
      <div className="relative container mx-auto px-4 py-16 text-center text-primary-foreground">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div 
            className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full px-4 py-2 mb-8"
            role="presentation"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
            </span>
            <span className="text-sm font-medium">Admisiones abiertas 2026</span>
          </div>

          {/* Título principal - único h1 en la página */}
          <h1 
            id="hero-heading"
            className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-balance"
          >
            Educación Superior{' '}
            <span className="text-amber-300 font-extrabold">Inclusiva</span> y{' '}
            <span className="text-amber-300 font-extrabold">Accesible</span>
          </h1>

          {/* Subtítulo con ancho legible */}
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-10 mx-auto leading-relaxed readable-width">
            Formamos profesionales íntegros con pensamiento crítico, 
            comprometidos con el desarrollo sostenible y la innovación. 
            Tu futuro comienza aquí.
          </p>

          {/* Botones de acción - textos descriptivos, no "clic aquí" */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              asChild
              size="lg"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-lg px-8 py-6 touch-target"
            >
              <Link href="#admisiones">
                Iniciar proceso de admisión
                <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
              </Link>
            </Button>
            
            <Button 
              asChild
              variant="outline"
              size="lg"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-lg px-8 py-6 touch-target bg-transparent"
            >
              <Link href="#tour-virtual">
                <PlayCircle className="mr-2 h-5 w-5" aria-hidden="true" />
                Ver tour virtual del campus
              </Link>
            </Button>
          </div>

          {/* Estadísticas */}
          <div 
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-8 border-t border-primary-foreground/20"
            role="list"
            aria-label="Estadísticas de la universidad"
          >
            <div role="listitem" className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-amber-300">50+</div>
              <div className="text-sm text-primary-foreground/90 mt-1">Años de experiencia</div>
            </div>
            <div role="listitem" className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-amber-300">15K+</div>
              <div className="text-sm text-primary-foreground/90 mt-1">Estudiantes activos</div>
            </div>
            <div role="listitem" className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-amber-300">95%</div>
              <div className="text-sm text-primary-foreground/90 mt-1">Tasa de empleabilidad</div>
            </div>
            <div role="listitem" className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-amber-300">100+</div>
              <div className="text-sm text-primary-foreground/90 mt-1">Programas académicos</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
