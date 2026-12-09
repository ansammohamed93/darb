import { useLang } from "../hooks/useLang.jsx";
import "../styles/pages.css";

export default function Reviews() {
  const { t } = useLang();
  const r = t.reviews;
  return (
    <section className="sheet">
      <div className="container">
        <header className="pagehead">
          <p className="eyebrow">{r.eyebrow}</p>
          <h1 className="pagehead__title">{r.title}</h1>
          <p className="pagehead__text">{r.text}</p>
          <p className="pagehead__rating">{r.rating}</p>
        </header>

        <div className="quotes">
          {r.items.map((q) => (
            <figure className="quote" key={q.name}>
              <blockquote>{q.quote}</blockquote>
              <figcaption>
                <span>{q.name}</span>
                <small>{q.tag}</small>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
