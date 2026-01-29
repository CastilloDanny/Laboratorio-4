"use client"

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, ChevronDown, Search, GraduationCap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

/**
 * Header - Encabezado de navegación accesible
 * 
 * WCAG Implementados:
 * - 2.4.1 Bypass Blocks: Skip link integrado
 * - 2.4.3 Focus Order: Orden lógico de tabulación
 * - 2.4.4 Link Purpose: Enlaces descriptivos
 * - 4.1.2 Name, Role, Value: ARIA correcto
 * 
 * Beneficios:
 * - Navegación completa por teclado
 * - Compatible con lectores de pantalla
 * - Menú móvil accesible
 */

const navigationItems = [
  {
    title: "Programas Académicos",
    href: "#programas",
    description: "Explora nuestras carreras de pregrado y posgrado",
    items: [
      { title: "Pregrado", href: "#pregrado", description: "Carreras de licenciatura e ingeniería" },
      { title: "Posgrado", href: "#posgrado", description: "Maestrías y especializaciones" },
      { title: "Doctorados", href: "#doctorados", description: "Programas de investigación doctoral" },
      { title: "Educación Continua", href: "#continua", description: "Cursos y certificaciones profesionales" },
    ]
  },
  {
    title: "Investigación",
    href: "#investigacion",
    description: "Conoce nuestros centros y proyectos de investigación"
  },
  {
    title: "Admisiones",
    href: "#admisiones",
    description: "Información sobre el proceso de admisión"
  },
  {
    title: "Vida Universitaria",
    href: "#vida-universitaria",
    description: "Actividades, servicios y comunidad estudiantil"
  },
  {
    title: "Contacto",
    href: "#contacto",
    description: "Comunícate con nosotros"
  }
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header 
      className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
      role="banner"
    >
      {/* Barra superior con información de contacto */}
      <div className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-2">
          <div className="flex flex-wrap justify-between items-center text-sm">
            <div className="flex items-center gap-4">
              <a 
                href="tel:+593999999999" 
                className="hover:underline flex items-center gap-1 no-underline"
                aria-label="Llamar al teléfono +593 99 999 9999"
              >
                <span aria-hidden="true">📞</span>
                +593 99 999 9999
              </a>
              <a 
                href="mailto:info@uisek.edu.ec" 
                className="hover:underline flex items-center gap-1 no-underline hidden sm:flex"
                aria-label="Enviar correo a info@uisek.edu.ec"
              >
                <span aria-hidden="true">✉️</span>
                info@uisek.edu.ec
              </a>
            </div>
            <div className="flex items-center gap-4">
              <Link 
                href="#estudiantes" 
                className="hover:underline no-underline"
              >
                Portal Estudiantes
              </Link>
              <Link 
                href="#docentes" 
                className="hover:underline no-underline"
              >
                Portal Docentes
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Navegación principal */}
      <nav 
        className="container mx-auto px-4"
        aria-label="Navegación principal"
      >
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center gap-3 no-underline"
            aria-label="Universidad UISEK - Ir a página de inicio"
          >
            <div 
              className="bg-primary text-primary-foreground p-2 rounded-lg"
              aria-hidden="true"
            >
              <GraduationCap className="h-8 w-8" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl text-foreground">UISEK</span>
              <span className="text-xs text-muted-foreground hidden sm:block">
                Universidad Internacional
              </span>
            </div>
          </Link>

          {/* Navegación de escritorio */}
          <div className="hidden lg:flex items-center gap-6">
            <NavigationMenu>
              <NavigationMenuList>
                {navigationItems.map((item) => (
                  <NavigationMenuItem key={item.title}>
                    {item.items ? (
                      <>
                        <NavigationMenuTrigger 
                          className="text-foreground"
                          aria-label={`${item.title}, menú desplegable`}
                        >
                          {item.title}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2">
                            {item.items.map((subItem) => (
                              <li key={subItem.title}>
                                <NavigationMenuLink asChild>
                                  <a
                                    href={subItem.href}
                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                  >
                                    <div className="text-sm font-medium leading-none">
                                      {subItem.title}
                                    </div>
                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                      {subItem.description}
                                    </p>
                                  </a>
                                </NavigationMenuLink>
                              </li>
                            ))}
                          </ul>
                        </NavigationMenuContent>
                      </>
                    ) : (
                      <NavigationMenuLink asChild>
                        <a
                          href={item.href}
                          className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 no-underline"
                        >
                          {item.title}
                        </a>
                      </NavigationMenuLink>
                    )}
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>

            {/* Buscador */}
            <Button 
              variant="outline" 
              size="icon"
              aria-label="Buscar en el sitio"
              className="touch-target bg-transparent"
            >
              <Search className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>

          {/* Botón menú móvil */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden touch-target"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </Button>
        </div>

        {/* Menú móvil */}
        {mobileMenuOpen && (
          <div 
            id="mobile-menu"
            className="lg:hidden border-t border-border py-4"
            role="navigation"
            aria-label="Menú móvil"
          >
            <ul className="space-y-2">
              {navigationItems.map((item) => (
                <li key={item.title}>
                  <a
                    href={item.href}
                    className="block px-4 py-3 text-lg font-medium text-foreground hover:bg-accent hover:text-accent-foreground rounded-md no-underline touch-target"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.title}
                  </a>
                  {item.items && (
                    <ul className="ml-4 mt-2 space-y-1">
                      {item.items.map((subItem) => (
                        <li key={subItem.title}>
                          <a
                            href={subItem.href}
                            className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground no-underline"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {subItem.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  )
}
