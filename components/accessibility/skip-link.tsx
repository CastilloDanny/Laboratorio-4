/**
 * SkipLink - Enlace para saltar al contenido principal
 * 
 * WCAG 2.4.1 - Bypass Blocks (Nivel A)
 * Permite a usuarios de teclado y lectores de pantalla
 * saltar directamente al contenido principal sin navegar
 * por todos los elementos del encabezado.
 * 
 * Beneficios:
 * - Usuarios de teclado: navegan más rápido
 * - Usuarios de lectores de pantalla: acceden al contenido directamente
 * - Usuarios con discapacidades motoras: menos pulsaciones de tecla
 */
export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="skip-link"
    >
      Saltar al contenido principal
    </a>
  )
}
