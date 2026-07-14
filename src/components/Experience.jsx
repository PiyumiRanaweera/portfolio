import { experience } from "../data/content.js";

export default function Experience() {
  return (
    <div className="panel" id="experience">
      <div className="shd">
        <h2>
          Work <span className="grad-txt">Experience</span>
        </h2>
        <p>Where the finance-grade engineering story began</p>
      </div>
      {experience.map((x) => (
        <div className="xp" key={x.title + x.period}>
          <div className="when">
            <b>{x.period}</b>
            {x.duration}
            <br />
            {x.location}
          </div>
          <div>
            <h3>{x.title}</h3>
            <div className="co">{x.company}</div>
            <ul>
              {x.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
