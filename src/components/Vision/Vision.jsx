// Section Vision - cac gia tri cot loi
import { HiOutlineCube, HiOutlineGlobeAlt, HiOutlineShieldCheck } from 'react-icons/hi';
import { VISION_CARDS } from '../../constants';
import './Vision.css';

// Map icon theo color class
const ICON_MAP = {
  primary: HiOutlineCube,
  tertiary: HiOutlineGlobeAlt,
  container: HiOutlineShieldCheck,
};

const VisionCard = ({ icon, title, description, colorClass }) => {
  const IconComponent = ICON_MAP[colorClass];

  return (
    <div className="vision-card card">
      <div className={`vision-card__icon vision-card__icon--${colorClass}`}>
        <IconComponent size={24} />
      </div>
      <h3 className="vision-card__title font-headline">{title}</h3>
      <p className="vision-card__desc">{description}</p>
    </div>
  );
};

const Vision = () => {
  return (
    <section className="vision" id="vision">
      <div className="container">
        {/* Header */}
        <div className="vision__header">
          <div className="vision__header-left">
            <span className="section-label" style={{ color: 'var(--color-primary)' }}>
              Manifesto
            </span>
            <h2 className="vision__title font-headline">Visionary Foundations.</h2>
          </div>
          <p className="vision__subtitle">
            Defining the technical edge of artificial intelligence through structural elegance.
          </p>
        </div>

        {/* Grid cac the */}
        <div className="vision__grid">
          {VISION_CARDS.map((card) => (
            <VisionCard key={card.id} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Vision;
