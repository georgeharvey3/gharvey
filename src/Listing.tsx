import { copy } from "./copy";
import type { Project } from "./project";

function projectUrl(subdomain: string): string {
  return `https://${subdomain}.gharvey.dev`;
}

// Matches the grid in styles.css: 1 column, 2 columns from 44rem, 3 columns from 65.5rem, capped at 72rem.
const SIZES = "(min-width: 72rem) 23rem, (min-width: 65.5rem) 33vw, (min-width: 44rem) 50vw, 100vw";
// Cards in the first row load at once. Later cards wait until they are near the viewport.
const EAGER_CARDS = 3;

function Card({ project, eager }: { project: Project; eager: boolean }) {
  const { img, sources } = project.screenshot;
  return (
    <li>
      <a className="card" href={projectUrl(project.subdomain)}>
        <picture>
          {Object.entries(sources).map(([format, srcSet]) => (
            <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={SIZES} />
          ))}
          {/* The name and description beside the image carry the meaning, so the image is decorative. */}
          <img src={img.src} width={img.w} height={img.h} alt="" loading={eager ? "eager" : "lazy"} decoding="async" />
        </picture>
        <h2>{project.name}</h2>
        <p>{project.description}</p>
      </a>
    </li>
  );
}

export function Listing({ projects }: { projects: Project[] }) {
  return (
    <main>
      <h1>{copy.listing.heading}</h1>
      <ul className="grid">
        {projects.map((project, index) => (
          <Card key={project.subdomain} project={project} eager={index < EAGER_CARDS} />
        ))}
      </ul>
    </main>
  );
}
