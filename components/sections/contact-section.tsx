"use client"

import React from "react"

import { useState } from 'react'
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

/**
 * ContactSection - Formulario de contacto accesible
 * 
 * WCAG Implementados:
 * - 1.3.1 Info and Relationships: Labels asociados correctamente
 * - 1.3.5 Identify Input Purpose: autocomplete attributes
 * - 2.4.6 Headings and Labels: Labels descriptivos
 * - 3.3.1 Error Identification: Mensajes de error claros
 * - 3.3.2 Labels or Instructions: Instrucciones claras
 * - 4.1.2 Name, Role, Value: ARIA en campos de formulario
 * 
 * Beneficios:
 * - Formulario completamente navegable por teclado
 * - Labels siempre visibles (no solo placeholders)
 * - Mensajes de error asociados a campos
 * - Indicadores de campos obligatorios
 */

interface FormData {
  nombre: string
  email: string
  telefono: string
  motivo: string
  mensaje: string
}

interface FormErrors {
  nombre?: string
  email?: string
  mensaje?: string
}

export function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    nombre: '',
    email: '',
    telefono: '',
    motivo: '',
    mensaje: ''
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  // Validación accesible
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}
    
    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es obligatorio'
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'El correo electrónico es obligatorio'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Ingresa un correo electrónico válido'
    }
    
    if (!formData.mensaje.trim()) {
      newErrors.mensaje = 'El mensaje es obligatorio'
    } else if (formData.mensaje.trim().length < 10) {
      newErrors.mensaje = 'El mensaje debe tener al menos 10 caracteres'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      // Anunciar errores a lectores de pantalla
      const errorCount = Object.keys(errors).length
      announceToScreenReader(`Hay ${errorCount} errores en el formulario. Por favor, corrígelos antes de enviar.`)
      return
    }
    
    setStatus('loading')
    
    // Simular envío
    setTimeout(() => {
      setStatus('success')
      announceToScreenReader('Mensaje enviado correctamente. Nos pondremos en contacto contigo pronto.')
    }, 2000)
  }

  // Anunciar mensajes a lectores de pantalla
  const announceToScreenReader = (message: string) => {
    const announcement = document.createElement('div')
    announcement.setAttribute('role', 'alert')
    announcement.setAttribute('aria-live', 'assertive')
    announcement.className = 'sr-only'
    announcement.textContent = message
    document.body.appendChild(announcement)
    setTimeout(() => announcement.remove(), 1000)
  }

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Limpiar error al escribir
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  return (
    <section 
      id="contacto"
      className="py-20 bg-muted"
      aria-labelledby="contact-heading"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Encabezado */}
          <div className="text-center mb-12">
            <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
              Contacto
            </span>
            <h2 
              id="contact-heading"
              className="text-3xl md:text-4xl font-bold text-foreground mb-4"
            >
              ¿Tienes preguntas?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Completa el formulario y nuestro equipo te responderá en menos de 24 horas hábiles.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Formulario de contacto</CardTitle>
              <CardDescription>
                Los campos marcados con asterisco (*) son obligatorios.
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              {status === 'success' ? (
                <div 
                  className="text-center py-8"
                  role="status"
                  aria-live="polite"
                >
                  <CheckCircle className="h-16 w-16 text-secondary mx-auto mb-4" aria-hidden="true" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    ¡Mensaje enviado correctamente!
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Gracias por contactarnos. Te responderemos pronto.
                  </p>
                  <Button 
                    onClick={() => {
                      setStatus('idle')
                      setFormData({ nombre: '', email: '', telefono: '', motivo: '', mensaje: '' })
                    }}
                    className="touch-target"
                  >
                    Enviar otro mensaje
                  </Button>
                </div>
              ) : (
                <form 
                  onSubmit={handleSubmit}
                  noValidate
                  aria-describedby="form-instructions"
                >
                  <p id="form-instructions" className="sr-only">
                    Formulario de contacto. Todos los campos marcados con asterisco son obligatorios.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Nombre */}
                    <div className="space-y-2">
                      <Label htmlFor="nombre">
                        Nombre completo <span className="text-destructive" aria-hidden="true">*</span>
                        <span className="sr-only">(obligatorio)</span>
                      </Label>
                      <Input
                        id="nombre"
                        type="text"
                        value={formData.nombre}
                        onChange={(e) => handleChange('nombre', e.target.value)}
                        autoComplete="name"
                        aria-required="true"
                        aria-invalid={!!errors.nombre}
                        aria-describedby={errors.nombre ? 'nombre-error' : undefined}
                        className={errors.nombre ? 'border-destructive' : ''}
                      />
                      {errors.nombre && (
                        <p 
                          id="nombre-error" 
                          className="text-sm text-destructive flex items-center gap-1"
                          role="alert"
                        >
                          <AlertCircle className="h-4 w-4" aria-hidden="true" />
                          {errors.nombre}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <Label htmlFor="email">
                        Correo electrónico <span className="text-destructive" aria-hidden="true">*</span>
                        <span className="sr-only">(obligatorio)</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        autoComplete="email"
                        aria-required="true"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'email-error' : 'email-hint'}
                        className={errors.email ? 'border-destructive' : ''}
                      />
                      <p id="email-hint" className="text-xs text-muted-foreground">
                        Ejemplo: nombre@correo.com
                      </p>
                      {errors.email && (
                        <p 
                          id="email-error" 
                          className="text-sm text-destructive flex items-center gap-1"
                          role="alert"
                        >
                          <AlertCircle className="h-4 w-4" aria-hidden="true" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Teléfono */}
                    <div className="space-y-2">
                      <Label htmlFor="telefono">
                        Teléfono <span className="text-muted-foreground text-sm">(opcional)</span>
                      </Label>
                      <Input
                        id="telefono"
                        type="tel"
                        value={formData.telefono}
                        onChange={(e) => handleChange('telefono', e.target.value)}
                        autoComplete="tel"
                        aria-describedby="telefono-hint"
                      />
                      <p id="telefono-hint" className="text-xs text-muted-foreground">
                        Incluye código de país. Ej: +593 99 999 9999
                      </p>
                    </div>

                    {/* Motivo de contacto */}
                    <div className="space-y-2">
                      <Label htmlFor="motivo">
                        Motivo de contacto <span className="text-muted-foreground text-sm">(opcional)</span>
                      </Label>
                      <Select 
                        value={formData.motivo} 
                        onValueChange={(value) => handleChange('motivo', value)}
                      >
                        <SelectTrigger id="motivo">
                          <SelectValue placeholder="Selecciona una opción" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="admisiones">Información de admisiones</SelectItem>
                          <SelectItem value="academico">Consulta académica</SelectItem>
                          <SelectItem value="becas">Becas y financiamiento</SelectItem>
                          <SelectItem value="eventos">Eventos y actividades</SelectItem>
                          <SelectItem value="otro">Otro motivo</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Mensaje */}
                  <div className="space-y-2 mt-6">
                    <Label htmlFor="mensaje">
                      Mensaje <span className="text-destructive" aria-hidden="true">*</span>
                      <span className="sr-only">(obligatorio)</span>
                    </Label>
                    <Textarea
                      id="mensaje"
                      value={formData.mensaje}
                      onChange={(e) => handleChange('mensaje', e.target.value)}
                      rows={5}
                      aria-required="true"
                      aria-invalid={!!errors.mensaje}
                      aria-describedby={errors.mensaje ? 'mensaje-error' : 'mensaje-hint'}
                      className={errors.mensaje ? 'border-destructive' : ''}
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <p id="mensaje-hint">Mínimo 10 caracteres</p>
                      <p aria-live="polite">{formData.mensaje.length} caracteres</p>
                    </div>
                    {errors.mensaje && (
                      <p 
                        id="mensaje-error" 
                        className="text-sm text-destructive flex items-center gap-1"
                        role="alert"
                      >
                        <AlertCircle className="h-4 w-4" aria-hidden="true" />
                        {errors.mensaje}
                      </p>
                    )}
                  </div>

                  {/* Botón de envío */}
                  <div className="mt-8">
                    <Button 
                      type="submit"
                      size="lg"
                      className="w-full md:w-auto touch-target"
                      disabled={status === 'loading'}
                    >
                      {status === 'loading' ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" aria-hidden="true" />
                          Enviando mensaje...
                        </>
                      ) : (
                        <>
                          <Send className="mr-2 h-5 w-5" aria-hidden="true" />
                          Enviar mensaje
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
