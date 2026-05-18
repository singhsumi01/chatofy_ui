'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const ITEMS = [
  {
    q: 'Do I need a WhatsApp Business API account?',
    a: 'Yes — wacrm talks to the official Meta WhatsApp Business API, so you’ll need an account with any Meta-approved provider. We support the standard Cloud API flow and any provider that exposes the same endpoints.',
  },
  {
    q: 'Is wacrm free to use?',
    a: 'The template is MIT-licensed and free forever. You only pay for whatever you host it on (we recommend Hostinger Managed Node.js Hosting) and your WhatsApp API usage.',
  },
  {
    q: 'Can I modify the source?',
    a: "Yes — it’s a template. Fork, change anything, brand it, sell it. MIT means no strings attached. Your changes are yours.",
  },
  {
    q: 'Where does my data live?',
    a: 'Wherever you host it. wacrm uses Supabase by default — you bring your own project, so all conversations, contacts, and deals stay in your account.',
  },
  {
    q: 'How long does setup take?',
    a: 'Most teams are live in under 30 minutes: clone the repo, connect Supabase, paste your WhatsApp API tokens, deploy. The docs walk through each step.',
  },
] as const

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number>(0)

  return (
    <section id="faq" className="flat section-pad">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">FAQ</span>
          <h2 className="section-title">Questions, answered</h2>
          <p className="lede">
            If you cannot find what you are looking for, reach out and we will get back to
            you.
          </p>
        </div>
        <div className="faq-list">
          {ITEMS.map((item, i) => {
            const isOpen = openIdx === i
            return (
              <div key={item.q} className={`faq-item${isOpen ? ' open' : ''}`}>
                <button
                  type="button"
                  className="q"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : i)}
                >
                  {item.q}
                  <ChevronDown className="icon" />
                </button>
                <div className="a">{item.a}</div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
