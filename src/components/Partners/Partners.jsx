// Section Partners - doi tac chien luoc
import { PARTNERS } from '../../constants';
import './Partners.css';

const Partners = () => {
  return (
    <section className="partners" id="partners">
      <div className="container">
        <p className="partners__label label-tag">Institutional Collaborators</p>
        <div className="partners__list">
          {PARTNERS.map((name) => (
            <div key={name} className="partners__item font-headline">
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
