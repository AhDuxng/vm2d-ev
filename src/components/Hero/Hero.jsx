// Section Hero - man hinh dau tien
import { HiOutlineLightningBolt } from 'react-icons/hi';
import { HERO_IMAGE } from '../../constants';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="hero">
      {/* Background effects */}
      <div className="hero__grid ghost-grid" />
      <div className="hero__glow hero__glow--left" />
      <div className="hero__glow hero__glow--right" />

      <div className="hero__content container">
        {/* Noi dung chinh */}
        <div className="hero__text">
          {/* Badge trang thai */}
          <div className="hero__badge">
            <HiOutlineLightningBolt className="hero__badge-icon" />
            <span className="label-tag">New Era of Intelligence</span>
          </div>

          {/* Tieu de lon */}
          <h1 className="hero__title font-headline">
            Engineering the <span className="text-gradient">Synthetic Ether.</span>
          </h1>

          {/* Mo ta */}
          <p className="hero__description">
            An AI-first collective building high-performance environments where human
            intuition meets machine precision. We don't just build models; we carve
            intelligence out of light and glass.
          </p>

          {/* Nhom nut hanh dong */}
          <div className="hero__actions">
            <button className="btn btn-primary" id="hero-explore-btn">
              Explore Our Work
            </button>
            <button className="btn btn-secondary" id="hero-contact-btn">
              Contact Us
            </button>
          </div>
        </div>

        {/* Hinh anh minh hoa */}
        <div className="hero__visual">
          <div className="hero__visual-glow" />
          <div className="hero__visual-frame glass-panel">
            <img
              src={HERO_IMAGE}
              alt="Abstract glowing 3D digital sculpture representing AI flow"
              className="hero__image"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
