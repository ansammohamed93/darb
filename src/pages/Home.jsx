import { useState } from "react";
import { Link } from "react-router-dom";
import PortfolioHero from "../components/PortfolioHero.jsx";
import Pass from "../components/Pass.jsx";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/pages.css";

const loadSite = () => import("../sites/darb.js");

export default function Home() {
  const { t } = useLang();
  const h = t.home;
  const a = t.about;
  const trips = t.destinations;
  const [active, setActive] = useState(0);
  const item = trips[active];
  return (
    <>
      <PortfolioHero loadSite={loadSite} controls={
          <div className="light-hero__controls">
            <Pass key={item.id} item={item} index={active} />
            <div className="tabs" role="tablist" aria-label={h.pickLabel}>
              {trips.map((d, i) => (
                <button
                  key={d.id}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  className={i === active ? "tab tab--on" : "tab"}
                  onClick={() => setActive(i)}
                >
                  <span className="tab__code">{d.code}</span>
                  <span className="tab__name">{d.name}</span>
                </button>
              ))}
            </div>
          </div>
      }> 
        <p className="light-hero__kicker">{h.eyebrow}</p>
        <h1>{h.title}<em>{h.accent}</em></h1>
        <p className="light-hero__line">{h.text}</p>
        <div className="light-hero__actions">
          <Link className="btn btn--solid" to="/trips">{h.primary}</Link>
          <a className="link" href={t.site.whatsapp} target="_blank" rel="noopener noreferrer">{h.secondary}</a>
        </div>
      </PortfolioHero>

      <section className="line">
        <div className="container">
          <blockquote className="line__quote">
            <p>{h.quote}</p>
            <cite>{h.quoteBy}</cite>
          </blockquote>
        </div>
      </section>

      <section className="howto">
        <div className="container">
          <p className="eyebrow">{a.stepsLabel}</p>
          <ol className="howto__list">
            {a.steps.map((s, i) => (
              <li className="howto__row" key={s.title}>
                <span className="howto__num">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="howto__title">{s.title}</h3>
                <p className="howto__text">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="licence">
        <div className="container licence__inner">
          <p className="licence__label">{a.facts[1][0]}</p>
          <p className="licence__num">{a.facts[1][1]}</p>
          <p className="licence__note">{a.bandNote}</p>
        </div>
      </section>
    </>
  );
}
