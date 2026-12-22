import { Link } from "@/components/primitives/link";
import { ArchitecturalImage } from "@/components/primitives/architectural-image";
import { office } from "@/content/office";
import "./hero-motion.css";

export function Hero() {
  const image = office.hero;
  return (
    <section className="prime-hero" data-surface="inverse">
      <div className="prime-hero-stage">
        <figure className="prime-hero-image">
          <ArchitecturalImage image={image} composition="panorama" preload fetchPriority="high" />
          <figcaption className="prime-hero-credit text-body-sm">
            <span>Projeto conceitual de portfólio.</span>
            <span>Visualização conceitual gerada com IA.</span>
            {"src" in image && image.provisorio && " [CONTEÚDO: publicação da imagem pendente]"}
            {"src" in image && image.text.credit && <span>{image.text.credit}</span>}
          </figcaption>
        </figure>
        <div className="prime-hero-copy">
          <h1 className="font-display">
            <span className="sr-only">{office.name} — </span>
            {office.descriptor}
          </h1>
          <div className="prime-hero-action">
            <p data-hero-enter="positioning" className="text-body-lg text-pretty">
              {office.positioning}
            </p>
            <div data-hero-enter="link" className="prime-hero-link">
              <Link href="#projetos" appearance="standalone">
                <span>Ver projetos</span>
                <span aria-hidden="true" className="prime-arrow" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
