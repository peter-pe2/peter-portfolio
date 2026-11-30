import "./Projects.css";
import Nav from "./Nav.jsx";
import ContactCard from "./ui components/ContactCard.jsx";

function Projects() {
  return (
    <div className="projects-page">
      <Nav />
      <main className="projects-content">
        <p className="projects-eyebrow">Portfolio</p>
        <h1 className="projects-title">Selected Work</h1>
        <p className="projects-description">
          A few visual explorations and interfaces.
        </p>
      </main>
      <ContactCard />
    </div>
  );
}

export default Projects;
