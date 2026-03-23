// Footer - phan cuoi trang
import { FOOTER_LINKS } from '../../constants';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer" id="footer">
      <div className="footer__grid container">
        {/* Cot thong tin thuong hieu */}
        <div className="footer__brand">
          <div className="footer__logo font-headline">VM2D-ev</div>
          <p className="footer__tagline">
            Engineering high-performance environments where human intuition meets machine intelligence.
          </p>
        </div>

        {/* Cot he sinh thai */}
        <div className="footer__col">
          <div className="footer__col-title label-tag">Ecosystem</div>
          <div className="footer__links">
            {FOOTER_LINKS.ecosystem.map((link) => (
              <a key={link.label} href={link.href} className="footer__link">
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Cot ket noi */}
        <div className="footer__col">
          <div className="footer__col-title label-tag">Connect</div>
          <div className="footer__links">
            {FOOTER_LINKS.connect.map((link) => (
              <a key={link.label} href={link.href} className="footer__link">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer__copyright container">
        <p>© 2024 VM2D-ev. Engineering the Synthetic Ether.</p>
      </div>
    </footer>
  );
};

export default Footer;
