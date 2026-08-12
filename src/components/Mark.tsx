export function Mark({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 32" className={className} aria-hidden>
      <path d="M3 30 L13 2 H16.2 L6.2 30 H3Z" fill="#F25C05" />
      <path d="M12.4 30 L22.4 2 H25.6 L15.6 30 H12.4Z" fill="#F6F1EA" />
      <path d="M21.8 30 L31.8 2 H34 L24 30 H21.8Z" fill="#F25C05" />
    </svg>
  )
}
