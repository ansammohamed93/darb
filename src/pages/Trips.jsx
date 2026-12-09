import { Link } from "react-router-dom";
import Price from "../components/Price.jsx";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/pages.css";

export default function Trips() {
  const { t } = useLang();
  const p = t.trips;

  return (
    <section className="sheet">
      <div className="container">
        <header className="pagehead">
          <p className="eyebrow">{p.eyebrow}</p>
          <h1 className="pagehead__title">{p.title}</h1>
          <p className="pagehead__text">{p.text}</p>
        </header>

        <div className="board">
          <div className="board__head" aria-hidden="true">
            <span>{p.cols.dest}</span>
            <span className="board__hide">{p.cols.country}</span>
            <span>{p.cols.nights}</span>
            <span className="board__hide">{p.cols.best}</span>
            <span className="board__end">{p.cols.price}</span>
          </div>
          {t.destinations.map((d) => (
            <Link key={d.id} to={"/trips/" + d.id} className="board__row">
              <span className="board__dest">
                {d.name}
                <small>{d.code}</small>
              </span>
              <span className="board__hide">{d.country}</span>
              <span>
                {d.nights} {t.home.nightWord}
              </span>
              <span className="board__hide">{d.best}</span>
              <span className="board__price">
                <Price value={d.price} currency={t.common.currency} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
