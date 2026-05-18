export function PipelineMock() {
  return (
    <div className="mock">
      <div className="chrome">
        <span className="chrome-dot" />
        <span className="chrome-dot" />
        <span className="chrome-dot" />
        <span className="title">Pipelines · wacrm</span>
      </div>
      <div className="kanban">
        <div className="kstage">
          <div className="head">
            <span className="swatch" style={{ background: 'var(--blue)' }} />
            Lead
            <span className="count tab-num">2</span>
          </div>
          <div className="kdeal">
            <div className="title">Acme Co</div>
            <div className="val">$1,200</div>
          </div>
          <div className="kdeal">
            <div className="title">Bakery on 3rd</div>
            <div className="val">$450</div>
          </div>
        </div>
        <div className="kstage">
          <div className="head">
            <span className="swatch" style={{ background: 'var(--amber)' }} />
            Proposal
            <span className="count tab-num">3</span>
          </div>
          <div className="kdeal dragging">
            <div className="title">Nova Studios</div>
            <div className="val">$4,800</div>
            <div className="tags">
              <span className="tag">hot</span>
            </div>
          </div>
          <div className="kdeal">
            <div className="title">Riveria Hotel</div>
            <div className="val">$2,100</div>
          </div>
          <div className="kdeal">
            <div className="title">Pine &amp; Co</div>
            <div className="val">$960</div>
          </div>
        </div>
        <div className="kstage">
          <div className="head">
            <span className="swatch" style={{ background: 'var(--v)' }} />
            Won
            <span className="count tab-num">1</span>
          </div>
          <div className="kdeal">
            <div className="title">Lagoon Spa</div>
            <div className="val">$3,200</div>
          </div>
        </div>
      </div>
    </div>
  )
}
