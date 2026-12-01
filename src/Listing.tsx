import { copy } from "./copy";
import type { Project } from "./project";

export function projectUrl(subdomain: string): string {
  return `https://${subdomain}.gharvey.dev`;
}

function Card({ project }: { project: Project }) {
  const { img, sources } = project.screenshot;
  return (
    <li>
      <a className="card" href={projectUrl(project.subdomain)}>
        <picture>
          {Object.entries(sources).map(([format, srcSet]) => (
            <source key={format} type={`image/${format}`} srcSet={srcSet} sizes="(min-width: 40rem) 24rem, 100vw" />
          ))}
          {/* The name and description beside the image carry the meaning, so the image is decorative. */}
          <img src={img.src} width={img.w} height={img.h} alt="" loading="lazy" decoding="async" />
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
        {projects.map((project) => (
          <Card key={project.subdomain} project={project} />
        ))}
      </ul>
    </main>
  );
}
