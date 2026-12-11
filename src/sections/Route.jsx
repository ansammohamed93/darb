import { useRef } from "react";
import { useViewVar } from "../hooks/useScrollMotion.js";
import { useLang } from "../hooks/useLang.jsx";
import { SCENES } from "../content/photos.js";
import "../styles/route.css";

// الدرب: خط بيترسم لوحده وانت نازلة، ومحطاته بتظهر واحدة ورا التانية.
const STOP_PHOTOS = [SCENES.window, SCENES.beach, SCENES.desertHero, SCENES.pyramids];

export default function Route() {
  const { t } = useLang();
  const r = t.route;
  const ref = useRef(null);
  useViewVar(ref);

  return (
    <section className="route" ref={ref}>
      <div className="container route__head">
        <p className="eyebrow">{r.eyebrow}</p>
        <h2 className="route__title">{r.title}</h2>
        <p className="route__text">{r.text}</p>
      </div>

      <div className="route__track">
        <div className="route__line" aria-hidden="true" />

        {r.stops.map((stop, i) => (
          <span className={`route__pin route__pin--${i + 1}`} key={`pin-${stop.name}`} style={{ "--i": i }} />
        ))}

        <ol className="route__stops">
          {r.stops.map((stop, i) => (
            <li className={`route__stop route__stop--${i + 1}`} key={stop.name} style={{ "--i": i }}>
              <img className="route__photo" src={STOP_PHOTOS[i]} alt="" decoding="async" />
              <span className="route__body">
                <span className="route__name">{stop.name}</span>
                <span className="route__meta">{stop.meta}</span>
                <span className="route__km">{stop.km}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
