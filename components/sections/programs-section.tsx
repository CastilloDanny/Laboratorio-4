import Link from 'next/link'
import { 
  BookOpen, 
  GraduationCap, 
  Microscope, 
  Award,
  ArrowRight,
  Users,
  Clock,
  MapPin
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

/**
 * ProgramsSection - Sección de programas académicos
 * 
 * WCAG Implementados:
 * - 1.3.1 Info and Relationships: Estructura semántica con cards
 * - 2.4.6 Headings and Labels: Encabezados descriptivos
 * - 1.4.1 Use of Color: No solo color para transmitir información
 * 
 * Beneficios:
 * - Información organizada lógicamente
 * - Cards con roles y etiquetas ARIA
 * - Enlaces descriptivos
 */

const programs = [
  {
    id: 'pregrado',
    title: 'Pregrado',
    description: 'Carreras de licenciatura e ingeniería con enfoque práctico y vinculación laboral desde el primer semestre.',
    icon: BookOpen,
    stats: { careers: 25, duration: '4-5 años', modality: 'Presencial/Híbrido' },
    color: 'bg-primary',
    href: '#pregrado'
  },
  {
    id: 'posgrado',
    title: 'Posgrado',
    description: 'Maestrías y especializaciones diseñadas para profesionales que buscan profundizar su expertise.',
    icon: GraduationCap,
    stats: { careers: 18, duration: '1-2 años', modality: 'Presencial/Online' },
    color: 'bg-secondary',
    href: '#posgrado'
  },
  {
    id: 'doctorados',
    title: 'Doctorados',
    description: 'Programas de investigación doctoral con líneas de investigación de alto impacto científico.',
    icon: Microscope,
    stats: { careers: 5, duration: '3-4 años', modality: 'Presencial' },
    color: 'bg-accent-foreground',
    href: '#doctorados'
  },
  {
    id: 'continua',
    title: 'Educación Continua',
    description: 'Cursos, diplomados y certificaciones para actualización profesional permanente.',
    icon: Award,
    stats: { careers: 50, duration: '3-12 meses', modality: 'Online/Presencial' },
    color: 'bg-chart-4',
    href: '#continua'
  }
]

export function ProgramsSection() {
  return (
    <section 
      id="programas"
      className="py-20 bg-muted"
      aria-labelledby="programs-heading"
    >
      <div className="container mx-auto px-4">
        {/* Encabezado de sección */}
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            Oferta Académica
          </span>
          <h2 
            id="programs-heading"
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
          >
            Programas Académicos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Descubre nuestra amplia oferta de programas diseñados para formar 
            profesionales competentes y comprometidos con la sociedad.
          </p>
        </div>

        {/* Grid de programas */}
        <div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          role="list"
          aria-label="Lista de programas académicos"
        >
          {programs.map((program) => (
            <Card 
              key={program.id}
              className="group hover:shadow-lg transition-shadow duration-300 border-2 border-transparent hover:border-primary/20"
              role="listitem"
            >
              <CardHeader>
                {/* Icono con color accesible */}
                <div 
                  className={`${program.color} text-primary-foreground w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  aria-hidden="true"
                >
                  <program.icon className="h-7 w-7" />
                </div>
                <CardTitle className="text-xl">{program.title}</CardTitle>
                <CardDescription className="leading-relaxed">
                  {program.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                {/* Estadísticas del programa */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" aria-hidden="true" />
                    <span>{program.stats.careers} programas disponibles</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span>Duración: {program.stats.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>Modalidad: {program.stats.modality}</span>
                  </div>
                </div>

                {/* Enlace con texto descriptivo */}
                <Button 
                  asChild 
                  variant="outline" 
                  className="w-full group/btn touch-target bg-transparent"
                >
                  <Link href={program.href}>
                    Ver programas de {program.title.toLowerCase()}
                    <ArrowRight 
                      className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" 
                      aria-hidden="true" 
                    />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA adicional */}
        <div className="text-center mt-12">
          <Button 
            asChild 
            size="lg"
            className="touch-target"
          >
            <Link href="#catalogo">
              Explorar catálogo completo de programas
              <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
