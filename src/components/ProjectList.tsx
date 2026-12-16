import { projects } from "@/content";
import { Diagram } from "./Diagram";

// Native <details> sharing a name: opening one closes the others, with no JavaScript.
export function ProjectList() {
  return (
    <div>
      {projects.map((project, i) => (
        <details key={project.title} name="work" open={i === 0}>
          <summary>
            <h3>{project.title}</h3>
            <i aria-hidden="true" />
            <span>{project.summary}</span>
          </summary>
          <div className="project">
            <div>
              <p>{project.description}</p>
              {project.status && <p>{project.status}</p>}
              <p className="stack">{project.stack.join(", ")}</p>
              <div className="links">
                {project.live && <a href={project.live}>Live site</a>}
                {project.source && <a href={project.source}>Source on GitHub</a>}
              </div>
            </div>
            <figure>
              <Diagram title={project.title} nodes={project.nodes} edges={project.edges} />
            </figure>
          </div>
        </details>
      ))}
    </div>
  );
}
