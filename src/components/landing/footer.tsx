import Link from 'next/link'
import { MessageSquare } from 'lucide-react'

const REPO_URL = 'https://github.com/ArnasDon/wacrm'
const HOSTINGER_URL = 'https://www.hostinger.com/web-apps-hosting'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="top">
          <div className="brand-col">
            <Link href="/" className="brand" aria-label="CRM for WhatsApp Business home">
              <span className="mark">
                <MessageSquare className="icon" />
              </span>
              <span className="name">CRM for WhatsApp Business</span>
            </Link>
            <p>
              One toolkit for your WhatsApp business — shared inbox, pipelines, broadcasts,
              and automations. Open source, MIT licensed.
            </p>
          </div>
          <div>
            <h4>Product</h4>
            <ul>
              <li>
                <Link href="#features">Features</Link>
              </li>
              <li>
                <Link href="#how-it-works">How it works</Link>
              </li>
              <li>
                <Link href="#faq">FAQ</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Open source</h4>
            <ul>
              <li>
                <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
                  GitHub repo
                </a>
              </li>
              <li>
                <Link href="#self-host">Self-host</Link>
              </li>
              <li>
                <Link href="/docs">Docs</Link>
              </li>
              <li>
                <a href={HOSTINGER_URL} target="_blank" rel="noopener noreferrer">
                  Deploy on Hostinger
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4>Resources</h4>
            <ul>
              <li>
                <Link href="/docs">Docs</Link>
              </li>
              <li>
                <Link href="/docs/getting-started">Getting started</Link>
              </li>
              <li>
                <Link href="/docs/troubleshooting">Troubleshooting</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="wrap legal">
        <span>© {year} wacrm. All rights reserved.</span>
        <span>Built on the official WhatsApp Business API.</span>
      </div>
      <div className="wrap legal-fineprint">
        WhatsApp® is a registered trademark of Meta Platforms, Inc. Hostinger is not
        affiliated with, endorsed by, or sponsored by Meta Platforms, Inc.
      </div>
    </footer>
  )
}
