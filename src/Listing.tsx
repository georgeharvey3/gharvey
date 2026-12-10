import { copy } from "./copy";
import type { Project } from "./project";

function projectUrl(subdomain: string): string {
  return `https://${subdomain}.gharvey.dev`;
}

// Matches the rows in styles.css: the Screenshot takes the last of three columns, or the full
// width under 48rem. The container caps at 1296px, which puts the column near 30rem.
const SIZES = "(min-width: 81rem) 30rem, (min-width: 48rem) 45vw, 100vw";
// The first rows load at once. Later rows wait until they are near the viewport.
const EAGER_ROWS = 2;

function Row({ project, index }: { project: Project; index: number }) {
  const { img, sources } = project.screenshot;
  return (
    <li>
      <a className="row" href={projectUrl(project.subdomain)}>
        <span className="row-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        <div className="row-text">
          <h2>{project.name}</h2>
          <p>{project.description}</p>
        </div>
        <picture className="row-shot">
          {Object.entries(sources).map(([format, srcSet]) => (
            <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={SIZES} />
          ))}
          {/* The name and description beside the image carry the meaning, so the image is decorative. */}
          <img src={img.src} width={img.w} height={img.h} alt="" loading={index < EAGER_ROWS ? "eager" : "lazy"} decoding="async" />
        </picture>
      </a>
    </li>
  );
}

export function Listing({ projects }: { projects: Project[] }) {
  return (
    <main className="listing">
      <header className="masthead">
        <span className="wordmark">{copy.listing.title}</span>
        <h1>{copy.listing.heading}</h1>
      </header>
      <ol className="rows">
        {projects.map((project, index) => (
          <Row key={project.subdomain} project={project} index={index} />
        ))}
      </ol>
    </main>
  );
}
