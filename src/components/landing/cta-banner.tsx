import Link from 'next/link'
import { ArrowRight, BookOpen } from 'lucide-react'

const REPO_URL = 'https://github.com/ArnasDon/wacrm'

export function CtaBanner() {
  return (
    <section className="flat section-pad-sm">
      <div className="wrap">
        <div className="cta-banner">
          <h2>Ready to stop switching between tools?</h2>
          <p>
            Fork the template and bring your WhatsApp conversations, contacts, and deals
            into one place.
          </p>
          <div className="ctas">
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Get started on GitHub <ArrowRight className="icon" />
            </a>
            <Link href="/docs" className="btn btn-ghost">
              <BookOpen className="icon" />
              Read the docs
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
