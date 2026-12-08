import { BookOpen, GraduationCap, MapPin, Network, PawPrint, Sprout, Stethoscope } from "lucide-react";

const previewIcons = {
  agriculture: Sprout,
  compute: Network,
  nursing: Stethoscope,
  rescue: PawPrint,
  jee: GraduationCap,
  culture: MapPin,
};

function ProjectPreview({ project }) {
  const Icon = previewIcons[project.preview.icon] || BookOpen;

  return (
    <figure className={`project-preview project-preview--${project.slug}`}>
      <div className="project-preview__surface">
        <div className="project-preview__topbar">
          <span className="project-preview__mark"><Icon size={16} strokeWidth={1.8} aria-hidden="true" /></span>
          <span className="project-preview__eyebrow">{project.preview.eyebrow}</span>
          <span className="project-preview__signal" aria-hidden="true" />
        </div>
        <div className="project-preview__content">
          <span className="project-preview__number">{project.number} / PROJECT PREVIEW</span>
          <h3>{project.preview.headline}</h3>
          <div className="project-preview__items">
            {project.preview.items.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="sr-only">{project.name} project preview</figcaption>
    </figure>
  );
}

export default ProjectPreview;
