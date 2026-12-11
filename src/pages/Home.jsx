import Hero from "../sections/Hero.jsx";
import Ticker from "../sections/Ticker.jsx";
import TripsIndex from "../sections/TripsIndex.jsx";
import Route from "../sections/Route.jsx";
import Destinations from "../sections/Destinations.jsx";
import Included from "../sections/Included.jsx";
import Wall from "../sections/Wall.jsx";
import Reviews from "../sections/Reviews.jsx";
import Visa from "../sections/Visa.jsx";
import Custom from "../sections/Custom.jsx";
import VisitStrip from "../sections/VisitStrip.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <TripsIndex />
      <Route />
      <Destinations />
      <Included />
      <Wall />
      <Reviews />
      <Visa />
      <Custom />
      <VisitStrip />
    </>
  );
}
