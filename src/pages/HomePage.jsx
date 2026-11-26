import { useEffect, useState } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Education from "../components/sections/Education";
import Gallery from "../components/sections/Gallery";
import Contact from "../components/sections/Contact";
import Registration from "../components/sections/Registration";

const views = {
  home: Hero,
  about: About,
  education: Education,
  gallery: Gallery,
  contact: Contact,
  registration: Registration,
};

const getView = () => {
  const hash = window.location.hash.replace("#", "");
  return views[hash] ? hash : "home";
};

function HomePage() {
  const [view, setView] = useState(getView);

  useEffect(() => {
    const handleNavigation = () => {
      const hash = window.location.hash.replace("#", "");
      setView(views[hash] ? hash : "home");

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    };

    handleNavigation();

    window.addEventListener("hashchange", handleNavigation);

    return () => {
      window.removeEventListener("hashchange", handleNavigation);
    };
  }, []);

  const View = views[view];

  return (
    <div className="app-shell">
      <Navbar />

      <main className="app-main">
        <div key={view} className="page-view">
          <View />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default HomePage;
