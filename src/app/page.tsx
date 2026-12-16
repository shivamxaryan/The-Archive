import { CopyEmail } from "@/components/CopyEmail";
import { Hero } from "@/components/Hero";
import { ProjectList } from "@/components/ProjectList";
import { education, experience, site, smallerBuilds, tools, type Experience } from "@/content";

function Timeline({ items }: { items: Experience[] }) {
  return (
    <div>
      {items.map((item) => (
        <div className="row" key={item.period + item.title}>
          <span>{item.period}</span>
          <div>
            <p>{item.title}</p>
            {item.detail && <p className="detail">{item.detail}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className="page">
      <header>
        <a href="#top" className="name">{site.name}</a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          {experience.length > 0 && <a href="#experience">Experience</a>}
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <Hero>
          <h1>{site.headline}</h1>
          <p>{site.intro}</p>
          <div className="links">
            <a href={site.github}>GitHub</a>
            <a href={site.linkedin}>LinkedIn</a>
          </div>
        </Hero>

        <section id="work">
          <h2>Work</h2>
          <div>
            <ProjectList />
            <p className="smaller">
              Smaller builds:{" "}
              {smallerBuilds.map((build, i) => (
                <span key={build.url}>
                  {i > 0 && (i === smallerBuilds.length - 1 ? ", and " : ", ")}
                  <a href={build.url}>{build.title}</a>, {build.detail}
                </span>
              ))}
              .
            </p>
          </div>
        </section>

        {experience.length > 0 && (
          <section id="experience">
            <h2>Experience</h2>
            <Timeline items={experience} />
          </section>
        )}

        {education.length > 0 && (
          <section id="education">
            <h2>Education</h2>
            <Timeline items={education} />
          </section>
        )}

        <section id="tools">
          <h2>Tools</h2>
          <div>
            {tools.map((tool) => (
              <div className="row" key={tool.group}>
                <span>{tool.group}</span>
                <p>{tool.items.join(", ")}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <div>
            {site.email ? (
              <div className="reach">
                <a href={`mailto:${site.email}`}>{site.email}</a>
                <CopyEmail email={site.email} />
              </div>
            ) : (
              <div className="reach">
                <a href={site.linkedin}>Message me on LinkedIn</a>
              </div>
            )}
            <div className="links">
              <a href={site.github}>GitHub</a>
              {site.email && <a href={site.linkedin}>LinkedIn</a>}
            </div>
          </div>
        </section>
      </main>

      <footer>{site.fullName}</footer>
    </div>
  );
}
