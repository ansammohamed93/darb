import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Pass from "../components/Pass.jsx";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/pages.css";

export default function Home() {
  const { t } = useLang();
  const h = t.home;
  const trips = t.destinations;
  const [active, setActive] = useState(0);
  const item = trips[active];
  const tabRefs = useRef([]);

  useEffect(() => {
    const el = tabRefs.current[active];
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ block: "nearest", inline: "nearest", behavior: reduce ? "auto" : "smooth" });
  }, [active]);

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__intro">
            <h1 className="hero__title">
              {h.title}
              <em>{h.accent}</em>
            </h1>
            <p className="hero__text">{h.text}</p>
            <div className="hero__actions">
              <Link className="btn btn--solid" to="/trips">
                {h.primary}
              </Link>
              <a className="link" href={t.site.whatsapp} target="_blank" rel="noopener noreferrer">
                {h.secondary}
              </a>
            </div>
          </div>

          <div className="hero__pass">
            <p className="hero__eyebrow">{h.eyebrow}</p>
            <Pass key={item.id} item={item} index={active} />
            <div className="tabs" role="tablist" aria-label={h.pickLabel}>
              {trips.map((d, i) => (
                <button
                  key={d.id}
                  ref={(node) => {
                    tabRefs.current[i] = node;
                  }}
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
        </div>
      </section>

      <section className="line">
        <div className="container">
          <blockquote className="line__quote">
            <p>{h.quote}</p>
            <cite>{h.quoteBy}</cite>
          </blockquote>
        </div>
      </section>
    </>
  );
}
