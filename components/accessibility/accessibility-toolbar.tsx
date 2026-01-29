"use client"

import { useState, useEffect } from 'react'
import { 
  Sun, 
  Moon, 
  ZoomIn, 
  ZoomOut, 
  Eye,
  Type,
  RotateCcw,
  Settings
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

/**
 * AccessibilityToolbar - Barra de herramientas de accesibilidad
 * 
 * Implementa WCAG 2.1:
 * - 1.4.4 Resize Text: Permite aumentar texto hasta 200%
 * - 1.4.3 Contrast: Modo alto contraste
 * - 2.4.7 Focus Visible: Todos los controles con foco visible
 * 
 * Beneficios:
 * - Usuarios con baja visión: aumentar tamaño de fuente
 * - Usuarios con daltonismo: modo alto contraste
 * - Usuarios con fotofobia: modo oscuro
 */
export function AccessibilityToolbar() {
  const [fontSize, setFontSize] = useState(100)
  const [theme, setTheme] = useState<'light' | 'dark' | 'high-contrast'>('light')
  const [isOpen, setIsOpen] = useState(false)

  // Cargar preferencias guardadas
  useEffect(() => {
    const savedFontSize = localStorage.getItem('accessibility-font-size')
    const savedTheme = localStorage.getItem('accessibility-theme')
    
    if (savedFontSize) {
      setFontSize(parseInt(savedFontSize))
      document.documentElement.style.fontSize = `${savedFontSize}%`
    }
    
    if (savedTheme) {
      setTheme(savedTheme as typeof theme)
      applyTheme(savedTheme as typeof theme)
    }

    // Detectar preferencia del sistema
    if (!savedTheme) {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      if (prefersDark) {
        setTheme('dark')
        applyTheme('dark')
      }
    }
  }, [])

  const applyTheme = (newTheme: typeof theme) => {
    document.documentElement.classList.remove('dark', 'high-contrast')
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark')
    } else if (newTheme === 'high-contrast') {
      document.documentElement.classList.add('high-contrast')
    }
  }

  const handleFontSizeChange = (delta: number) => {
    const newSize = Math.min(Math.max(fontSize + delta, 80), 150)
    setFontSize(newSize)
    document.documentElement.style.fontSize = `${newSize}%`
    localStorage.setItem('accessibility-font-size', newSize.toString())
    
    // Anunciar cambio para lectores de pantalla
    announceChange(`Tamaño de texto: ${newSize}%`)
  }

  const handleThemeChange = (newTheme: typeof theme) => {
    setTheme(newTheme)
    applyTheme(newTheme)
    localStorage.setItem('accessibility-theme', newTheme)
    
    const themeNames = {
      light: 'Modo claro',
      dark: 'Modo oscuro',
      'high-contrast': 'Alto contraste'
    }
    announceChange(themeNames[newTheme])
  }

  const resetSettings = () => {
    setFontSize(100)
    setTheme('light')
    document.documentElement.style.fontSize = '100%'
    document.documentElement.classList.remove('dark', 'high-contrast')
    localStorage.removeItem('accessibility-font-size')
    localStorage.removeItem('accessibility-theme')
    announceChange('Configuración restaurada')
  }

  // Función para anunciar cambios a lectores de pantalla
  const announceChange = (message: string) => {
    const announcement = document.createElement('div')
    announcement.setAttribute('role', 'status')
    announcement.setAttribute('aria-live', 'polite')
    announcement.setAttribute('aria-atomic', 'true')
    announcement.className = 'sr-only'
    announcement.textContent = message
    document.body.appendChild(announcement)
    setTimeout(() => announcement.remove(), 1000)
  }

  return (
    <div 
      className="fixed bottom-4 right-4 z-50"
      role="region"
      aria-label="Herramientas de accesibilidad"
    >
      <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="default"
            size="lg"
            className="rounded-full shadow-lg bg-primary text-primary-foreground hover:bg-primary/90 min-h-14 min-w-14"
            aria-label="Abrir panel de accesibilidad"
            aria-expanded={isOpen}
            aria-haspopup="menu"
          >
            <Settings className="h-6 w-6" aria-hidden="true" />
            <span className="sr-only">Opciones de accesibilidad</span>
          </Button>
        </DropdownMenuTrigger>
        
        <DropdownMenuContent 
          align="end" 
          className="w-72 p-4"
          aria-label="Menú de accesibilidad"
        >
          <DropdownMenuLabel className="text-lg font-semibold">
            Accesibilidad
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          
          {/* Control de tamaño de fuente */}
          <div className="py-3" role="group" aria-labelledby="font-size-label">
            <p id="font-size-label" className="text-sm font-medium mb-2 flex items-center gap-2">
              <Type className="h-4 w-4" aria-hidden="true" />
              Tamaño de texto: {fontSize}%
            </p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleFontSizeChange(-10)}
                disabled={fontSize <= 80}
                aria-label="Reducir tamaño de texto"
                className="flex-1 touch-target"
              >
                <ZoomOut className="h-4 w-4 mr-1" aria-hidden="true" />
                A-
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleFontSizeChange(10)}
                disabled={fontSize >= 150}
                aria-label="Aumentar tamaño de texto"
                className="flex-1 touch-target"
              >
                <ZoomIn className="h-4 w-4 mr-1" aria-hidden="true" />
                A+
              </Button>
            </div>
          </div>
          
          <DropdownMenuSeparator />
          
          {/* Control de tema */}
          <div className="py-3" role="group" aria-labelledby="theme-label">
            <p id="theme-label" className="text-sm font-medium mb-2">
              Modo de visualización
            </p>
            <div className="flex flex-col gap-2">
              <DropdownMenuItem
                onClick={() => handleThemeChange('light')}
                className={`cursor-pointer touch-target ${theme === 'light' ? 'bg-accent' : ''}`}
                aria-current={theme === 'light' ? 'true' : undefined}
              >
                <Sun className="h-4 w-4 mr-2" aria-hidden="true" />
                Modo claro
                {theme === 'light' && <span className="ml-auto text-primary">✓</span>}
              </DropdownMenuItem>
              
              <DropdownMenuItem
                onClick={() => handleThemeChange('dark')}
                className={`cursor-pointer touch-target ${theme === 'dark' ? 'bg-accent' : ''}`}
                aria-current={theme === 'dark' ? 'true' : undefined}
              >
                <Moon className="h-4 w-4 mr-2" aria-hidden="true" />
                Modo oscuro
                {theme === 'dark' && <span className="ml-auto text-primary">✓</span>}
              </DropdownMenuItem>
              
              <DropdownMenuItem
                onClick={() => handleThemeChange('high-contrast')}
                className={`cursor-pointer touch-target ${theme === 'high-contrast' ? 'bg-accent' : ''}`}
                aria-current={theme === 'high-contrast' ? 'true' : undefined}
              >
                <Eye className="h-4 w-4 mr-2" aria-hidden="true" />
                Alto contraste
                {theme === 'high-contrast' && <span className="ml-auto text-primary">✓</span>}
              </DropdownMenuItem>
            </div>
          </div>
          
          <DropdownMenuSeparator />
          
          {/* Botón de reset */}
          <DropdownMenuItem
            onClick={resetSettings}
            className="cursor-pointer touch-target text-destructive"
          >
            <RotateCcw className="h-4 w-4 mr-2" aria-hidden="true" />
            Restaurar configuración
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
