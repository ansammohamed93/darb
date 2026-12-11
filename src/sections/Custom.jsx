import Reveal from "../motion/Reveal.jsx";
import { SCENES } from "../content/photos.js";
import { site } from "../content/site.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/custom.css";

export default function Custom() {
  const { t } = useLang();
  const c = t.custom;

  return (
    <section className="custom">
      <div className="custom__media">
        <img src={SCENES.hikers} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="container custom__inner">
        <Reveal className="custom__card">
          <p className="eyebrow">{c.eyebrow}</p>
          <h2>{c.title}</h2>
          <p>{c.text}</p>
          <a className="btn btn--sea" href={site.whatsapp} target="_blank" rel="noreferrer">{c.cta}</a>
        </Reveal>
      </div>
    </section>
  );
}
