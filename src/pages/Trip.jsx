import { Link, useParams } from "react-router-dom";
import Reveal from "../motion/Reveal.jsx";
import { tripPhoto } from "../content/photos.js";
import { site } from "../content/site.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import "../styles/page-trip.css";

export default function Trip() {
  const { id } = useParams();
  const { t, isAr } = useLang();
  const p = t.tripPage;
  const trip = t.trips.find((item) => item.id === id);
  usePageTitle(trip ? `${trip.name} · ${t.common.name}` : t.common.name);

  if (!trip) {
    return (
      <div className="container page__missing">
        <p>{t.tripsPage.title}</p>
        <Link className="btn btn--ghost" to="/trips">{p.back}</Link>
      </div>
    );
  }

  const others = t.trips.filter((item) => item.id !== trip.id).slice(0, 3);
  const message = encodeURIComponent(
    isAr ? `عايز أعرف سعر رحلة ${trip.name}` : `I'd like a price for the ${trip.name} trip`
  );

  return (
    <article className="trip">
      <div className="trip__band">
        <img src={tripPhoto(trip.id)} alt="" loading="eager" decoding="async" style={{ objectPosition: "50% 100%" }} />
        <div className="container trip__bandinner">
          <nav className="trip__crumbs"><Link to="/trips">{p.back}</Link></nav>
          <h1 className="trip__title">{trip.name}</h1>
          <p className="trip__blurb">{trip.blurb}</p>
        </div>
      </div>

      <div className="container">
        <dl className="trip__facts">
          <div><dt>{p.nights}</dt><dd>{trip.nights} {t.common.night}</dd></div>
          <div><dt>{p.best}</dt><dd>{trip.best}</dd></div>
          <div><dt>{p.price}</dt><dd>{trip.price.toLocaleString("en-US")} {t.common.currency}</dd></div>
        </dl>

        <div className="trip__grid">
          <Reveal className="trip__plan">
            <h2>{p.planTitle}</h2>
            <ol>
              {trip.days.map((day) => (
                <li key={day.title}>
                  <span className="trip__day">{day.title}</span>
                  <p>{day.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal className="trip__side" delay={80}>
            <h2>{p.highlightsTitle}</h2>
            <ul className="trip__highlights">
              {trip.highlights.map((line) => <li key={line}>{line}</li>)}
            </ul>

            <h2>{p.includedTitle}</h2>
            <ul className="trip__incl">
              {p.included.map((line) => <li key={line}>{line}</li>)}
            </ul>

            <a className="btn btn--sea" href={`${site.whatsapp}?text=${message}`} target="_blank" rel="noreferrer">{p.book}</a>
            <p className="trip__note">{p.note}</p>
          </Reveal>
        </div>

        <section className="trip__others">
          <h2>{p.others}</h2>
          <ul>
            {others.map((other) => (
              <li key={other.id}>
                <Link to={`/trips/${other.id}`}>
                  <span>{other.name}</span>
                  <span>{other.price.toLocaleString("en-US")} {t.common.currency}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
