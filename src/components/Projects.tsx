import Results from './Results';
import { featured, more } from '../lib/projectsData';
import { BrainCircuit, ScanEye, Activity, ChevronDown } from 'lucide-react';
const icons = [BrainCircuit, ScanEye, Activity];
function Evidence({ project }: { project: (typeof more)[number] }) {
  return (
    <>
      <Results repo={project.repo} />
      <p>{project.detail}</p>
      <p className="stack">{project.stack}</p>
      <a href={'https://github.com/kulharshit21/' + project.repo}>
        View {project.name} on GitHub
      </a>
      {project.demo && (
        <p>
          <a href={project.demo}>Open live app</a>
        </p>
      )}
    </>
  );
}
export default function Projects() {
  return (
    <section id="projects">
      <h2>Featured projects</h2>
      <div className="features">
        {featured.map((project, i) => {
          const Icon = icons[i];
          return (
            <article key={project.repo}>
              <div className="domain">
                <Icon size={24} aria-hidden />
                {project.domain}
              </div>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <strong>{project.result}</strong>
              <details>
                <summary>
                  Project details
                  <span className="sr-only"> for {project.name}</span>
                  <ChevronDown aria-hidden />
                </summary>
                <Evidence project={project} />
              </details>
            </article>
          );
        })}
      </div>
      <h3 className="more">More projects</h3>
      {more.map((project) => (
        <details key={project.repo} className="row">
          <summary>
            <b>{project.name}</b>
            <span>{project.summary}</span>
            <ChevronDown aria-hidden />
          </summary>
          <div>
            <Evidence project={project} />
          </div>
        </details>
      ))}
    </section>
  );
}
