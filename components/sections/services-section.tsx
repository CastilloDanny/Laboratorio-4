import { 
  Accessibility, 
  BookOpen, 
  HeartHandshake, 
  Laptop,
  GraduationCap,
  Globe
} from 'lucide-react'

/**
 * ServicesSection - Servicios de apoyo estudiantil
 * 
 * WCAG Implementados:
 * - 1.3.1 Info and Relationships: Lista semántica de servicios
 * - 1.4.1 Use of Color: Iconos + texto, no solo color
 * - 2.4.6 Headings and Labels: Títulos descriptivos
 * 
 * Beneficios:
 * - Información clara sobre servicios de inclusión
 * - Grid responsive para diferentes dispositivos
 * - Iconos decorativos con aria-hidden
 */

const services = [
  {
    id: 'accesibilidad',
    title: 'Centro de Accesibilidad',
    description: 'Apoyo integral para estudiantes con discapacidad. Adaptaciones curriculares, tecnología asistiva y acompañamiento personalizado.',
    icon: Accessibility,
    features: ['Intérpretes de lengua de señas', 'Material en formato accesible', 'Tutorías especializadas']
  },
  {
    id: 'biblioteca',
    title: 'Biblioteca Digital',
    description: 'Acceso 24/7 a recursos académicos en múltiples formatos. Audiolibros, lectores de pantalla compatibles y zoom de texto.',
    icon: BookOpen,
    features: ['Base de datos científicas', 'Libros electrónicos', 'Revistas indexadas']
  },
  {
    id: 'bienestar',
    title: 'Bienestar Estudiantil',
    description: 'Servicios de salud física y mental. Consejería psicológica, nutrición y actividades deportivas adaptadas.',
    icon: HeartHandshake,
    features: ['Atención psicológica', 'Deporte inclusivo', 'Grupos de apoyo']
  },
  {
    id: 'tecnologia',
    title: 'Laboratorios Tecnológicos',
    description: 'Equipos de última generación con software especializado y estaciones de trabajo accesibles para todos.',
    icon: Laptop,
    features: ['Software especializado', 'Hardware adaptado', 'Soporte técnico 24/7']
  },
  {
    id: 'becas',
    title: 'Becas y Financiamiento',
    description: 'Programas de apoyo económico para garantizar que el acceso a la educación sea una realidad para todos.',
    icon: GraduationCap,
    features: ['Becas de excelencia', 'Crédito educativo', 'Trabajos en campus']
  },
  {
    id: 'internacional',
    title: 'Relaciones Internacionales',
    description: 'Convenios con universidades de todo el mundo. Programas de intercambio y doble titulación.',
    icon: Globe,
    features: ['Intercambio estudiantil', 'Doble titulación', 'Idiomas']
  }
]

export function ServicesSection() {
  return (
    <section 
      id="servicios"
      className="py-20 bg-background"
      aria-labelledby="services-heading"
    >
      <div className="container mx-auto px-4">
        {/* Encabezado */}
        <div className="text-center mb-16">
          <span className="inline-block bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-medium mb-4">
            Servicios
          </span>
          <h2 
            id="services-heading"
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
          >
            Servicios de Apoyo Estudiantil
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Ofrecemos una red completa de servicios diseñados para apoyar tu 
            éxito académico y bienestar integral durante tu formación universitaria.
          </p>
        </div>

        {/* Grid de servicios */}
        <div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          role="list"
          aria-label="Lista de servicios de apoyo estudiantil"
        >
          {services.map((service) => (
            <article 
              key={service.id}
              className="group bg-card border border-border rounded-xl p-6 hover:shadow-lg hover:border-primary/30 transition-all duration-300"
              role="listitem"
              aria-labelledby={`service-title-${service.id}`}
            >
              {/* Icono */}
              <div 
                className="bg-primary/10 text-primary w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                aria-hidden="true"
              >
                <service.icon className="h-7 w-7" />
              </div>

              {/* Título */}
              <h3 
                id={`service-title-${service.id}`}
                className="text-xl font-semibold text-foreground mb-3"
              >
                {service.title}
              </h3>

              {/* Descripción */}
              <p className="text-muted-foreground leading-relaxed mb-4">
                {service.description}
              </p>

              {/* Características */}
              <ul 
                className="space-y-2"
                aria-label={`Características del servicio ${service.title}`}
              >
                {service.features.map((feature, index) => (
                  <li 
                    key={index}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <span 
                      className="w-1.5 h-1.5 bg-secondary rounded-full flex-shrink-0"
                      aria-hidden="true"
                    ></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
