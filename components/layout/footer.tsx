import Link from 'next/link'
import { GraduationCap, MapPin, Phone, Mail, Clock, Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react'

/**
 * Footer - Pie de página accesible
 * 
 * WCAG Implementados:
 * - 1.4.3 Contrast: Texto con contraste adecuado
 * - 2.4.4 Link Purpose: Enlaces descriptivos
 * - 4.1.1 Parsing: HTML semántico válido
 * 
 * Beneficios:
 * - Información de contacto clara y accesible
 * - Enlaces bien organizados por categorías
 * - Redes sociales con etiquetas descriptivas
 */

const footerLinks = {
  universidad: [
    { title: "Sobre nosotros", href: "#sobre" },
    { title: "Historia", href: "#historia" },
    { title: "Misión y Visión", href: "#mision" },
    { title: "Autoridades", href: "#autoridades" },
    { title: "Acreditaciones", href: "#acreditaciones" },
  ],
  academico: [
    { title: "Pregrado", href: "#pregrado" },
    { title: "Posgrado", href: "#posgrado" },
    { title: "Doctorados", href: "#doctorados" },
    { title: "Educación Continua", href: "#continua" },
    { title: "Calendario Académico", href: "#calendario" },
  ],
  estudiantes: [
    { title: "Portal Estudiantil", href: "#portal" },
    { title: "Biblioteca Virtual", href: "#biblioteca" },
    { title: "Bienestar Universitario", href: "#bienestar" },
    { title: "Becas y Financiamiento", href: "#becas" },
    { title: "Servicios de Apoyo", href: "#apoyo" },
  ],
  recursos: [
    { title: "Política de Privacidad", href: "#privacidad" },
    { title: "Términos de Uso", href: "#terminos" },
    { title: "Mapa del Sitio", href: "#mapa" },
    { title: "Accesibilidad", href: "#accesibilidad" },
    { title: "Preguntas Frecuentes", href: "#faq" },
  ]
}

const socialLinks = [
  { name: "Facebook", href: "#facebook", icon: Facebook },
  { name: "Twitter", href: "#twitter", icon: Twitter },
  { name: "Instagram", href: "#instagram", icon: Instagram },
  { name: "LinkedIn", href: "#linkedin", icon: Linkedin },
  { name: "YouTube", href: "#youtube", icon: Youtube },
]

export function Footer() {
  return (
    <footer 
      className="bg-foreground text-background"
      role="contentinfo"
      aria-label="Pie de página"
    >
      {/* Sección principal */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Información de la universidad */}
          <div className="lg:col-span-4">
            <Link 
              href="/" 
              className="flex items-center gap-3 mb-8 no-underline"
              aria-label="Universidad UISEK - Ir a página de inicio"
            >
              <div 
                className="bg-primary text-primary-foreground p-2 rounded-lg"
                aria-hidden="true"
              >
                <GraduationCap className="h-8 w-8" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl text-background">UISEK</span>
                <span className="text-xs text-background/70">Universidad Internacional</span>
              </div>
            </Link>
            
            <p className="text-sm text-background/80 leading-relaxed mb-8">
              Formando profesionales comprometidos con la excelencia académica, 
              la investigación y el desarrollo sostenible del Ecuador.
            </p>

            {/* Información de contacto */}
            <address className="not-italic space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 text-amber-400 flex-shrink-0" aria-hidden="true" />
                <span>Alberto Einstein s/n y 5ta. Transversal, Quito, Ecuador</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-amber-400 flex-shrink-0" aria-hidden="true" />
                <a 
                  href="tel:+59323974800" 
                  className="hover:text-amber-400 transition-colors no-underline"
                  aria-label="Llamar al +593 2 397 4800"
                >
                  +593 2 397 4800
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-amber-400 flex-shrink-0" aria-hidden="true" />
                <a 
                  href="mailto:info@uisek.edu.ec" 
                  className="hover:text-amber-400 transition-colors no-underline"
                  aria-label="Enviar correo a info@uisek.edu.ec"
                >
                  info@uisek.edu.ec
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-amber-400 flex-shrink-0" aria-hidden="true" />
                <span>Lun - Vie: 8:00 - 18:00</span>
              </div>
            </address>
          </div>

          {/* Enlaces de navegación */}
          <nav aria-label="Enlaces del footer" className="lg:col-span-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <h2 className="font-semibold text-lg mb-6 text-background border-b border-background/20 pb-2">Universidad</h2>
                <ul className="space-y-3">
                  {footerLinks.universidad.map((link) => (
                    <li key={link.title}>
                      <Link 
                        href={link.href}
                        className="text-sm text-background/80 hover:text-amber-400 transition-colors no-underline block py-1"
                      >
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-semibold text-lg mb-6 text-background border-b border-background/20 pb-2">Académico</h2>
                <ul className="space-y-3">
                  {footerLinks.academico.map((link) => (
                    <li key={link.title}>
                      <Link 
                        href={link.href}
                        className="text-sm text-background/80 hover:text-amber-400 transition-colors no-underline block py-1"
                      >
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-semibold text-lg mb-6 text-background border-b border-background/20 pb-2">Estudiantes</h2>
                <ul className="space-y-3">
                  {footerLinks.estudiantes.map((link) => (
                    <li key={link.title}>
                      <Link 
                        href={link.href}
                        className="text-sm text-background/80 hover:text-amber-400 transition-colors no-underline block py-1"
                      >
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-semibold text-lg mb-6 text-background border-b border-background/20 pb-2">Recursos</h2>
                <ul className="space-y-3">
                  {footerLinks.recursos.map((link) => (
                    <li key={link.title}>
                      <Link 
                        href={link.href}
                        className="text-sm text-background/80 hover:text-amber-400 transition-colors no-underline block py-1"
                      >
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </nav>
        </div>
      </div>

      {/* Barra inferior */}
      <div className="border-t border-background/20 mt-8">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-sm text-background/70 text-center md:text-left">
              © {new Date().getFullYear()} Universidad UISEK. Todos los derechos reservados.
            </p>
            
            {/* Redes sociales */}
            <nav aria-label="Redes sociales">
              <ul className="flex items-center gap-2">
                {socialLinks.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      className="text-background/70 hover:text-amber-400 hover:bg-background/10 transition-colors no-underline p-3 inline-flex items-center justify-center rounded-lg touch-target"
                      aria-label={`Síguenos en ${social.name}`}
                    >
                      <social.icon className="h-5 w-5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}
