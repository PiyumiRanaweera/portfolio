import { personal } from "../data/content.js";

export default function Contact() {
  return (
    <div className="panel contact" id="contact">
      <h2>
        Let's build something <span className="grad-txt">together</span>
      </h2>
      <p>Open to associate & junior software engineering roles · {personal.location}</p>
      <div className="cta">
        <a className="btn btn-g" href={`mailto:${personal.email}`}>Email Me</a>
        <a className="btn btn-o" href={personal.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        <a className="btn btn-o" href={personal.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
      </div>
      <div className="ftr">© 2026 {personal.fullName.toUpperCase()} · DESIGNED & BUILT WITH REACT</div>
    </div>
  );
}
