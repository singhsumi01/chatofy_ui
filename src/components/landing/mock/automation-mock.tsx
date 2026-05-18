import { Zap, MessageSquare, Hourglass, GitBranch } from 'lucide-react'

export function AutomationMock() {
  return (
    <div className="flow">
      <div className="step trigger">
        <span className="iconbox">
          <Zap className="icon" />
        </span>
        <div className="stepbody">
          <div className="kind">Trigger</div>
          <div className="label">First message from contact</div>
        </div>
      </div>
      <div className="connector" />
      <div className="step action">
        <span className="iconbox">
          <MessageSquare className="icon" />
        </span>
        <div className="stepbody">
          <div className="kind">Action</div>
          <div className="label">Send &ldquo;Hi! 👋 Thanks for reaching out.&rdquo;</div>
        </div>
      </div>
      <div className="connector" />
      <div className="step wait">
        <span className="iconbox">
          <Hourglass className="icon" />
        </span>
        <div className="stepbody">
          <div className="kind">Wait</div>
          <div className="label">10 minutes</div>
        </div>
      </div>
      <div className="connector" />
      <div className="step condition">
        <span className="iconbox">
          <GitBranch className="icon" />
        </span>
        <div className="stepbody">
          <div className="kind">Condition</div>
          <div className="label">If tag = &ldquo;lead&rdquo; → assign to sales</div>
        </div>
      </div>
    </div>
  )
}
