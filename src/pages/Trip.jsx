import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import Price from "../components/Price.jsx";
import Contacts from "../components/Contacts.jsx";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/pages.css";

export default function Trip() {
  const { id } = useParams();
  const { t, setPageTitle } = useLang();
  const item = t.destinations.find((d) => d.id === id);

  useEffect(() => {
    if (item) setPageTitle(item.name + " | " + t.common.brand);
    return () => setPageTitle(null);
  }, [item, setPageTitle, t.common.brand]);

  if (!item) return <Navigate to="/trips" replace />;

  return (
    <section className="sheet">
      <div className="container">
        <p className="eyebrow">
          <Link to="/trips">{t.trip.back}</Link>
        </p>
        <h1 className="trip__title">{item.name}</h1>
        <p className="trip__summary">{item.summary}</p>

        <dl className="trip__facts">
          <div>
            <dt>{t.trip.code}</dt>
            <dd>{item.code}</dd>
          </div>
          <div>
            <dt>{t.trip.next}</dt>
            <dd>{item.dates}</dd>
          </div>
          <div>
            <dt>{t.trip.best}</dt>
            <dd>{item.best}</dd>
          </div>
          <div>
            <dt>{t.home.duration}</dt>
            <dd>
              {item.nights} {t.home.nightWord}
            </dd>
          </div>
          <div>
            <dt>{t.home.perPerson}</dt>
            <dd>
              <Price value={item.price} currency={t.common.currency} />
            </dd>
          </div>
        </dl>

        <div className="trip__cols">
          <div>
            <h2 className="trip__h2">{t.trip.highlights}</h2>
            <ol className="trip__highlights">
              {item.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="trip__h2">{t.trip.plan}</h2>
            <ol className="trip__plan">
              {item.plan.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ol>
          </div>
        </div>

        <div className="trip__included">
          <h2 className="trip__h2">{t.trip.included}</h2>
          <ul>
            {t.trip.includedItems.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>

        <div className="trip__cta">
          <a className="btn btn--solid" href={t.site.whatsapp} target="_blank" rel="noopener noreferrer">
            {t.trip.cta}
          </a>
          <Contacts />
        </div>
      </div>
    </section>
  );
}
