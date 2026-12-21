import { useNearViewport } from "../../hooks/useNearViewport";
import { NavLink } from "react-router-dom";
import backEnd from "../../assets/home-end-backg.webp";
import { ROUTES } from "../../config/routes";

export default function HomeOnlineSection() {
  const { ref, near } = useNearViewport<HTMLElement>();

  return (
    <section ref={ref} className="home-end" style={near ? { backgroundImage: `url(${backEnd})` } : undefined}>
      <div>
        <h1>
          Não consegues <br />vir à Lips Lab?
        </h1>
        <NavLink className="home-end-button" to={ROUTES.onlineExperience}>
          experiência ONLINE!
        </NavLink>
      </div>
    </section>
  );
}
