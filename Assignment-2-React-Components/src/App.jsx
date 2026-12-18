
import { useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Button from "./components/Button";
import Card from "./components/Card";
import Form from "./components/Form";

function App() {
  const [selectedProject, setSelectedProject] = useState("");
  const [submittedMessage, setSubmittedMessage] = useState("");

  const links = [
    { label: "Home", href: "#home" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" }
  ];

  const projects = [
    {
      id: 1,
      title: "Campus ReLoop",
      description: "A campus resource sharing platform that connects students and administrators.",
      tags: ["React", "Supabase", "Tailwind CSS"]
    },
    {
      id: 2,
      title: "SDG1 Compass",
      description: "A platform designed to support awareness and solutions for poverty.",
      tags: ["React", "AI", "Web Development"]
    },
    {
      id: 3,
      title: "CineMate AI",
      description: "An AI-powered entertainment companion for discovering movies.",
      tags: ["React", "Node.js", "AI"]
    }
  ];

  function handleFormSubmit(data) {
    setSubmittedMessage(`Thank you, ${data.name}! Your message was received.`);
  }

  return (
    <div>
      <Header brand="Esakkimuthu | React Components" links={links} />

      <main>
        <section id="home" className="hero">
          <p className="eyebrow">SKILL NEXIS | WEEK 1</p>
          <h1>Reusable React Components</h1>
          <p>
            A component showcase demonstrating props, state,
            event handling and dynamic rendering.
          </p>

          <Button onClick={() => {
            document.getElementById("projects").scrollIntoView({
              behavior: "smooth"
            });
          }}>
            Explore Projects
          </Button>
        </section>

        <section id="projects" className="section">
          <h2>My Projects</h2>
          <p className="section-description">
            These cards are generated dynamically using React props.
          </p>

          <div className="card-container">
            {projects.map((project) => (
              <Card
                key={project.id}
                title={project.title}
                description={project.description}
                tags={project.tags}
                onSelect={() => setSelectedProject(project.title)}
              />
            ))}
          </div>

          {selectedProject && (
            <p className="selected-message">
              Selected Project: {selectedProject}
            </p>
          )}
        </section>

        <section id="contact" className="section contact-section">
          <h2>Contact Me</h2>
          <p className="section-description">
            Send a sample message using the reusable Form component.
          </p>

          <Form onSubmit={handleFormSubmit} />

          {submittedMessage && (
            <p className="success-message">{submittedMessage}</p>
          )}
        </section>
      </main>

      <Footer name="Esakkimuthu" year={2026} />
    </div>
  );
}

export default App;
