import Reveal from "../motion/Reveal.jsx";
import SectionHead from "../components/SectionHead.jsx";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/visa.css";

export default function Visa() {
  const { t } = useLang();
  const v = t.visa;

  return (
    <section className="visa section">
      <div className="container">
        <SectionHead eyebrow={v.eyebrow} title={v.title} text={v.text} />
        <ol className="visa__steps">
          {v.steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 80} className="visa__step">
              <span className="visa__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
