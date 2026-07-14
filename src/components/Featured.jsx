import { useState } from "react";
import { featured } from "../data/content.js";
import MockDashboard from "./MockDashboard.jsx";

export default function Featured() {
  // If the screenshot file is missing, fall back to the CSS mock
  const [imgOk, setImgOk] = useState(true);

  return (
    <div className="panel" id="work">
      <div className="shd">
        <h2>
          Featured <span className="grad-txt">Project</span>
        </h2>
        <p>The anchor build — solo, end-to-end, with professional engineering practices</p>
      </div>
      <div className="feat">
        <div>
          <span className="tagA">{featured.badge}</span>
          <h3>{featured.title}</h3>
          <p>{featured.description}</p>
          <ul className="hl">
            {featured.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          <div className="chips">
            {featured.stack.map((s) => (
              <span className="chip" key={s}>{s}</span>
            ))}
          </div>
          <div className="linkrow">
            <a className="lnk" href={featured.sourceUrl} target="_blank" rel="noreferrer">
              Source ↗
            </a>
          </div>
        </div>

        {imgOk && featured.screenshot ? (
          <div className="shot">
            <img
              src={featured.screenshot}
              alt="FinSight dashboard — dark mode with balance card, category donut and spending bars"
              onError={() => setImgOk(false)}
            />
          </div>
        ) : (
          <MockDashboard />
        )}
      </div>
    </div>
  );
}
