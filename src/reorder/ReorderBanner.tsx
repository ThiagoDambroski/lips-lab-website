import { Link } from "react-router-dom";
import { ROUTES } from "../config/routes";
import gloss from "./gloss.webp";
import lipstick from "./lipstick.webp";
import "./banner.css";

export default function ReorderBanner() {
  return (
    <section className="reorder-banner">
      <Link to={ROUTES.reorder}>
        <div>
          <h2>O teu produto acabou?</h2>
          <p>Guardamos a tua fórmula. Recria o teu batom, lip gloss ou base e recebe-o em casa.</p>
          <span>Recriar o meu ›</span>
        </div>
        <div aria-hidden="true">
          <img src={gloss} alt="" loading="lazy" />
          <img src={lipstick} alt="" loading="lazy" />
        </div>
      </Link>
    </section>
  );
}
