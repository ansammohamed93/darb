import { useLang } from "../hooks/useLang.jsx";
import "../styles/pages.css";

export default function About() {
  const { t } = useLang();
  const a = t.about;
  return (
    <section className="sheet">
      <div className="container">
        <header className="pagehead">
          <p className="eyebrow">{a.eyebrow}</p>
          <h1 className="pagehead__title">{a.title}</h1>
          <p className="pagehead__text">{a.text}</p>
        </header>

        <dl className="facts">
          {a.facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <h2 className="section__title">{a.stepsLabel}</h2>
        <ol className="steps">
          {a.steps.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
