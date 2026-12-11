import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Trips from "./pages/Trips.jsx";
import Trip from "./pages/Trip.jsx";
import Story from "./pages/Story.jsx";
import Reviews from "./pages/Reviews.jsx";
import Visit from "./pages/Visit.jsx";
import { useLang } from "./hooks/useLang.jsx";

export default function App() {
  const { dir, t } = useLang();
  return (
    <div className="app" dir={dir}>
      <a className="skip" href="#main">{t.common.skip}</a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/trips" element={<Trips />} />
          <Route path="/trips/:id" element={<Trip />} />
          <Route path="/story" element={<Story />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/visit" element={<Visit />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
