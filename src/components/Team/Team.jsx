// Section Team - doi ngu thanh vien
import { TEAM_MEMBERS } from '../../constants';
import './Team.css';

// Component the thanh vien
const MemberCard = ({ name, role, roleColor, description, image, overlayColor }) => {
  return (
    <div className="member-card">
      {/* Anh dai dien */}
      <div className="member-card__image-wrap">
        <img
          src={image}
          alt={`Portrait of ${name}`}
          className="member-card__image"
          loading="lazy"
        />
        <div
          className="member-card__overlay"
          style={{ background: overlayColor }}
        />
      </div>

      {/* Thong tin */}
      <h4 className="member-card__name font-headline">{name}</h4>
      <p className="member-card__role label-tag" style={{ color: roleColor }}>
        {role}
      </p>
      <p className="member-card__desc">{description}</p>
    </div>
  );
};

const Team = () => {
  return (
    <section className="team" id="team">
      <div className="container">
        {/* Header */}
        <div className="team__header">
          <div>
            <span className="section-label" style={{ color: 'var(--color-tertiary-container)' }}>
              Engineers
            </span>
            <h2 className="team__title font-headline">The Neural Collective.</h2>
          </div>
        </div>

        {/* Grid thanh vien */}
        <div className="team__grid">
          {TEAM_MEMBERS.map((member) => (
            <MemberCard key={member.id} {...member} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
