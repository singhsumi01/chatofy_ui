import { Plug, Users, Zap } from 'lucide-react'

const STEPS = [
  {
    num: '01',
    icon: Plug,
    title: 'Connect your WhatsApp number',
    body: 'Paste your phone number ID and access token from Meta. Works with any Meta-approved WhatsApp Business API provider.',
  },
  {
    num: '02',
    icon: Users,
    title: 'Bring in your contacts',
    body: 'Import a CSV, or let incoming messages build your contact list automatically. Tags and custom fields are ready from day one.',
  },
  {
    num: '03',
    icon: Zap,
    title: 'Reply, automate, measure',
    body: "Use the shared inbox with your team, set up flows for repeat work, and track what's actually moving the needle.",
  },
] as const

export function HowItWorks() {
  return (
    <section id="how-it-works" className="flat section-pad">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">How it works</span>
          <h2 className="section-title">Live in under 30 minutes</h2>
          <p className="lede">
            Most teams are up and running before their first coffee refill. No onboarding
            calls required.
          </p>
        </div>

        <div className="hiw">
          {STEPS.map((s) => {
            const Icon = s.icon
            return (
              <article key={s.num} className="step">
                <span className="num">{s.num}</span>
                <span className="icon-tile">
                  <Icon className="icon" />
                </span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
