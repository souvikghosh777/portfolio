import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Code2 } from "lucide-react";
import ProjectPreview from "./ProjectPreview.jsx";

function FeaturedProjectCard({ project, index, onViewCaseStudy }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      className="featured-project-card"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.42, delay: index * 0.07, ease: "easeOut" }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      aria-labelledby={`project-title-${project.slug}`}
    >
      <ProjectPreview project={project} />
      <div className="featured-project-card__content">
        <div className="featured-project-card__topline">
          <span className="featured-project-card__number">{project.number}</span>
          {project.status && <span className="featured-project-card__status">{project.status}</span>}
        </div>
        <p className="featured-project-card__category">{project.category}</p>
        <h3 id={`project-title-${project.slug}`}>{project.name}</h3>
        <p className="featured-project-card__description">{project.description}</p>
        {project.technologies?.length > 0 && (
          <ul className="featured-project-card__technologies" aria-label="Verified technologies">
            {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        )}
        <div className="featured-project-card__actions">
          {project.links.map((link) => {
            const Icon = link.type === "github" ? Code2 : ArrowUpRight;
            return (
              <a
                className="project-action project-action--secondary"
                href={link.href}
                key={link.type}
                target="_blank"
                rel="noreferrer"
              >
                <Icon size={15} aria-hidden="true" />
                {link.label}
              </a>
            );
          })}
          <button
            className="project-action project-action--primary"
            type="button"
            onClick={(event) => onViewCaseStudy(project.slug, event)}
          >
            View Case Study <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default FeaturedProjectCard;
