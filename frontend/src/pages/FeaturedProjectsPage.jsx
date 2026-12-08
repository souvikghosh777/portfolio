import DestinationPage from "./DestinationPage.jsx";
import FeaturedProjectCard from "../components/FeaturedProjectCard.jsx";
import FeaturedProjectCaseStudyPage from "./FeaturedProjectCaseStudyPage.jsx";
import { featuredProjects, getPortfolioProject, moreProjects } from "../data/portfolioProjects.js";

export const definition = {
  id: "04",
  path: "/featured-projects",
  title: "Featured Projects",
  description: "AI applications, education, web systems, and social impact.",
};

function FeaturedProjectsPage(props) {
  const routePrefix = `${definition.path}/`;
  const projectSlug = window.location.pathname.startsWith(routePrefix)
    ? window.location.pathname.slice(routePrefix.length)
    : null;
  const caseStudyProject = projectSlug ? getPortfolioProject(projectSlug) : null;

  if (caseStudyProject) {
    return (
      <FeaturedProjectCaseStudyPage
        {...props}
        project={caseStudyProject}
        onBackToFeatured={(event) => props.onNavigateToOption(definition.id, event)}
      />
    );
  }

  return (
    <DestinationPage {...definition} {...props} className="destination-page--featured-projects" hideSectionIndex>
      <div className="featured-projects">
        <section aria-labelledby="featured-work-title">
          <div className="featured-projects__section-heading">
            <span>01 — 04 / SELECTED WORK</span>
            <h2 id="featured-work-title">Main Featured Projects</h2>
          </div>
          <div className="featured-projects__grid">
            {featuredProjects.map((project, index) => (
              <FeaturedProjectCard
                index={index}
                key={project.slug}
                onViewCaseStudy={props.onViewProjectCaseStudy}
                project={project}
              />
            ))}
          </div>
        </section>

        <section className="featured-projects__more" aria-labelledby="more-projects-title">
          <div className="featured-projects__section-heading">
            <span>05 — 06 / MORE WORK</span>
            <h2 id="more-projects-title">More Projects</h2>
          </div>
          <div className="featured-projects__grid featured-projects__grid--more">
            {moreProjects.map((project, index) => (
              <FeaturedProjectCard
                index={index}
                key={project.slug}
                onViewCaseStudy={props.onViewProjectCaseStudy}
                project={project}
              />
            ))}
          </div>
        </section>
      </div>
    </DestinationPage>
  );
}

export default FeaturedProjectsPage;
