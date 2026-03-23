// Section CTA - loi keu goi hanh dong cuoi trang
import './CallToAction.css';

const CallToAction = () => {
  return (
    <section className="cta" id="cta">
      {/* Duong ke trang tri */}
      <div className="cta__line" />

      <div className="container cta__content">
        <h2 className="cta__title font-headline">
          Join the <span style={{ color: 'var(--color-primary)' }}>Ether.</span>
        </h2>
        <p className="cta__desc">
          We are currently selecting strategic partners for our Q4 production cycle.
        </p>
        <button className="btn btn-cta" id="cta-connect-btn">
          Initiate Connection
        </button>
      </div>
    </section>
  );
};

export default CallToAction;
