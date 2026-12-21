import { useNearViewport } from "../../hooks/useNearViewport";
import daniAndFriend from "../../assets/dani e friend.jpg";
import { openBookingPage } from "../../utils/booking";

export default function HomeBookingSection() {
  const { ref, near } = useNearViewport<HTMLElement>();

  return (
    <section ref={ref} className="home-marca-ex" aria-label="Reserva da experiência Lips Lab">
      <div style={near ? { backgroundImage: `url(${daniAndFriend})` } : undefined}>
        <button type="button" onClick={openBookingPage}>
          MARCA JÁ A TUA EXPERIÊNCIA
        </button>
      </div>
    </section>
  );
}
