import { Search, SendHorizontal } from 'lucide-react'

interface InboxMockProps {
  /** When true, includes the animated incoming-message + typing indicator. */
  animated?: boolean
}

export function InboxMock({ animated = false }: InboxMockProps) {
  return (
    <div className="mock">
      <div className="chrome">
        <span className="chrome-dot" />
        <span className="chrome-dot" />
        <span className="chrome-dot" />
        <span className="title">Inbox · wacrm</span>
        {animated && <span className="live">LIVE</span>}
      </div>
      <div className="inbox">
        <div className="convo-list">
          <div className="convo-search">
            <Search className="icon" />
            <span>Search conversations…</span>
          </div>
          <div className="convo active">
            <span className="av">A</span>
            <div className="body">
              <div className="name">
                Aisha <span />
              </div>
              <div className="preview">Thanks! Received it.</div>
            </div>
          </div>
          <div className="convo">
            <span className="av" style={{ background: 'rgba(59,130,246,.12)', color: '#60a5fa' }}>
              D
            </span>
            <div className="body">
              <div className="name">
                Diego <span className="unread" />
              </div>
              <div className="preview">Do you ship to Brazil?</div>
            </div>
          </div>
          <div className="convo">
            <span className="av">Y</span>
            <div className="body">
              <div className="name">Yuki</div>
              <div className="preview">Price sheet attached.</div>
            </div>
          </div>
          <div className="convo">
            <span className="av" style={{ background: 'rgba(16,185,129,.12)', color: '#34d399' }}>
              L
            </span>
            <div className="body">
              <div className="name">Luca</div>
              <div className="preview">Got it, will test.</div>
            </div>
          </div>
          {animated && (
            <div className="convo fresh">
              <span className="av" style={{ background: 'rgba(245,158,11,.12)', color: '#fbbf24' }}>
                M
              </span>
              <div className="body">
                <div className="name">
                  Maya <span className="unread" />
                </div>
                <div className="preview">Hi! Just got your email…</div>
              </div>
            </div>
          )}
        </div>
        <div className="thread">
          <div className="head">
            <span className="av">A</span>
            <div className="who">
              <div className="name">Aisha</div>
              <div className="phone">+44 7700 900123</div>
            </div>
            <span className="status">
              <span className="status-dot" />
              Open
            </span>
          </div>
          <div className="stream">
            <div className="bubble in">Hi! Is the kit available in large?</div>
            <div className="bubble out">Yes — shipping today 📦</div>
            <div className="bubble in">Thanks! Received it.</div>
            {animated && (
              <div className="bubble typing">
                <span className="d" />
                <span className="d" />
                <span className="d" />
              </div>
            )}
          </div>
          <div className="composer">
            <span className="field">Type a message…</span>
            <span className="send">
              <SendHorizontal className="icon" />
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
