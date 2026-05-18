import { MessageSquare, Users, GitBranch, Radio, Zap, LineChart } from 'lucide-react'

export function FeaturesGrid() {
  return (
    <section id="features" className="raised section-pad">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Everything you need</span>
          <h2 className="section-title">One toolkit for your WhatsApp business</h2>
          <p className="lede">
            Stop stitching together an inbox, a spreadsheet, and a broadcast tool. wacrm
            brings them together — and talks to WhatsApp natively.
          </p>
        </div>

        <div className="fgrid">
          <article className="fcard featured">
            <span className="ftile">
              <MessageSquare className="icon" />
            </span>
            <h3>Shared inbox</h3>
            <p>
              Every WhatsApp conversation in one place. Assign threads to agents, reply as a
              team, leave internal notes — and never drop a lead because two people thought
              the other was on it.
            </p>
            <div className="miniinbox" aria-hidden>
              <div className="row active">
                <span className="av">A</span>
                <span className="name">Aisha</span>
                <span className="preview">Thanks! Received it.</span>
                <span className="meta">2m</span>
              </div>
              <div className="row">
                <span
                  className="av"
                  style={{ background: 'rgba(59,130,246,.12)', color: '#60a5fa' }}
                >
                  D
                </span>
                <span className="name">Diego</span>
                <span className="preview">Do you ship to Brazil?</span>
                <span className="unread" />
              </div>
              <div className="row">
                <span className="av">Y</span>
                <span className="name">Yuki</span>
                <span className="preview">Price sheet attached.</span>
                <span className="meta">14m</span>
              </div>
            </div>
          </article>

          <article className="fcard">
            <span className="ftile">
              <Users className="icon" />
            </span>
            <h3>Contact hub</h3>
            <p>
              Tags, custom fields, notes, automatic deduplication. Import existing contacts
              from CSV.
            </p>
          </article>

          <article className="fcard">
            <span className="ftile">
              <GitBranch className="icon" />
            </span>
            <h3>Sales pipelines</h3>
            <p>
              Drag deals through stages. See what is won, what is slipping, and where revenue
              is stuck.
            </p>
          </article>

          <article className="fcard">
            <span className="ftile">
              <Radio className="icon" />
            </span>
            <h3>Broadcast campaigns</h3>
            <p>
              Send Meta-approved templates to segmented lists. Track delivery, reads, and
              replies in real time.
            </p>
          </article>

          <article className="fcard">
            <span className="ftile">
              <Zap className="icon" />
            </span>
            <h3>No-code automations</h3>
            <p>
              Welcome new contacts, chase unanswered replies, route leads by keyword. Visual
              flow builder.
            </p>
          </article>

          <article className="fcard">
            <span className="ftile">
              <LineChart className="icon" />
            </span>
            <h3>Real-time analytics</h3>
            <p>
              Response times, daily volume, pipeline value. See what&apos;s working without
              building dashboards.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
