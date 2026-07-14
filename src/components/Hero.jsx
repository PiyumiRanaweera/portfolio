import { useState } from "react";
import { personal, stats } from "../data/content.js";

export default function Hero() {
  const [imgOk, setImgOk] = useState(true);

  return (
    <div className="panel hero" id="home">
      {imgOk && personal.photo ? (
        <img
          className="avatar avatar-photo"
          src={personal.photo}
          alt={personal.fullName}
          onError={() => setImgOk(false)}
        />
      ) : (
        <div className="avatar">{personal.initials}</div>
      )}
      <h1>
        Hi, I'm <span className="grad-txt">{personal.name}</span>
      </h1>
      <div className="role">{personal.role}</div>
      <p className="lede">{personal.lede}</p>
      <div className="cta">
        <a className="btn btn-g" href="#work">View My Work</a>
        <a className="btn btn-o" href={personal.cvUrl} download>Download CV</a>
      </div>
      <div className="stats">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <div className="v">{s.value}</div>
            <div className="k">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
