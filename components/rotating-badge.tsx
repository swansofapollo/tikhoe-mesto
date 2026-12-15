import { TreePine } from 'lucide-react'

const LABEL = 'ХОХЛОВКА • ПЕРМСКИЙ КРАЙ • 100% ПРИВАТНОСТЬ • '

export function RotatingBadge({ className = '' }: { className?: string }) {
  return (
    <div className={`relative size-24 md:size-28 ${className}`} aria-hidden="true">
      <svg viewBox="0 0 100 100" className="size-full animate-[spin_18s_linear_infinite]">
        <path id="badge-circle" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" fill="none" />
        <text fill="var(--cream)" fontSize="6.4" letterSpacing="0.5">
          <textPath href="#badge-circle">{LABEL.repeat(2)}</textPath>
        </text>
      </svg>
      <span className="absolute inset-0 flex items-center justify-center rounded-full glass-dark">
        <TreePine className="size-6 text-amber" />
      </span>
    </div>
  )
}
