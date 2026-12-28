import { ArchitecturalImage } from "@/components/primitives/architectural-image";
import { Link } from "@/components/primitives/link";
import type { Project } from "@/types/content";

type ProjectNeighborsProps = {
  previous: Project;
  next: Project;
};

/** Projetos vizinhos na ordem da seleção. O link cobre a foto, que fica fora do nome acessível. */
export function ProjectNeighbors({ previous, next }: ProjectNeighborsProps) {
  return (
    <ul className="prime-detail-neighbors">
      {[
        { label: "Projeto anterior", project: previous },
        { label: "Próximo projeto", project: next },
      ].map(({ label, project }) => (
        <li key={label} className="prime-project-link relative">
          <div className="prime-project-image">
            <ArchitecturalImage image={project.cover} composition="half" />
          </div>
          <p className="mt-4 text-body-sm text-text-secondary">{label}</p>
          <h3 className="prime-detail-neighbor-title font-display text-heading-lg text-balance">
            <Link href={`/projetos/${project.slug}`} appearance="standalone">
              <span aria-hidden="true" className="absolute inset-0" />
              <span>{project.title}</span>
              <span aria-hidden="true" className="prime-arrow" />
            </Link>
          </h3>
        </li>
      ))}
    </ul>
  );
}
