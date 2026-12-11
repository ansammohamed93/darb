import Reveal from "../motion/Reveal.jsx";
import SectionHead from "../components/SectionHead.jsx";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/included.css";

export default function Included() {
  const { t } = useLang();
  const c = t.included;

  return (
    <section className="incl section">
      <div className="container incl__inner">
        <SectionHead eyebrow={c.eyebrow} title={c.title} text={c.text} className="incl__head" />
        <div className="incl__cols">
          <Reveal className="incl__col">
            <h3>{c.yesTitle}</h3>
            <ul>
              {c.yes.map((line) => (
                <li key={line}>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 13l4 4L19 7" /></svg>
                  {line}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="incl__col incl__col--no" delay={90}>
            <h3>{c.noTitle}</h3>
            <ul>
              {c.no.map((line) => (
                <li key={line}>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 12h12" /></svg>
                  {line}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
