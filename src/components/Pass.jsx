import Price from "./Price.jsx";
import { useLang } from "../hooks/useLang.jsx";

function bars(code) {
  const widths = [];
  for (let i = 0; i < 26; i += 1) {
    widths.push(((code.charCodeAt(i % code.length) * (i + 5)) % 4) + 1);
  }
  return widths;
}

export default function Pass({ item, index }) {
  const { t } = useLang();
  const h = t.home;
  return (
    <article className="pass">
      <div className="pass__main">
        <div className="pass__route" aria-hidden="true">
          <span>ALY</span>
          <span className="pass__rule" />
          <span>{item.code}</span>
        </div>
        <p className="pass__label">{h.passLabel}</p>
        <h2 className="pass__dest">{item.name}</h2>
        <dl className="pass__facts">
          <div>
            <dt>{h.departs}</dt>
            <dd>{item.dates}</dd>
          </div>
          <div>
            <dt>{h.duration}</dt>
            <dd>
              {item.nights} {h.nightWord}
            </dd>
          </div>
        </dl>
        <div className="pass__bars" aria-hidden="true">
          {bars(item.code).map((w, i) => (
            <span key={i} style={{ width: w + "px" }} />
          ))}
        </div>
      </div>
      <div className="pass__stub">
        <span className="pass__stubLabel">{h.stubLabel}</span>
        <span className="pass__stubPrice">
          <Price value={item.price} currency={t.common.currency} />
        </span>
        <span className="pass__serial">
          {item.code}-{String(index + 1).padStart(3, "0")}
        </span>
      </div>
      <span className="pass__stamp" style={{ transform: "rotate(" + (-13 + (index % 5) * 6) + "deg)" }} aria-hidden="true">
        <b>{t.common.brand}</b>
        <small>ALX · EG</small>
      </span>
    </article>
  );
}
