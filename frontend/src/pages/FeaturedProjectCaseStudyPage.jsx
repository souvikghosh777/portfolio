import DestinationPage from "./DestinationPage.jsx";
import { ArrowUpRight, Code2 } from "lucide-react";
import ProjectPreview from "../components/ProjectPreview.jsx";

function FeaturedProjectCaseStudyPage({ project, onBackToFeatured, ...pageProps }) {
  return (
    <DestinationPage
      {...pageProps}
      id="04"
      title={project.name}
      description={project.caseStudy.overview}
      className="destination-page--project-case-study"
      hideSectionIndex
      backLabel="Back to Featured Projects"
      onBackToProfile={onBackToFeatured}
    >
      <article className="project-case-study">
        <div className="project-case-study__hero">
          <ProjectPreview project={project} />
          <div className="project-case-study__intro">
            <p className="featured-project-card__category">{project.number} / {project.category}</p>
            {project.status && <span className="featured-project-card__status">{project.status}</span>}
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
            </div>
          </div>
        </div>

        <section className="project-case-study__section" aria-labelledby="project-capabilities-title">
          <div className="project-case-study__section-heading">
            <span>PRODUCT CAPABILITIES</span>
            <h2 id="project-capabilities-title">What it offers</h2>
          </div>
          <div className="project-case-study__highlights">
            {project.caseStudy.highlights.map((highlight, index) => (
              <article className="project-case-study__highlight" key={highlight.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{highlight.title}</h3>
                <p>{highlight.description}</p>
              </article>
            ))}
          </div>
        </section>

        {project.technologies?.length > 0 && (
          <section className="project-case-study__section" aria-labelledby="project-tech-title">
            <div className="project-case-study__section-heading">
              <span>{project.technologySource}</span>
              <h2 id="project-tech-title">Verified technologies</h2>
            </div>
            <ul className="project-case-study__technologies">
              {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          </section>
        )}
      </article>
    </DestinationPage>
  );
}

export default FeaturedProjectCaseStudyPage;
