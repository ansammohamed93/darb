import Reveal from "../motion/Reveal.jsx";
import Parallax from "../motion/Parallax.jsx";
import SectionHead from "../components/SectionHead.jsx";
import { SCENES } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/destinations.css";

export default function Destinations() {
  const { t } = useLang();
  const d = t.destinations;

  return (
    <section className="dest section">
      <div className="container">
        <SectionHead eyebrow={d.eyebrow} title={d.title} text={d.text} />
        <ul className="dest__grid">
          {d.items.map((item, i) => (
            <Reveal as="li" key={item.name} delay={(i % 3) * 70} className={`dest__cell dest__cell--${i + 1}`}>
              <Parallax className="dest__frame" shift={i % 2 ? -26 : 26}>
                <img src={SCENES[item.photo]} alt={item.name} loading="lazy" decoding="async" />
              </Parallax>
              <div className="dest__meta">
                <h3>{item.name}</h3>
                <span>{item.season}</span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
