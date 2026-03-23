// Section Projects - bento grid hien thi portfolio
import { PROJECTS } from '../../constants';
import './Projects.css';

// Component the tag cho moi project
const ProjectTag = ({ label, variant }) => (
  <span className={`chip chip-${variant}`}>{label}</span>
);

// Component project card
const ProjectCard = ({ title, description, image, tags, size }) => {
  const isLarge = size === 'large';

  return (
    <div className={`project-card project-card--${size}`}>
      <img
        src={image}
        alt={title}
        className="project-card__image"
        loading="lazy"
      />
      <div className="project-card__overlay" />
      <div className={`project-card__content ${isLarge ? 'project-card__content--large' : ''}`}>
        {/* Tags */}
        {tags.length > 0 && (
          <div className="project-card__tags">
            {tags.map((tag, i) => (
              <ProjectTag key={i} {...tag} />
            ))}
          </div>
        )}
        <h3 className={`project-card__title font-headline ${isLarge ? 'project-card__title--large' : ''}`}>
          {title}
        </h3>
        <p className={`project-card__desc ${isLarge ? 'project-card__desc--large' : ''}`}>
          {description}
        </p>
      </div>
    </div>
  );
};

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <div className="container">
        {/* Header */}
        <div className="projects__header">
          <span className="section-label" style={{ color: 'var(--color-primary)' }}>
            Portfolio
          </span>
          <h2 className="projects__title font-headline">The Synthetic Works.</h2>
        </div>

        {/* Bento grid layout */}
        <div className="projects__grid">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
