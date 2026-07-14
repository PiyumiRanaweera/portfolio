import Rail from "./components/Rail.jsx";
import Hero from "./components/Hero.jsx";
import Featured from "./components/Featured.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import Experience from "./components/Experience.jsx";
import Contact from "./components/Contact.jsx";

export default function App() {
  return (
    <div className="pf">
      <Rail />
      <Hero />
      <Featured />
      <Projects />
      <Skills />
      <Experience />
      <Contact />
    </div>
  );
}
