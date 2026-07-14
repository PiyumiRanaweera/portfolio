import { projects } from "../data/content.js";

export default function Projects() {
  return (
    <div className="panel">
      <div className="shd">
        <h2>
          My <span className="grad-txt">Portfolio</span>
        </h2>
        <p>A collection of my recent projects</p>
      </div>
      <div className="pgrid">
        {projects.map((p) => (
          <div className="pcard" key={p.title}>
            <div className="pico">{p.icon}</div>
            <h4>{p.title}</h4>
            <p>{p.description}</p>
            <div className="chips">
              {p.stack.map((s) => (
                <span className="chip" key={s}>{s}</span>
              ))}
            </div>
            {p.url && (
              <div className="linkrow" style={{ marginTop: 16 }}>
                <a className="lnk" href={p.url} target="_blank" rel="noreferrer">View ↗</a>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
