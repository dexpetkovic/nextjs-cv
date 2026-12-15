import { BookCallLink } from './book-call-link'

export function SiteNavigation() {
  return (
    <nav className="navigation">
      <div className="navigation-inner">
        <a href="#top" className="brand">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22">
            <circle cx="11" cy="11" r="10" fill="#16171B"></circle>
            <path
              d="M6 14 L11 6 L16 14"
              fill="none"
              stroke="#F3D9B1"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></path>
          </svg>
          Elands AI
        </a>
        <div className="navigation-links">
          <a href="#services" className="muted-link">
            Services
          </a>
          <a href="#approach" className="muted-link">
            Approach
          </a>
          <a href="#work" className="muted-link">
            Work
          </a>
          <a href="#team" className="muted-link">
            Team
          </a>
          <a href="#faq" className="muted-link">
            FAQ
          </a>
          <BookCallLink variant="navigation" />
        </div>
      </div>
    </nav>
  )
}
