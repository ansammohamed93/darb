import { Link } from "react-router-dom";
import ScrollStage from "../motion/ScrollStage.jsx";
import { HERO_SHOTS } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import { site } from "../content/site.js";
import "../styles/hero.css";

// الهيرو: صورة في برواز، والبرواز بيفتح على الشاشة كلها مع السكرول،
// والكلام بيطلع فوق الصورة في الآخر.
export default function Hero() {
  const { t } = useLang();
  const h = t.hero;

  return (
    <ScrollStage className="hero" height={260} label={h.title}>
      <div className="hero__frame">
        <div className="hero__shots">
          {HERO_SHOTS.map((src, i) => (
            <figure className={`hero__shot hero__shot--${i}`} key={src}>
              <img src={src} alt="" fetchPriority={i === 0 ? "high" : "low"} decoding="async" />
            </figure>
          ))}

          <div className="hero__veil" />

          <ol className="hero__marks" aria-hidden="true">
          {h.shots.map((cap, i) => (
            <li className={`hero__mark hero__mark--${i}`} key={cap}>
              <i />
              <span>{cap}</span>
            </li>
          ))}
          </ol>

          <div className="hero__copy">
            <p className="hero__kicker">{h.kicker}</p>
            <h1 className="hero__title">{h.title}</h1>
            <p className="hero__line">{h.line}</p>
            <div className="hero__actions">
              <Link className="btn btn--sea" to="/trips">{h.cta}</Link>
              <a className="btn btn--ghost btn--light" href={site.whatsapp} target="_blank" rel="noreferrer">{h.cta2}</a>
            </div>
            <p className="hero__note">{h.note}</p>
          </div>
        </div>
      </div>

      <div className="hero__cue" aria-hidden="true">
        <span>{h.scroll}</span>
        <i />
      </div>
    </ScrollStage>
  );
}
