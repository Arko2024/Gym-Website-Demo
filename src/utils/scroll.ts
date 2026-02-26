/**
 * Smooth scroll to a section with offset for sticky header.
 * @param elementId - id of the target element (without #)
 * @param headerOffset - pixels to subtract for sticky header (default 80)
 */
export function scrollToSection(elementId: string, headerOffset = 80): void {
  const el = document.getElementById(elementId)
  if (!el) return
  const elementPosition = el.getBoundingClientRect().top
  const offsetPosition = elementPosition + window.scrollY - headerOffset

  window.scrollTo({
    top: offsetPosition,
    behavior: 'smooth',
  })
}
