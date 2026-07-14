import { skills, tools } from "../data/content.js";

export default function Skills() {
  return (
    <div className="panel" id="skills">
      <div className="shd">
        <h2>
          My <span className="grad-txt">Skills</span>
        </h2>
        <p>Backend-leaning full-stack, with AI integration and real testing discipline</p>
      </div>
      <div className="skgrid">
        {skills.map((s) => (
          <div className="sk" key={s.name}>
            <div className="top">
              <span className="nm">{s.name}</span>
              <span className="pc">{s.level}%</span>
            </div>
            <div className="tr">
              <div className="fl" style={{ width: `${s.level}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="tools">
        {tools.map((t) => (
          <span className="chip" key={t}>{t}</span>
        ))}
      </div>
    </div>
  );
}
