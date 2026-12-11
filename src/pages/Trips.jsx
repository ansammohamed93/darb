import { Link } from "react-router-dom";
import Reveal from "../motion/Reveal.jsx";
import { tripPhoto } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import "../styles/page-trips.css";

const POS = { siwa: "50% 50%", matrouh: "50% 62%", istanbul: "50% 42%", cappadocia: "50% 45%", dahab: "50% 50%", "luxor-aswan": "50% 50%" };

export default function Trips() {
  const { t } = useLang();
  const p = t.tripsPage;
  usePageTitle(`${p.title} · ${t.common.name}`);

  return (
    <div className="page page--trips">
      <div className="container">
        <header className="page__head">
          <p className="eyebrow">{p.eyebrow}</p>
          <h1 className="page__title">{p.title}</h1>
          <p className="page__text">{p.text}</p>
        </header>

        <ul className="triprows">
          {t.trips.map((trip, i) => (
            <Reveal as="li" key={trip.id} delay={i * 50}>
              <Link className="triprow" to={`/trips/${trip.id}`}>
                <img className="triprow__img" style={{ objectPosition: POS[trip.id] }} src={tripPhoto(trip.id)} alt="" loading={i < 2 ? "eager" : "lazy"} decoding="async" />
                <span className="triprow__text">
                  <span className="triprow__name">
                    {trip.name}
                    {trip.region !== "مصر" ? <em className="triprow__where">{trip.region}</em> : null}
                  </span>
                  <span className="triprow__blurb">{trip.blurb}</span>
                </span>
                <span className="triprow__nights">{trip.nights} {t.common.night}</span>
                <span className="triprow__best">{trip.best}</span>
                <span className="triprow__price">{trip.price.toLocaleString("en-US")} {t.common.currency}</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </div>
  );
}
