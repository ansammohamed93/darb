import { Link } from "react-router-dom";
import Reveal from "../motion/Reveal.jsx";
import SectionHead from "../components/SectionHead.jsx";
import { tripPhoto } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/trips-index.css";

// أول سكشن تحت الناف بار: الرحلات اللي الشركة بتبيعها، بميعادها وسعرها.
export default function TripsIndex() {
  const { t } = useLang();
  const s = t.tripsSection;

  return (
    <section className="trips section" id="trips">
      <div className="container">
        <SectionHead eyebrow={s.eyebrow} title={s.title} text={s.text} more={s.more} to="/trips" />

        <ul className="trips__grid">
          {t.trips.map((trip, i) => (
            <li key={trip.id}>
              <Reveal delay={(i % 3) * 80}>
                <Link className="tripcard" to={`/trips/${trip.id}`}>
                  <figure className="tripcard__media">
                    <img src={tripPhoto(trip.id)} alt="" loading={i < 3 ? "eager" : "lazy"} decoding="async" />
                    <span className="tripcard__season">{trip.best}</span>
                  </figure>
                  <div className="tripcard__row">
                    <h3 className="tripcard__name">{trip.name}</h3>
                    <span className="tripcard__nights">{trip.nights} {t.common.night}</span>
                  </div>
                  <p className="tripcard__blurb">{trip.blurb}</p>
                  <p className="tripcard__price">
                    <span>{t.common.from}</span>
                    <strong>{trip.price.toLocaleString("en-US")}</strong>
                    <span>{t.common.currency}</span>
                  </p>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
