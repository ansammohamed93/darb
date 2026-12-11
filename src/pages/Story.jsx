import Reveal from "../motion/Reveal.jsx";
import Parallax from "../motion/Parallax.jsx";
import { SCENES } from "../content/photos.js";
import { site } from "../content/site.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import "../styles/page-story.css";

export default function Story() {
  const { t, isAr } = useLang();
  const p = t.storyPage;
  usePageTitle(`${p.eyebrow} · ${t.common.name}`);

  return (
    <div className="page page--story">
      <div className="container">
        <header className="page__head">
          <p className="eyebrow">{p.eyebrow}</p>
          <h1 className="page__title">{p.title}</h1>
          <p className="page__text">{p.text}</p>
        </header>
      </div>

      <Parallax className="story__band" shift={-50}>
        <img src={SCENES.traveler} alt="" loading="eager" decoding="async" />
      </Parallax>

      <div className="container">
        <section className="story__office">
          <Reveal>
            <h2>{p.numbersTitle}</h2>
            <p>{isAr ? site.area.ar : site.area.en}</p>
            <p>{(isAr ? site.hours.ar : site.hours.en).join(" · ")}</p>
          </Reveal>
          <Reveal className="story__team" delay={80}>
            <h2>{p.teamTitle}</h2>
            <ul>
              {p.team.map((person) => (
                <li key={person.name}>
                  <span>{person.name}</span>
                  <small>{person.role}</small>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      </div>
    </div>
  );
}
