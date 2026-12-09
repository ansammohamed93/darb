import Contacts from "../components/Contacts.jsx";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/pages.css";

export default function Contact() {
  const { t } = useLang();
  const c = t.contact;
  return (
    <section className="sheet">
      <div className="container">
        <header className="pagehead">
          <p className="eyebrow">{c.eyebrow}</p>
          <h1 className="pagehead__title">{c.title}</h1>
          <p className="pagehead__text">{c.address}</p>
        </header>

        <div className="contact__grid">
          <div className="contact__block">
            <h2 className="section__title">{c.hoursTitle}</h2>
            <div className="contact__hours">
              {c.hours.map((h) => (
                <div key={h.days}>
                  <span>{h.days}</span>
                  <span>{h.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="contact__block">
            <h2 className="section__title">{c.whatsappTitle}</h2>
            <p className="contact__text">{c.whatsappText}</p>
            <Contacts />
            <p className="contact__note">{c.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
