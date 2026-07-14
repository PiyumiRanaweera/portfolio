export default function MockDashboard() {
  return (
    <div className="mock" aria-hidden="true">
      <div className="m-bal">
        <div className="k">Total balance</div>
        <div className="v">LKR 248,300</div>
        <svg width="100%" height="28" viewBox="0 0 220 28" preserveAspectRatio="none">
          <path
            d="M0,22 L24,18 L48,20 L72,12 L96,15 L120,9 L144,12 L168,6 L192,10 L220,4"
            fill="none" stroke="#6EE7C5" strokeWidth="2.2" strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="m-grid">
        <div className="m-card">
          <div className="k">By category</div>
          <svg width="84" height="84" viewBox="0 0 84 84" style={{ display: "block", margin: "0 auto" }}>
            <circle cx="42" cy="42" r="26" fill="none" stroke="#1A2A30" strokeWidth="11" />
            <circle cx="42" cy="42" r="26" fill="none" stroke="#2DD4A7" strokeWidth="11"
              strokeDasharray="72 163" strokeLinecap="round" transform="rotate(-90 42 42)" />
            <circle cx="42" cy="42" r="26" fill="none" stroke="#38BDF8" strokeWidth="11"
              strokeDasharray="42 163" strokeDashoffset="-77" strokeLinecap="round" transform="rotate(-90 42 42)" />
            <circle cx="42" cy="42" r="26" fill="none" stroke="#F5C044" strokeWidth="11"
              strokeDasharray="26 163" strokeDashoffset="-124" strokeLinecap="round" transform="rotate(-90 42 42)" />
          </svg>
        </div>
        <div className="m-card">
          <div className="k">This month</div>
          <div className="bars">
            {[["Food", 72], ["Rent", 88], ["Travel", 38], ["Other", 24]].map(([l, w]) => (
              <div className="brow" key={l}>
                <span className="bl">{l}</span>
                <div className="btr"><div className="bfl" style={{ width: `${w}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
