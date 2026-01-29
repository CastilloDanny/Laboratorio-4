import Link from 'next/link'
import { Calendar, ArrowRight, Clock, Tag } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

/**
 * NewsSection - Sección de noticias y eventos
 * 
 * WCAG Implementados:
 * - 1.3.1 Info and Relationships: Articles semánticos
 * - 1.4.5 Images of Text: No texto en imágenes
 * - 2.4.4 Link Purpose: "Leer más sobre [título]" en lugar de "Leer más"
 * 
 * Beneficios:
 * - Estructura de article para lectores de pantalla
 * - Fechas con formato legible y accesible
 * - Enlaces contextuales
 */

const news = [
  {
    id: 1,
    title: 'Convocatoria abierta para becas de excelencia académica 2026',
    excerpt: 'La universidad abre inscripciones para el programa de becas que beneficiará a más de 500 estudiantes con excelente rendimiento académico.',
    category: 'Becas',
    date: '2026-01-25',
    readTime: '3 min',
    image: '/news-becas.jpg',
    href: '#noticia-1'
  },
  {
    id: 2,
    title: 'Nuevo centro de investigación en inteligencia artificial inaugurado',
    excerpt: 'Con una inversión de 2 millones de dólares, el centro promoverá la investigación en IA aplicada a problemas sociales.',
    category: 'Investigación',
    date: '2026-01-20',
    readTime: '5 min',
    image: '/news-ia.jpg',
    href: '#noticia-2'
  },
  {
    id: 3,
    title: 'Estudiantes representarán al país en competencia internacional de robótica',
    excerpt: 'El equipo de robótica fue seleccionado para participar en el Mundial de Robótica que se realizará en Japón.',
    category: 'Logros',
    date: '2026-01-15',
    readTime: '4 min',
    image: '/news-robotica.jpg',
    href: '#noticia-3'
  }
]

const events = [
  {
    id: 1,
    title: 'Jornada de Puertas Abiertas',
    date: '2026-02-15',
    time: '09:00 - 17:00',
    location: 'Campus Principal',
    href: '#evento-1'
  },
  {
    id: 2,
    title: 'Conferencia Internacional de Sostenibilidad',
    date: '2026-02-20',
    time: '10:00 - 18:00',
    location: 'Auditorio Central',
    href: '#evento-2'
  },
  {
    id: 3,
    title: 'Feria de Empleo y Prácticas Profesionales',
    date: '2026-03-05',
    time: '08:00 - 16:00',
    location: 'Centro de Convenciones',
    href: '#evento-3'
  }
]

// Función para formatear fechas de forma accesible
function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('es-EC', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

export function NewsSection() {
  return (
    <section 
      id="noticias"
      className="py-20 bg-background"
      aria-labelledby="news-heading"
    >
      <div className="container mx-auto px-4">
        {/* Encabezado */}
        <div className="text-center mb-16">
          <span className="inline-block bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-medium mb-4">
            Actualidad
          </span>
          <h2 
            id="news-heading"
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
          >
            Noticias y Eventos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Mantente informado sobre las últimas novedades, logros y 
            actividades de nuestra comunidad universitaria.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Columna de noticias */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <span className="bg-primary w-1 h-6 rounded" aria-hidden="true"></span>
              Últimas Noticias
            </h3>
            
            <div className="space-y-6">
              {news.map((item) => (
                <article 
                  key={item.id}
                  className="group"
                  aria-labelledby={`news-title-${item.id}`}
                >
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="flex flex-col md:flex-row">
                      {/* Imagen placeholder con color accesible */}
                      <div 
                        className="md:w-1/3 h-48 md:h-auto bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center"
                        aria-hidden="true"
                      >
                        <div className="text-4xl opacity-50">📰</div>
                      </div>
                      
                      <div className="md:w-2/3 p-6">
                        {/* Metadatos */}
                        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-3">
                          <span className="inline-flex items-center gap-1 bg-primary/10 text-primary px-2 py-1 rounded">
                            <Tag className="h-3 w-3" aria-hidden="true" />
                            {item.category}
                          </span>
                          <time 
                            dateTime={item.date}
                            className="flex items-center gap-1"
                          >
                            <Calendar className="h-3 w-3" aria-hidden="true" />
                            {formatDate(item.date)}
                          </time>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            {item.readTime} de lectura
                          </span>
                        </div>
                        
                        {/* Título */}
                        <h4 
                          id={`news-title-${item.id}`}
                          className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors"
                        >
                          <Link href={item.href} className="no-underline text-foreground hover:text-primary">
                            {item.title}
                          </Link>
                        </h4>
                        
                        {/* Extracto */}
                        <p className="text-muted-foreground leading-relaxed mb-4">
                          {item.excerpt}
                        </p>
                        
                        {/* Enlace descriptivo - NO "Leer más" */}
                        <Link 
                          href={item.href}
                          className="inline-flex items-center text-primary font-medium hover:underline"
                          aria-label={`Leer artículo completo: ${item.title}`}
                        >
                          Leer artículo completo
                          <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </Card>
                </article>
              ))}
            </div>

            <div className="text-center mt-8">
              <Button asChild variant="outline" className="touch-target bg-transparent">
                <Link href="#todas-noticias">
                  Ver todas las noticias
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Columna de eventos */}
          <div>
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <span className="bg-secondary w-1 h-6 rounded" aria-hidden="true"></span>
              Próximos Eventos
            </h3>
            
            <div className="space-y-4">
              {events.map((event) => (
                <Card 
                  key={event.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-start gap-4">
                      {/* Fecha visual */}
                      <div 
                        className="bg-primary text-primary-foreground rounded-lg p-3 text-center min-w-16"
                        aria-hidden="true"
                      >
                        <div className="text-2xl font-bold">
                          {new Date(event.date).getDate()}
                        </div>
                        <div className="text-xs uppercase">
                          {new Date(event.date).toLocaleDateString('es-EC', { month: 'short' })}
                        </div>
                      </div>
                      
                      <div>
                        <CardTitle className="text-base">
                          <Link 
                            href={event.href} 
                            className="no-underline text-foreground hover:text-primary"
                          >
                            {event.title}
                          </Link>
                        </CardTitle>
                        <CardDescription className="mt-1">
                          <time dateTime={event.date}>
                            {formatDate(event.date)}
                          </time>
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="pt-0">
                    <div className="flex flex-col gap-1 text-sm text-muted-foreground ml-20">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {event.time}
                      </span>
                      <span>{event.location}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-6">
              <Button asChild variant="outline" size="sm" className="touch-target bg-transparent">
                <Link href="#calendario">
                  Ver calendario completo
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
