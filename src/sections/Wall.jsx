import Reveal from "../motion/Reveal.jsx";
import Parallax from "../motion/Parallax.jsx";
import SectionHead from "../components/SectionHead.jsx";
import { SCENES } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/wall.css";

const SHOTS = ["traveler", "van", "pyramids", "sunset", "sphinx", "nile"];

export default function Wall() {
  const { t } = useLang();
  const w = t.wall;

  return (
    <section className="wall section">
      <div className="container">
        <SectionHead eyebrow={w.eyebrow} title={w.title} text={w.text} />
      </div>
      <div className="wall__strip">
        {SHOTS.map((key, i) => (
          <Reveal key={key} className={`wall__cell wall__cell--${i + 1}`} delay={(i % 3) * 60}>
            <Parallax className="wall__frame" shift={i % 2 ? -46 : 46}>
              <img src={SCENES[key]} alt="" loading="lazy" decoding="async" />
            </Parallax>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
