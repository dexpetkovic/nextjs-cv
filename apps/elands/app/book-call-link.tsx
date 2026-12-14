type BookCallLinkProps = {
  variant?: 'navigation' | 'accent'
}

export function BookCallLink({ variant }: BookCallLinkProps) {
  return (
    <a
      className="book-call-link"
      data-variant={variant}
      href="https://cal.com/dexpetkovic/1-on-1"
      target="_blank"
      rel="noopener noreferrer"
    >
      Book a call
    </a>
  )
}
