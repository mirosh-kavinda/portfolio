import React, { useEffect } from "react";
import { BsArrowUpRight } from "react-icons/bs";
import BackBar from "../UI/BackBar";
import "../../css/artifactDetails.css";

const list = (value) => Object.values(value || {}).filter(Boolean);

/** Details page of a spec-driven project or its UI design; each section shows when Firebase has text for it. */
const ArtifactDetails = ({ project }) => {
  const { projName, projCat, projectLink, cover, details } = project;
  const facts = list(details.facts);
  const flows = list(details.flows);
  const decisions = list(details.decisions);
  const palette = list(details.palette);
  const type = list(details.type);
  const architecture = list(details.architecture);
  const tech = list(details.tech);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <main className="pf-container artifact-page">
      <BackBar to="/projects" label="Back to Works" title={projName} />

      <header className="artifact-head">
        <p className="pf-eyebrow">{projCat === "dev" ? "Development" : "UX case study"}</p>
        <h1 className="pf-h1">{projName}</h1>
        <p className="pf-body">{details.overview}</p>
        {facts.length > 0 && (
          <ul className="artifact-chips">
            {facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        )}
        {projectLink && (
          <a className="pf-btn pf-btn-primary" href={projectLink} target="_blank" rel="noopener noreferrer">
            {projCat === "dev" ? "GitHub" : "Open artifact"} <BsArrowUpRight />
          </a>
        )}
      </header>

      {cover && <img className="artifact-cover" src={cover} alt="" />}

      {flows.length > 0 && (
        <section>
          <h2 className="pf-h2">User flow</h2>
          <ol className="artifact-flow">
            {flows.map((flow) => (
              <li key={flow.title}>
                <h3>{flow.title}</h3>
                <p>{flow.text}</p>
                <ul className="artifact-chips" aria-label={`Screens in ${flow.title}`}>
                  {list(flow.screens).map((screen) => (
                    <li key={screen}>{screen}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>
      )}

      {architecture.length > 0 && (
        <section>
          <h2 className="pf-h2">Architecture</h2>
          <div className="artifact-decisions">
            {architecture.map((a) => (
              <article key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {tech.length > 0 && (
        <section>
          <h2 className="pf-h2">Tech used</h2>
          <dl className="artifact-tech">
            {tech.map((t) => (
              <div key={t.area}>
                <dt>{t.area}</dt>
                <dd>{t.used}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {decisions.length > 0 && (
        <section>
          <h2 className="pf-h2">Design decisions</h2>
          <div className="artifact-decisions">
            {decisions.map((d) => (
              <article key={d.title}>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {(palette.length > 0 || type.length > 0) && (
        <section>
          <h2 className="pf-h2">Colour and type</h2>
          <ul className="artifact-palette">
            {palette.map((c) => (
              <li key={c.hex}>
                <span style={{ background: c.hex }} />
                <strong>{c.name}</strong>
                <code>{c.hex}</code>
              </li>
            ))}
          </ul>
          <ul className="artifact-type">
            {type.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
};

export default ArtifactDetails;
