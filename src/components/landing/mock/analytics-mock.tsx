export function AnalyticsMock() {
  return (
    <>
      <div className="stat-row">
        <div className="stat">
          <div className="label">Open convos</div>
          <div className="value tab-num">42</div>
          <div className="delta up">▲ +5 today</div>
        </div>
        <div className="stat">
          <div className="label">New today</div>
          <div className="value tab-num">18</div>
          <div className="delta up">▲ +3</div>
        </div>
        <div className="stat">
          <div className="label">Avg reply</div>
          <div className="value tab-num">3.2m</div>
          <div className="delta up">▼ −0.4m</div>
        </div>
      </div>
      <div className="chart-card panel">
        <div className="head">
          <span className="t">Conversations over time</span>
          <div className="legend">
            <span>
              <span className="sw" style={{ background: 'var(--blue)' }} />
              Incoming
            </span>
            <span>
              <span className="sw" style={{ background: 'var(--v)' }} />
              Outgoing
            </span>
          </div>
        </div>
        <svg
          viewBox="0 0 320 110"
          preserveAspectRatio="none"
          style={{ width: '100%', height: 120, display: 'block' }}
          aria-hidden
        >
          <defs>
            <linearGradient id="wacrmGIn" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity=".35" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="wacrmGOut" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity=".4" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line x1="0" x2="320" y1="20" y2="20" stroke="rgba(255,255,255,.04)" strokeDasharray="3 4" />
          <line x1="0" x2="320" y1="55" y2="55" stroke="rgba(255,255,255,.04)" strokeDasharray="3 4" />
          <line x1="0" x2="320" y1="90" y2="90" stroke="rgba(255,255,255,.04)" strokeDasharray="3 4" />
          <path
            d="M0,80 L25,72 L50,86 L75,60 L100,50 L125,68 L150,38 L175,18 L200,42 L225,28 L250,16 L275,8 L300,22 L320,4 L320,110 L0,110 Z"
            fill="url(#wacrmGIn)"
          />
          <path
            d="M0,80 L25,72 L50,86 L75,60 L100,50 L125,68 L150,38 L175,18 L200,42 L225,28 L250,16 L275,8 L300,22 L320,4"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M0,88 L25,82 L50,94 L75,72 L100,66 L125,80 L150,54 L175,36 L200,58 L225,46 L250,34 L275,24 L300,38 L320,18 L320,110 L0,110 Z"
            fill="url(#wacrmGOut)"
          />
          <path
            d="M0,88 L25,82 L50,94 L75,72 L100,66 L125,80 L150,54 L175,36 L200,58 L225,46 L250,34 L275,24 L300,38 L320,18"
            fill="none"
            stroke="#8b5cf6"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </>
  )
}
