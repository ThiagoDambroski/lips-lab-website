import { NavLink } from "react-router-dom";
import { ROUTES } from "../../config/routes";
import lipsPattern from "../../assets/libs back light.webp";
import tirondsMain from "../../assets/tironds-campaign/tironds-6366.webp";
import tirondsLab from "../../assets/tironds-campaign/tironds-6268.webp";
import collaborationLogo from "../../assets/lipslab-tironds-logo.webp";

export default function HomeLimitedEditionSection() {
  return (
    <section className="home-limited-edition" aria-label="Edição limitada Lips Lab x Tironds">
      <div
        className="home-limited-edition__pattern"
        style={{ backgroundImage: `url(${lipsPattern})` }}
        aria-hidden="true"
      />

      <div className="home-limited-edition__content">
        <div className="home-limited-edition__brand">
          <img
            className="home-limited-edition__logo"
            src={collaborationLogo}
            width={545}
            height={443}
            alt="Lips Lab x Tironds"
            loading="eager"
            decoding="async"
          />
          <NavLink className="home-limited-edition__button" to={`${ROUTES.products}#tironds-products`}>
            GARANTIR EDIÇÃO LIMITADA
          </NavLink>
        </div>

        <div className="home-limited-edition__photo home-limited-edition__photo--main">
          <img
            src={tirondsMain}
            width={1600}
            height={2400}
            fetchPriority="high"
            alt="Participante da edição limitada na Lips Lab"
            loading="eager"
            decoding="async"
          />
        </div>

        <div className="home-limited-edition__photo home-limited-edition__photo--lab">
          <img
            src={tirondsLab}
            width={1600}
            height={2400}
            alt="Criação da edição limitada na Lips Lab"
            loading="eager"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
