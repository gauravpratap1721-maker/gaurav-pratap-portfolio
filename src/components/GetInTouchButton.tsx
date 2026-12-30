import { profile } from '../data/content'

export function GetInTouchButton({ className = '' }: { className?: string }) {
  return (
    <a
      href={profile.gmail}
      target="_blank"
      rel="noreferrer"
      className={`touch-btn ${className}`}
    >
      <span className="touch-btn-beam" aria-hidden />
      <span className="touch-btn-inner">Get In Touch</span>
    </a>
  )
}
