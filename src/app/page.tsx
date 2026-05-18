import type { Metadata } from 'next'

import { LandingNav } from '@/components/landing/nav'
import { Hero } from '@/components/landing/hero'
import { FeaturesGrid } from '@/components/landing/features-grid'
import { HowItWorks } from '@/components/landing/how-it-works'
import { FeatureSpotlight } from '@/components/landing/feature-spotlight'
import { FAQ } from '@/components/landing/faq'
import { OpenSource } from '@/components/landing/open-source'
import { CtaBanner } from '@/components/landing/cta-banner'
import { Footer } from '@/components/landing/footer'
import { InboxMock } from '@/components/landing/mock/inbox-mock'
import { PipelineMock } from '@/components/landing/mock/pipeline-mock'
import { AutomationMock } from '@/components/landing/mock/automation-mock'
import { AnalyticsMock } from '@/components/landing/mock/analytics-mock'
import { JsonLd } from '@/components/seo/json-ld'
import { landingPageLd } from '@/lib/seo/structured-data'
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from '@/lib/seo/site-config'
import { getGithubStats } from '@/lib/github/stats'

export const metadata: Metadata = {
  title: {
    absolute: `${SITE_NAME} — ${SITE_TAGLINE}`,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
}

export default async function LandingPage() {
  const stats = await getGithubStats()

  return (
    <>
      <JsonLd data={landingPageLd()} />
      <LandingNav stars={stats.stars} />
      <main>
        <Hero stats={stats} />

        <FeaturesGrid />

        <FeatureSpotlight
          id="inbox"
          tone="raised"
          variant="window"
          eyebrow="Shared inbox"
          title="Never drop a WhatsApp conversation again"
          body="Your whole team works from one inbox. Conversations can be assigned, tagged, and handed off without losing context. Real-time updates so two agents never reply to the same thread at the same time."
          bullets={[
            'Assign threads to specific agents or round-robin across the team',
            'Internal notes that only your team sees',
            'Unread indicators so urgent replies never slip through',
            'Deep-link into any conversation from the dashboard',
          ]}
          visual={<InboxMock />}
        />

        <HowItWorks />

        <FeatureSpotlight
          id="automations"
          tone="flat"
          variant="canvas"
          reverse
          eyebrow="No-code automations"
          title="Automate the repetitive, focus on the humans"
          body="Build flows that react to WhatsApp events: welcome new contacts, chase unanswered replies, route leads by keyword. Conditions, waits, tags, deals — all with a visual builder that feels like Figma for workflows."
          bullets={[
            'Triggers for new messages, contacts, tag changes, keywords, schedules',
            'Actions: send template, add tag, create deal, webhook, and more',
            'Conditional branches and wait steps for human-time delays',
            'Per-run logs so you always know what ran and why',
          ]}
          visual={<AutomationMock />}
        />

        <FeatureSpotlight
          id="pipelines"
          tone="raised"
          variant="tilt"
          eyebrow="Sales pipelines"
          title="Turn conversations into revenue"
          body="Drag deals through custom stages, link them to contacts, and see exactly where revenue is getting stuck. Every deal keeps its WhatsApp thread one click away — so context never gets lost on a handoff."
          bullets={[
            'Unlimited pipelines and stages',
            'Kanban board with drag-and-drop',
            'Deal value totals per stage and pipeline-wide',
            'Linked contacts, conversations, and notes per deal',
          ]}
          visual={<PipelineMock />}
        />

        <FeatureSpotlight
          id="analytics"
          tone="flat"
          variant="bed"
          reverse
          eyebrow="Real-time analytics"
          title="See what is actually working"
          body="Response times, daily volume, pipeline value, and a cross-module activity feed. The dashboard tells you where attention is needed without you building a single chart."
          bullets={[
            'Active conversations, new contacts, open deal value — live',
            'Conversations over time for 7, 30, or 90 days',
            'Average first-response time by weekday against your target',
            'Activity feed merged across messages, deals, broadcasts, automations',
          ]}
          visual={<AnalyticsMock />}
        />

        <OpenSource stats={stats} />

        <FAQ />

        <CtaBanner />
      </main>
      <Footer />
    </>
  )
}
