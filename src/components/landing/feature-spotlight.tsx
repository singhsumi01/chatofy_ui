import type { ReactNode } from 'react'
import { Check } from 'lucide-react'

type Variant = 'window' | 'canvas' | 'tilt' | 'bed'

interface FeatureSpotlightProps {
  id: string
  /** Page tone background — alternates flat / raised. */
  tone: 'flat' | 'raised'
  /** Visual treatment for the mock side. */
  variant: Variant
  /** Reverse the L/R order on desktop. */
  reverse?: boolean
  eyebrow: string
  title: string
  body: string
  bullets: string[]
  visual: ReactNode
}

export function FeatureSpotlight({
  id,
  tone,
  variant,
  reverse = false,
  eyebrow,
  title,
  body,
  bullets,
  visual,
}: FeatureSpotlightProps) {
  const spotClass = `spot v-${variant}${reverse ? ' reverse' : ''}`

  return (
    <section id={id} className={`${tone} section-pad-sm`}>
      <div className="wrap">
        <div className={spotClass}>
          <div className="text">
            <span className="eyebrow">{eyebrow}</span>
            <h3 className="spot-title">{title}</h3>
            <p className="body">{body}</p>
            <ul className="bullets">
              {bullets.map((b) => (
                <li key={b}>
                  <Check className="icon" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          {variant === 'tilt' ? (
            <div className="visual-wrap">
              <div className="visual">{visual}</div>
            </div>
          ) : (
            <div className="visual">{visual}</div>
          )}
        </div>
      </div>
    </section>
  )
}
